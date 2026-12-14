import type { ToolDefinition } from "../../../types";

const h1 = "Horaire de prière à Mosquée de Paris";
const intro = [
  "Découvrez les horaires de prière à Mosquée de Paris (France) pour aujourd'hui. Les temps de Fajr, lever du soleil, Dhuhr, Asr, Maghrib et Isha sont calculés précisément selon la méthode adaptée à la région.",
  "Un compte à rebours indique le temps restant jusqu'à la prochaine prière. Les cartes ci-dessous montrent clairement les prières déjà passées, la prière en cours et les prochaines.",
  "Consultez également le programme des 30 prochains jours pour Mosquée de Paris afin d'organiser votre pratique religieuse."
];
const sections = [
  {
    "h2": "Comment sont calculés les horaires de prière à Mosquée de Paris ?",
    "paragraphs": [
      "Les horaires de prière à Mosquée de Paris sont calculés à partir de la position du soleil par rapport à l'horizon. La latitude et la longitude de la ville, combinées à la date et au fuseau horaire, permettent de déterminer les moments exacts de chaque prière.",
      "La méthode de calcul utilisée tient compte des usages locaux. Les angles de Fajr et d'Isha varient selon les autorités religieuses de chaque pays, ce qui explique les légères différences entre les applications."
    ]
  },
  {
    "h2": "Les cinq prières quotidiennes à Mosquée de Paris",
    "paragraphs": [
      "Fajr marque le début de la journée de prière, juste avant le lever du soleil. Dhuhr correspond au zénith solaire, Asr à l'après-midi, Maghrib au coucher du soleil et Isha à la nuit tombée.",
      "À Mosquée de Paris, les durées entre les prières évoluent au fil des saisons. En hiver les nuits sont plus longues, tandis qu'en été Fajr arrive très tôt et Isha plus tard."
    ]
  },
  {
    "h2": "Calendrier des prières sur 30 jours",
    "paragraphs": [
      "Le tableau ci-dessus présente les horaires pour les 30 prochains jours à Mosquée de Paris. Chaque jour dispose de sa propre section avec le jour de la semaine, la date et les cinq prières principales.",
      "Ces données sont recalculées pour chaque date ; aucun horaire n'est figé. Vous pouvez ainsi planifier vos activités en tenant compte des temps de prière."
    ]
  },
  {
    "h2": "Méthode de calcul et précision",
    "paragraphs": [
      "Le calcul s'appuie sur la bibliothèque Adhan, reconnue pour sa précision astronomique. Les coordonnées de Mosquée de Paris et le fuseau horaire local sont pris en compte pour éviter les décalages.",
      "Les horaires affichés sont une aide à la pratique. Pour les mosquées locales, il est recommandé de vérifier les tableaux officiels qui peuvent inclure des ajustements communautaires."
    ]
  }
];
const faqs = [
  {
    "question": "Quels sont les horaires de prière à Mosquée de Paris aujourd'hui ?",
    "answer": "Les horaires du jour pour Mosquée de Paris sont affichés en haut de cette page : Fajr, lever du soleil, Dhuhr, Asr, Maghrib et Isha. Un compte à rebours indique le temps restant jusqu'à la prochaine prière."
  },
  {
    "question": "Quelle méthode de calcul est utilisée pour Mosquée de Paris ?",
    "answer": "La méthode choisie correspond aux usages courants de la région de Mosquée de Paris (France). Elle définit les angles du soleil pour Fajr et Isha ainsi que la convention pour Asr."
  },
  {
    "question": "Les horaires tiennent-ils compte du fuseau horaire de Mosquée de Paris ?",
    "answer": "Oui. Tous les calculs et affichages utilisent le fuseau horaire officiel de Mosquée de Paris. Les changements d'heure (heure d'été / heure d'hiver) sont automatiquement pris en compte."
  },
  {
    "question": "Puis-je consulter les horaires pour les jours suivants ?",
    "answer": "Oui. Un programme sur 30 jours est disponible sur cette page. Chaque jour dispose de sa propre section avec les cinq prières principales pour Mosquée de Paris."
  },
  {
    "question": "Les horaires sont-ils exacts pour la mosquée de Mosquée de Paris ?",
    "answer": "Les horaires sont calculés astronomiquement pour les coordonnées de Mosquée de Paris. Les mosquées peuvent appliquer des ajustements de quelques minutes. En cas de doute, référez-vous au tableau affiché dans votre mosquée locale."
  }
];

