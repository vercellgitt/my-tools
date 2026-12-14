export interface FaqItem {
  question: string;
  answer: string;
}

export const frCalculerLesJoursOuvrablesFaqs: FaqItem[] = [
  {
    question: "Comment effectuer un calcul jours ouvrables précis en ligne ?",
    answer:
      "Pour réaliser un calcul jours ouvrables précis en ligne, saisissez simplement votre date de début et votre date de fin dans notre outil interactif. Dès que les deux dates sont renseignées, le calcul démarre automatiquement sans nécessiter de clic supplémentaire. En France, les jours ouvrables correspondent à tous les jours de la semaine du lundi au samedi inclus, à l'exception du dimanche et des jours fériés chômés. Notre calculateur intègre automatiquement les jours fériés légaux de la France métropolitaine sur la période sélectionnée, tout en vous permettant d'ajouter des jours de fermeture exceptionnels et de choisir d'inclure ou non le jour de fin. Vous obtenez immédiatement le nombre exact de jours ouvrables, le détail des jours ouvrés, des week-ends et des jours fériés exclus, ainsi qu'une estimation de la date de fin ouvrable cible pour vos échéances administratives et commerciales.",
  },
  {
    question: "Quelle est la différence entre un calcul jours ouvrés et un calcul jours ouvres ?",
    answer:
      "Le terme calcul jours ouvrés et son écriture sans accent calcul jours ouvres désignent exactement la même notion : le comptage des jours habituellement travaillés au sein d'une entreprise ou d'une administration, généralement du lundi au vendredi hors jours fériés chômés. À l'inverse, les jours ouvrables incluent également le samedi. Dans notre outil, vous visualisez simultanément ces deux indicateurs dès que vos dates sont complétées. Cela évite toute confusion lors de la gestion des délais légaux, des préavis de livraison, des congés payés ou des plannings de production. En activant les options dédiées, vous pouvez ajuster les jours de repos hebdomadaires et personnaliser la liste des jours fériés afin que le résultat reflète fidèlement les règles de votre organisation ou de votre secteur d'activité.",
  },
  {
    question: "Pourquoi utiliser une calculatrice jours ouvrés pour planifier ses délais ?",
    answer:
      "Une calculatrice jours ouvrés permet d'éviter les erreurs fréquentes liées au comptage manuel sur un calendrier lorsque des week-ends, des ponts ou des jours fériés s'intercalent entre deux dates. En automatisant la soustraction des jours non travaillés, l'outil affiche en temps réel le nombre de jours ouvrés effectifs, le nombre de jours ouvrables ainsi que la conversion en semaines et en heures ouvrées standard. Les chefs de projet, responsables logistiques, juristes et équipes comptables gagnent un temps précieux pour vérifier le respect des délais contractuels, des dates de règlement ou des échéances de traitement de dossier. Toutes les opérations s'exécutent localement dans votre navigateur web, garantissant une réactivité instantanée et la confidentialité totale de vos dates.",
  },
  {
    question: "Comment calculer les jours ouvrables entre deux dates avec les jours fériés ?",
    answer:
      "Pour calculer les jours ouvrables entre deux dates en tenant compte des jours fériés, sélectionnez votre date de départ et votre date d'arrivée dans les deux champs prévus. L'outil charge automatiquement les jours fériés officiels de France (comme le 1er janvier, le lundi de Pâques, le 1er mai, le 8 mai, l'Ascension, le lundi de Pentecôte, le 14 juillet, l'Assomption, la Toussaint, le 11 novembre et Noël) compris dans l'intervalle. Vous pouvez également activer ou désactiver la prise en compte des jours fériés français, cocher ou décocher l'inclusion de la date de fin, et ajouter vos propres dates personnalisées. Le résultat se met à jour instantanément et détaille le nombre exact de jours fériés rencontrés sur la période.",
  },
  {
    question: "Comment distinguer un jour ouvrable jour ouvré dans ses calculs ?",
    answer:
      "Comprendre la distinction entre jour ouvrable jour ouvré est essentiel en droit du travail, en commerce et en gestion administrative en France. Un jour ouvrable correspond à tout jour qui peut légalement être travaillé, soit six jours par semaine du lundi au samedi, hors dimanche et jours fériés légaux. Un jour ouvré correspond aux jours effectivement travaillés dans l'entreprise, généralement cinq jours par semaine du lundi au vendredi, hors jours fériés chômés. Notre calculateur affiche ces deux comptages côte à côte dès que les deux dates sont saisies, accompagné des dimanches, samedis et jours fériés déduits, afin que vous disposiez d'une lecture claire et complète pour chaque situation.",
  },
  {
    question: "Comment fonctionne la méthode jours ouvrables calcul sur cet outil ?",
    answer:
      "La méthode jours ouvrables calcul repose sur une analyse jour par jour normalisée entre la date de début et la date de fin sélectionnées. Pour chaque journée de l'intervalle, l'algorithme vérifie s'il s'agit d'un dimanche, d'un samedi, d'un jour férié français ou d'un jour férié personnalisé ajouté par l'utilisateur. Il calcule ensuite séparément le total des jours calendaires, le total des jours ouvrables (du lundi au samedi hors dimanches et jours fériés) et le total des jours ouvrés (du lundi au vendredi hors week-ends et jours fériés). Si la date de fin est saisie avant la date de début, un bouton permet d'inverser les deux dates en un clic ou de consulter l'écart absolu immédiatement.",
  },
  {
    question: "Comment connaître le nombre de jours ouvrables d'une période donnée ?",
    answer:
      "Pour connaître le nombre de jours ouvrables d'une période donnée, il suffit de renseigner la date initiale et la date finale dans le formulaire. Si l'un des deux champs n'est pas encore rempli, un message d'avertissement discret s'affiche directement sous le champ concerné pour vous inviter à compléter votre saisie. Dès que les deux dates sont valides, le résultat principal s'affiche automatiquement en grand format avec le nombre de jours ouvrables, suivi du détail des jours ouvrés, des jours calendaires totaux, des semaines complètes et des jours de la semaine de début et de fin. Vous pouvez ensuite copier le résumé en un clic ou réinitialiser l'outil pour un nouveau calcul.",
  },
  {
    question: "Comment calculer une date de fin à partir d'un nombre de jours ouvrables ?",
    answer:
      "Notre calculateur intègre également un mode d'estimation inversée permettant de projeter une date d'échéance à partir d'une date de début et d'un nombre de jours ouvrables ou ouvrés souhaité. Après avoir saisi la date de début, renseignez le nombre de jours de travail requis dans le champ dédié pour découvrir immédiatement la date calendaire d'arrivée ainsi que le jour de la semaine correspondant. Cette fonctionnalité avancée est particulièrement pratique pour planifier une livraison, fixer une date limite de réponse ou estimer la fin d'une mission en tenant compte des week-ends et des jours fériés français.",
  },
  {
    question: "Comment gérer les ponts et jours fériés chômés en entreprise ?",
    answer:
      "Lorsque votre entreprise accorde un pont ou ferme exceptionnellement à certaines dates, vous pouvez ajouter ces jours directement dans la section des jours fériés personnalisés de notre outil. Chaque date ajoutée est immédiatement soustraite du décompte des jours ouvrés et des jours ouvrables si elle tombe dans l'intervalle choisi. Vous pouvez consulter la liste des jours fériés actifs, en retirer un en un clic ou les effacer lors de la réinitialisation. Cette flexibilité garantit une concordance parfaite entre le calcul de l'outil et le calendrier réel de votre société.",
  },
  {
    question: "Comment inclure le dernier jour dans le calcul des jours travaillés ?",
    answer:
      "Par défaut, le calcul de l'intervalle entre deux dates mesure la différence calendaire entre la date de début et la date de fin sans compter la journée finale. Si votre période de travail, de location ou de mission inclut intégralement le dernier jour, activez simplement l'option d'inclusion de la date de fin. Le calculateur évalue alors également la journée de fin selon qu'elle est ouvrable, ouvrée ou fériée, et met à jour tous les compteurs en temps réel.",
  },
  {
    question: "L'outil fonctionne-t-il sur smartphone et tablette sans téléchargement ?",
    answer:
      "Oui, ce calculateur est entièrement conçu pour fonctionner directement dans n'importe quel navigateur web sur ordinateur, smartphone et tablette, sans installation ni inscription. Son interface claire et réactive s'adapte automatiquement à la taille de l'écran, avec des sélecteurs de date natifs et des boutons accessibles. Les boutons de copie et de réinitialisation n'apparaissent qu'une fois le résultat généré afin de maintenir une mise en page épurée et rapide.",
  },
  {
    question: "Les jours fériés français sont-ils mis à jour pour plusieurs années ?",
    answer:
      "Oui, notre générateur de jours fériés français calcule automatiquement les dates fixes (comme le 1er janvier, le 1er mai, le 8 mai, le 14 juillet, le 15 août, le 1er novembre, le 11 novembre et le 25 décembre) ainsi que les fêtes mobiles liées à Pâques (lundi de Pâques, jeudi de l'Ascension et lundi de Pentecôte) selon l'algorithme grégorien sur une large plage d'années. Vous pouvez ainsi vérifier des périodes passées ou planifier des projets futurs en toute confiance.",
  },
  {
    question: "Comment copier facilement le résultat d'un calcul de jours ouvrables ?",
    answer:
      "Dès que les deux dates sont saisies et que les résultats apparaissent, un bouton de copie est disponible juste en dessous des indicateurs. En cliquant dessus, un récapitulatif structuré incluant la plage de dates, le nombre de jours ouvrables, les jours ouvrés, les jours fériés exclus et les jours calendaires est copié dans votre presse-papiers. Vous pouvez le coller directement dans un e-mail, un tableur ou un document de suivi.",
  },
  {
    question: "Pourquoi un message d'alerte s'affiche-t-il sous les champs de date ?",
    answer:
      "Pour garantir la fiabilité des résultats et éviter l'affichage de chiffres incomplets, l'outil vérifie en continu que la date de début et la date de fin sont toutes deux renseignées. Tant qu'une date manque ou est incomplète, un message d'alerte apparaît sous le champ correspondant et aucun bloc de résultat n'est affiché. Dès que les deux dates sont saisies, l'avertissement disparaît et le calcul s'affiche automatiquement.",
  },
  {
    question: "Mes dates et données saisies sont-elles envoyées à un serveur ?",
    answer:
      "Non, tous les calculs de jours ouvrables, jours ouvrés et jours fériés s'exécutent exclusivement côté client dans votre navigateur. Aucune information n'est transmise ni stockée sur un serveur externe, ce qui assure la confidentialité de vos plannings, contrats et projets tout en offrant une exécution instantanée.",
  },
];