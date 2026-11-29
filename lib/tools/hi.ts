
import type { ToolDefinition } from "./types";
import { hiAgeCalculator } from "./localized-tools/hi/age-calculator";

export const hindiToolsRegistry: Record<string, ToolDefinition> = {
  [hiAgeCalculator.slug]: hiAgeCalculator,
};

export const hindiTools = Object.values(hindiToolsRegistry);

export function getHindiTool(slug: string): ToolDefinition | undefined {
  return hindiToolsRegistry[slug];
}
