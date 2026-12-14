export interface FaqItem {
  question: string;
  answer: string;
}

export const frNumeroDeSemaineCalendrierFaqs: FaqItem[] = [
  {
    question: "Comment consulter le numéro de semaine calendrier pour n'importe quelle date ?",
    answer:
      "Pour consulter le numéro de semaine calendrier d'une date précise, sélectionnez simplement la date souhaitée dans le champ de saisie de notre outil. Dès que la date est complétée, le résultat s'affiche automatiquement sans nécessiter de clic de validation. L'outil applique la norme internationale ISO 8601 utilisée en France et en Europe, où chaque semaine commence le lundi et se termine le dimanche. Vous découvrez immédiatement le numéro de semaine (de S01 à S52 ou S53), l'année ISO associée, le jour de la semaine, la date du lundi et du dimanche de cette semaine, ainsi que le numéro du jour dans l'année. Cette lecture instantanée facilite la coordination des plannings d'équipe, des sprints de projet, des livraisons et des calendriers scolaires ou professionnels.",
  },
  {
    question: "Comment fonctionne le numéro de semaine calendrier selon la norme ISO 8601 ?",
    answer:
      "Selon la norme ISO 8601, un numéro de semaine calendrier est attribué aux semaines qui comportent au moins quatre jours dans la nouvelle année, ou de manière équivalente, la semaine 01 est toujours celle qui contient le premier jeudi de janvier. Puisque les semaines ISO débutent le lundi, il arrive que les premiers jours de janvier appartiennent à la dernière semaine de l'année précédente (par exemple S52 ou S53) et que les derniers jours de décembre appartiennent à la semaine 01 de l'année suivante. Notre calculateur gère automatiquement ces transitions annuelles et affiche l'année calendaire ainsi que l'année de semaine ISO afin d'éviter toute ambiguïté.",
  },
  {
    question: "Pourquoi certaines années comptent-elles 53 semaines dans le calendrier ?",
    answer:
      "Certaines années comportent 53 semaines dans le système de numéro de semaine calendrier lorsque l'année civile commence un jeudi, ou lorsqu'il s'agit d'une année bissextile commençant un mercredi. Dans ces cas précis, le mois de décembre comprend une cinquante-troisième semaine ISO complète ou majoritairement située en fin d'année. Notre outil détecte automatiquement si l'année sélectionnée comporte 52 ou 53 semaines et indique clairement le total de semaines de l'année en cours ou de l'année choisie.",
  },
  {
    question: "Comment trouver les dates de début et de fin d'un numéro de semaine calendrier ?",
    answer:
      "En plus de rechercher le numéro de semaine à partir d'une date, notre outil permet de sélectionner une année et un numéro de semaine (de 1 à 53) pour afficher instantanément la date du lundi (début de semaine) et la date du dimanche (fin de semaine) correspondants. Cette fonction est très pratique lorsque vous recevez une référence telle que « livraison prévue semaine 42 » ou « réunion semaine 18 » et que vous devez identifier les jours exacts du calendrier correspondants sans faire d'erreur.",
  },
  {
    question: "Comment utiliser le numéro de semaine calendrier pour la gestion de projet ?",
    answer:
      "Dans la gestion de projet, la logistique, l'industrie et l'événementiel, le numéro de semaine calendrier constitue un repère universel concis et sans ambiguïté. Plutôt que de répéter des dates longues dans des tableaux de suivi ou des comptes rendus, les équipes référencent les jalons par numéro de semaine. Avec notre outil, vous vérifiez en un instant quelle semaine correspond à une date donnée, combien de semaines séparent deux échéances et quels jours ouvrés composent la semaine sélectionnée.",
  },
  {
    question: "Quelle est la différence entre la semaine ISO et la semaine américaine ?",
    answer:
      "En France et dans la majorité des pays européens, le numéro de semaine calendrier suit la norme ISO 8601 : la semaine commence le lundi et la première semaine de l'année contient le premier jeudi de janvier. Dans d'autres régions comme les États-Unis, la semaine calendaire commence souvent le dimanche et la première semaine est celle qui contient le 1er janvier. Notre outil applique la norme ISO 8601 par défaut pour correspondre aux usages français et européens.",
  },
  {
    question: "Comment savoir combien de jours se sont écoulés dans l'année avec cet outil ?",
    answer:
      "Lorsque vous sélectionnez une date dans notre calculateur, l'affichage détaillé indique non seulement le numéro de semaine calendrier, mais aussi le quantième du jour dans l'année (par exemple le 250e jour sur 365 ou 366 jours) ainsi que le nombre de jours restants jusqu'à la fin de l'année. Ces informations complémentaires aident à suivre l'avancement annuel d'un objectif ou d'un exercice.",
  },
  {
    question: "Pourquoi un message d'alerte s'affiche-t-il sous le champ de date ?",
    answer:
      "Afin de maintenir une interface claire et d'éviter l'affichage de résultats incomplets, l'outil n'affiche aucun résultat tant que la date n'est pas sélectionnée ou complétée. Si le champ reste vide ou invalide, un message d'avertissement apparaît directement sous le champ pour vous inviter à saisir une date. Dès qu'une date valide est choisie, le numéro de semaine et les détails s'affichent automatiquement.",
  },
  {
    question: "Peut-on copier facilement le numéro de semaine et les dates associées ?",
    answer:
      "Oui, dès qu'une date valide est saisie et que les résultats sont affichés, un bouton de copie apparaît sous le bloc de synthèse. En un clic, vous copiez le numéro de semaine, l'année ISO, les dates du lundi au dimanche de cette semaine et le jour de la semaine sélectionné pour les coller dans vos notes, e-mails ou outils de planification.",
  },
  {
    question: "Toutes les données saisies restent-elles privées dans le navigateur ?",
    answer:
      "Oui, le calcul du numéro de semaine calendrier s'effectue entièrement en local dans votre navigateur web. Aucune date n'est transmise ni enregistrée sur un serveur externe, garantissant rapidité d'exécution et confidentialité totale.",
  },
];