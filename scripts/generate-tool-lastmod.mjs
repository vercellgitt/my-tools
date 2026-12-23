import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = process.cwd();

const TOOLS_DIR = path.join(ROOT, "lib/tools");
const OUTPUT_DIR = path.join(ROOT, ".generated");

const results = {};

const skipped = [];

function git(args) {
  return execFileSync("git", args, {
    cwd: ROOT,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "ignore"],
    maxBuffer: 10 * 1024 * 1024,
  }).trim();
}

function relativePath(file) {
  return path.relative(ROOT, file)
    .split(path.sep)
    .join("/");
}

function findDefinitionFiles(dir) {
  if (!fs.existsSync(dir)) return [];

  const files = [];

  for (const entry of fs.readdirSync(dir, {
    withFileTypes: true,
  })) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      files.push(...findDefinitionFiles(fullPath));
} else if (
  entry.isFile() &&
  (
    entry.name.endsWith(".ts") ||
    entry.name.endsWith(".tsx")
  ) &&
  !entry.name.endsWith(".d.ts") &&
  !entry.name.endsWith(".d.tsx")
) {
  files.push(fullPath);
} 
  }

  return files;
}

function resolveComponent(alias) {
  const base = path.join(ROOT, alias.slice(2));

  const candidates = [
    base,
    `${base}.tsx`,
    `${base}.ts`,
    `${base}.jsx`,
    `${base}.js`,
    path.join(base, "index.tsx"),
    path.join(base, "index.ts"),
    path.join(base, "index.jsx"),
    path.join(base, "index.js"),
  ];

  for (const candidate of candidates) {
    if (
      fs.existsSync(candidate) &&
      fs.statSync(candidate).isFile()
    ) {
      return candidate;
    }
  }

  return null;
}

function getShallowBoundaries() {
  try {
    const shallowPath = git([
      "rev-parse",
      "--git-path",
      "shallow",
    ]);

    const fullPath = path.resolve(ROOT, shallowPath);

    if (!fs.existsSync(fullPath)) {
      return new Set();
    }

    return new Set(
      fs.readFileSync(fullPath, "utf8")
        .trim()
        .split(/\s+/)
        .filter(Boolean)
    );
  } catch {
    return new Set();
  }
}

function generateLastmod() {
  const shallowBoundaries = getShallowBoundaries();

  const files = findDefinitionFiles(TOOLS_DIR);

  let detected = 0;

  for (const file of files) {
    const content = fs.readFileSync(file, "utf8");

    // Detect tool definitions only.
    if (!/\bload\s*:/.test(content)) {
      continue;
    }

    const slugMatch = content.match(
      /\bslug\s*:\s*["']([^"']+)["']/
    );

    // Supports multiline imports and .then() imports.
    const componentMatch = content.match(
      /\bload\s*:\s*\(\s*\)\s*=>\s*import\s*\(\s*["'](@\/[^"']+)["']\s*\)/
    );

    const filePath = relativePath(file);

    if (!slugMatch) {
      skipped.push({
        file: filePath,
        reason: "Missing slug",
      });

      continue;
    }

    if (!componentMatch) {
      skipped.push({
        file: filePath,
        reason: "Component import not detected",
      });

      continue;
    }

    const slug = slugMatch[1];

    const component = resolveComponent(
      componentMatch[1]
    );

    if (!component) {
      skipped.push({
        file: filePath,
        reason: "Component file not found",
      });

      continue;
    }

    const localeMatch = filePath.match(
      /^lib\/tools\/localized-tools\/([^/]+)\//
    );

    const locale = localeMatch
      ? localeMatch[1]
      : null;

    const urlPath = locale
      ? `/${locale}/${slug}`
      : `/${slug}`;

    const componentPath = relativePath(component);

    detected++;

    try {
     const componentDir = relativePath(
  path.dirname(component)
);

const log = git([
  "log",
  "-1",
  "--format=%H|%cI",
  "--",
  filePath,
  componentPath,
  componentDir,
]);

      if (!log) {
        skipped.push({
          file: filePath,
          reason: "No Git history",
        });

        continue;
      }

      const [commit, date] = log.split("|");

      if (!commit || !date) {
        skipped.push({
          file: filePath,
          reason: "Invalid Git commit",
        });

        continue;
      }

      if (shallowBoundaries.has(commit)) {
        skipped.push({
          file: filePath,
          reason: "Shallow Git history",
        });

        continue;
      }

      if (Number.isNaN(Date.parse(date))) {
        skipped.push({
          file: filePath,
          reason: "Invalid date",
        });

        continue;
      }

      results[urlPath] = date;

    } catch {
      skipped.push({
        file: filePath,
        reason: "Git command failed",
      });
    }
  }

  fs.mkdirSync(OUTPUT_DIR, {
    recursive: true,
  });

  fs.writeFileSync(
    path.join(OUTPUT_DIR, "tool-lastmod.json"),
    JSON.stringify(results, null, 2)
  );

  console.log("\n========== LASTMOD REPORT ==========");

  console.log(`Detected tools: ${detected}`);

  console.log(
    `Generated lastmod: ${Object.keys(results).length}`
  );

  console.log(`Skipped files: ${skipped.length}`);

  if (skipped.length > 0) {
    console.log("\n========== SKIPPED FILES ==========");

    for (const item of skipped) {
      console.warn(
        `${item.file} → ${item.reason}`
      );
    }
  }

  console.log("\n====================================\n");
}

generateLastmod();