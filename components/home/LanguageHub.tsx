
import Link from "next/link";
import "./LanguageHub.css";

const languages = [
  { name: "English", native: "English", href: "/en" },
  { name: "German", native: "Deutsch", href: "/de" },
  { name: "French", native: "Français", href: "/fr" },
  { name: "Italian", native: "Italiano", href: "/it" },
  { name: "Arabic", native: "العربية", href: "/ar" },
  { name: "Spanish", native: "Español", href: "/es" },
  { name: "Indonesian", native: "Indonesia", href: "/id" },
  { name: "Portuguese", native: "Português", href: "/pt" },
  { name: "Polish", native: "Polski", href: "/pl" },
  { name: "Dutch", native: "Nederlands", href: "/nl" },
  { name: "Romanian", native: "Română", href: "/ro" },
  { name: "Norwegian", native: "Norsk", href: "/no" },
  { name: "Swedish", native: "Svenska", href: "/sv" },
  { name: "Danish", native: "Dansk", href: "/da" },
];

export default function LanguageHub() {
  return (
    <section
      className="language-hub-section"
      aria-labelledby="language-hub-heading"
    >
      <div className="container">
        <div className="language-hub-heading">
          <h2 id="language-hub-heading">
            Explore Tools by Language
          </h2>
          <p>
            Discover free online tools and calculators in your preferred language.
          </p>
        </div>

        <div className="language-hub-grid">
          {languages.map((language) => (
            <Link
              key={language.href}
              href={language.href}
              className="language-hub-card"
            >
              <strong className="language-hub-card-name">
                {language.name}
              </strong>

              <span className="language-hub-card-native">
                {language.native}
              </span>

              <span className="language-hub-card-action">
                Explore All Tools →
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