export const frHorairePriereMosqueeParis: ToolDefinition = {
  slug: "horaire-priere-mosquee-paris",
  title: "Horaire de prière à Mosquée de Paris – Aujourd'hui et 30 jours",
  description: "Horaires de prière à Mosquée de Paris (France) pour aujourd'hui. Fajr, Dhuhr, Asr, Maghrib, Isha avec compte à rebours et calendrier 30 jours.",
  translationKey: "tools.horaire_priere_mosquee_paris",
  isFree: true,
  seoConfig: {
    metaTitle: "Horaire de prière à Mosquée de Paris – Aujourd'hui et 30 jours",
    metaDescription: "Horaires de prière à Mosquée de Paris (France) pour aujourd'hui. Fajr, Dhuhr, Asr, Maghrib, Isha avec compte à rebours et calendrier 30 jours.",
    h1Title: "Horaire de prière à Mosquée de Paris",
    introText: intro.join(" "),
    faqs,
    article: {
      title: "Horaire de prière à Mosquée de Paris",
      sections: [
  {
    "heading": "Comment sont calculés les horaires de prière à Mosquée de Paris ?",
    "level": "h2",
    "content": "Les horaires de prière à Mosquée de Paris sont calculés à partir de la position du soleil par rapport à l'horizon. La latitude et la longitude de la ville, combinées à la date et au fuseau horaire, permettent de déterminer les moments exacts de chaque prière.\n\nLa méthode de calcul utilisée tient compte des usages locaux. Les angles de Fajr et d'Isha varient selon les autorités religieuses de chaque pays, ce qui explique les légères différences entre les applications."
  },
  {
    "heading": "Les cinq prières quotidiennes à Mosquée de Paris",
    "level": "h2",
    "content": "Fajr marque le début de la journée de prière, juste avant le lever du soleil. Dhuhr correspond au zénith solaire, Asr à l'après-midi, Maghrib au coucher du soleil et Isha à la nuit tombée.\n\nÀ Mosquée de Paris, les durées entre les prières évoluent au fil des saisons. En hiver les nuits sont plus longues, tandis qu'en été Fajr arrive très tôt et Isha plus tard."
  },
  {
    "heading": "Calendrier des prières sur 30 jours",
    "level": "h2",
    "content": "Le tableau ci-dessus présente les horaires pour les 30 prochains jours à Mosquée de Paris. Chaque jour dispose de sa propre section avec le jour de la semaine, la date et les cinq prières principales.\n\nCes données sont recalculées pour chaque date ; aucun horaire n'est figé. Vous pouvez ainsi planifier vos activités en tenant compte des temps de prière."
  },
  {
    "heading": "Méthode de calcul et précision",
    "level": "h2",
    "content": "Le calcul s'appuie sur la bibliothèque Adhan, reconnue pour sa précision astronomique. Les coordonnées de Mosquée de Paris et le fuseau horaire local sont pris en compte pour éviter les décalages.\n\nLes horaires affichés sont une aide à la pratique. Pour les mosquées locales, il est recommandé de vérifier les tableaux officiels qui peuvent inclure des ajustements communautaires."
  }
],
    },
  },
  load: () =>
    import("@/components/localized-tools/fr/prayer-time").then((mod) => ({
      default: function BoundPrayerTime(_props: { slug?: string }) {
        const C = mod.default;
        return (
          <C
            cityId="mosquee_paris"
            h1={h1}
            intro={intro}
            sections={sections}
            faqs={faqs}
            currentSlug="horaire-priere-mosquee-paris"
          />
        );
      },
    })),
};
