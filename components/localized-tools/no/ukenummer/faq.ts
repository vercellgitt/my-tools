export interface FaqItem {
  question: string;
  answer: string;
}

export const ukenummerFaqs: FaqItem[] = [
  {
    question: "Hvordan finner jeg ukenummer og uke nummer for en bestemt dato?",
    answer:
      "For å finne riktig ukenummer eller uke nummer velger du ganske enkelt en dato i vår kalkulator, så beregnes ukenummeret automatisk etter ISO 8601-standarden uten at du trenger å trykke på noen knapp. Du ser straks hvilket ukenummer datoen tilhører, hvilket ISO-år uken hører inn under, samt startdato (mandag) og sluttdato (søndag) for den aktuelle uken. Dette er svært nyttig når du skal planlegge møter, leveranser, skole- og studieuker eller skiftplaner der det henvises til ukenummer i stedet for kalenderdato. Dersom datofeltet står tomt eller er ugyldig, vises en tydelig varselmelding slik at du vet at datoinputet må fullføres."
  },
  {
    question: "Hva er ISO 8601-standarden for ukenummer og ukenumre?",
    answer:
      "ISO 8601 er den internasjonale standarden for dato- og tidsangivelse, og den brukes i Norge og store deler av Europa for beregning av ukenummer og ukenumre. Ifølge ISO 8601 starter hver uke på en mandag og avsluttes på en søndag, og uke 1 i et år er definert som den første uken som inneholder minst fire dager i det nye året (ekvivalent med uken som inneholder årets første torsdag). Derfor kan noen dager i slutten av desember eller begynnelsen av januar tilhøre ukenummer 1 eller 52/53 i et annet ISO-år enn selve kalenderåret. Vår kalkulator følger ISO 8601 nøyaktig og viser både ukenummer og ukeperiode."
  },
  {
    question: "Hvordan sjekker jeg ukenummer for et helt år og ser antall uker i året?",
    answer:
      "Du kan bytte til årsoversikt i kalkulatoren og skrive inn et årstall for å se hvor mange ISO-uker det aktuelle året har, enten 52 eller 53 uker, samt start- og sluttdato for uke 1 og siste uke i året. Ved å angi et spesifikt ukenummer i det valgte året får du også opp mandagen og søndagen som avgrenser den uken. Dette gjør det enkelt å få oversikt over hele ukenumre-strukturen for et år i forkant, noe som er praktisk ved årsplanlegging, budsjettoppfølging og ferieavvikling."
  },
  {
    question: "Hvorfor er det nyttig å se start- og sluttdato for hver uke?",
    answer:
      "Når noen sier uke 14 eller uke 42, trenger du ofte å vite hvilke konkrete kalenderdatoer uken starter på mandag og slutter på søndag. Ved å vise startdato og sluttdato sammen med ukenummer gjør kalkulatoren det enkelt å knytte uke nummer til faktiske dager i måneden. Dette reduserer misforståelser i prosjekter, logistikk og kundedialog, spesielt når en uke strekker seg over et månedsskifte fra for eksempel mars til april."
  },
  {
    question: "Hvordan finner jeg nåværende ukenummer raskt i nettleseren?",
    answer:
      "Du kan bruke hurtigvalget for dagens dato i kalkulatoren for å umiddelbart se gjeldende ukenummer, startdato og sluttdato for uken du befinner deg i nå. Siden beregningen skjer automatisk uten knapp, får du svaret direkte på skjermen så snart datoen er valgt. Å ha rask tilgang til gjeldende uke nummer sparer tid i arbeidshverdagen når du skal referere til inneværende eller neste uke i e-poster, planer eller rapporter."
  },
  {
    question: "Hva skjer hvis dato- eller årsfeltet er ufullstendig?",
    answer:
      "Fordi kalkulatoren beregner resultatet automatisk uten egen knapp, må dato- eller årsfeltet være gyldig for at ukenummer og ukeperiode skal kunne vises. Hvis datofeltet er tomt eller et årstall er utenfor et gyldig område som 1900–9999, vises en tydelig varselmelding på norsk som forklarer hva som må fylles ut. Så snart du legger inn en gyldig dato eller et gyldig år, oppdateres visningen automatisk uten forsinkelser."
  },
  {
    question: "Hvorfor kan et år ha 53 ukenumre i stedet for 52?",
    answer:
      "Et vanlig år på 365 dager består av 52 uker og én ekstra dag, mens et skuddår på 366 dager består av 52 uker og to ekstra dager. Når et år begynner på en torsdag – eller et skuddår begynner på en onsdag eller torsdag – får året en 53. ISO-uke. Vår kalkulator tar høyde for dette automatisk etter ISO 8601, slik at du kan se nøyaktig hvilke år som har 53 ukenumre og hvilke datoer uke 53 dekker."
  },
  {
    question: "Hvordan skiller norsk ukenummer-praksis seg fra enkelte andre land?",
    answer:
      "I Norge følger vi ISO 8601 der uken starter på mandag og uke 1 har minst fire dager i det nye året, mens enkelte land utenfor Europa regner søndag som første ukedag eller bruker andre regler for uke 1. Derfor er det viktig at en norsk ukenummer-kalkulator bruker ISO 8601 som standard, slik at ukenumre stemmer med norske kalendere, arbeidsplaner og skoleruter."
  },
  {
    question: "Hvordan bidrar en rask og tilgjengelig ukenummer-kalkulator til god SEO?",
    answer:
      "Brukere som søker etter ukenummer eller uke nummer forventer et raskt, presist og lettlest svar uten unødvendige steg. Et verktøy med automatisk beregning, høy kontrast, tydelige overskrifter og god struktur gir en sterk brukeropplevelse og støtter god søkemotoroptimalisering. Samtidig gjør klare forklaringer på ISO 8601 og ukenumre siden mer nyttig for både nye og tilbakevendende brukere."
  },
  {
    question: "Kan jeg bruke verktøyet til å planlegge uker frem i tid for prosjekter?",
    answer:
      "Ja, du kan velge en fremtidig dato eller et fremtidig år og ukenummer for å se hvilken uke og hvilke datoer som gjelder lenger frem i tid. Dette gjør det enkelt å sette opp milepæler etter ukenummer i prosjektplaner, produksjonslister eller kampanjekalendere. Fordi alt skjer automatisk med en gang inputet er gyldig, kan du sjekke flere uker på kort tid."
  },
  {
    question: "Er ukenummer-kalkulatoren gratis å bruke på mobil og datamaskin?",
    answer:
      "Ja, kalkulatoren er helt gratis å bruke og responsivt utformet for både mobiltelefoner, nettbrett og datamaskiner. Grensesnittet har tydelige knapper, god lesbarhet og innebygd tilbakemelding ved manglende input. Alle beregninger skjer lokalt og umiddelbart i nettleseren din."
  },
  {
    question: "Hva bør jeg alltid dobbeltsjekke ved årsskifter når jeg bruker ukenumre?",
    answer:
      "Ved årsskifter hender det at ukenummeret tilhører fjorårets siste uke eller årets første uke selv om kalenderdatoen allerede har bikket nytt år eller gjenstår i desember. Ved å sjekke både ukenummer og start-/sluttdato for uken i vår kalkulator unngår du å blande kalenderår og ISO-ukeår. Det gir en trygg og nøyaktig oversikt ved planlegging rundt nyttår."
  }
];
