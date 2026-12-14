export interface FaqItem {
  question: string;
  answer: string;
}

export const kalenderMedUkenummerFaqs: FaqItem[] = [
  {
    question: "Hvordan fungerer en kalender med ukenummer og kalender med ukenr?",
    answer:
      "En kalender med ukenummer eller kalender med ukenr viser kalenderdager sammen med ukenummeret (uke 1–53) for hver uke etter norsk standard (mandag til søndag). Når du velger år og måned i vårt verktøy, oppdateres kalendervisningen automatisk uten at du trenger å trykke på noen knapp. Du ser straks hvilke ukenumre som hører til månedens uker, hvordan dagene fordeler seg på ukedagene, og hvilken dag som eventuelt er markert som dagens dato. Dersom år eller måned mangler eller er ugyldig, vises en tydelig varselmelding slik at du raskt kan fullføre inputet."
  },
  {
    question: "Hvordan bytter jeg mellom månedskalender og årskalender med ukenumre?",
    answer:
      "Du kan veksle mellom månedsvisning og årsvisning i toppen av verktøyet for å se enten én detaljert måned eller alle tolv månedene i et valgt år med tilhørende ukenummer. I månedsvisningen kan du skifte måned og år med tydelige kontroller eller direkte input, mens årsvisningen gir en kompakt oversikt over hele året med ukenumre for hver rad. Alle endringer skjer automatisk og umiddelbart så snart inputfeltene er gyldige."
  },
  {
    question: "Hvorfor starter uken på mandag i en norsk kalender ukenr og kalender ukenummer?",
    answer:
      "I Norge og etter ISO 8601-standarden starter uken alltid på mandag og avsluttes på søndag. En kalender ukenr eller kalender ukenummer som følger mandag-til-søndag gjør det enkelt å lese av både arbeidsuker og ukenummer i tråd med norske skoleruter, arbeidsplaner og kalendere. Derfor er første kolonne i hver ukerad ukenummeret, etterfulgt av mandag til søndag."
  },
  {
    question: "Hvordan markeres dagens dato i kalenderen?",
    answer:
      "Når du viser måneden eller året som inneholder dagens dato, markeres selve datoen med en tydelig visuell fremheving og kontrast slik at du lett får øye på den. Dette gjør det raskt å orientere seg i forhold til inneværende uke, kommende dager og resten av måneden uten å måtte lete gjennom hele rutenettet. Markeringen oppdateres automatisk når du navigerer mellom måneder og år."
  },
  {
    question: "Hva er forskjellen på ukenr kalender, ukenummer kalender og kalender med ukenumre?",
    answer:
      "Begrepene ukenr kalender, ukenummer kalender og kalender med ukenumre brukes ofte om hverandre av brukere som søker etter en kalender som tydelig viser ukenumre ved siden av ukedagene. Enten du søker med forkortelsen ukenr eller det fulle ordet ukenummer, er målet det samme: å se både kalenderdato og ukenummer på ett sted. Vår løsning samler begge behov i et oversiktlig og raskt verktøy."
  },
  {
    question: "Hva skjer hvis årstall eller måned ikke er komplett utfylt?",
    answer:
      "Siden kalenderen tegnes og oppdateres automatisk uten egen beregningsknapp, kreves et gyldig årstall (for eksempel 2026) og en gyldig måned (1 til 12) i månedsvisning. Hvis et felt er tomt eller utenfor gyldig område, vises en tydelig varselmelding som forklarer hva som må fylles ut. Så snart du fullfører inputet, vises den oppdaterte kalenderen øyeblikkelig."
  },
  {
    question: "Hvordan hjelper årskalender med ukenummer ved langtidsplanlegging?",
    answer:
      "En årskalender med ukenummer gir deg oversikt over alle tolv månedene og deres ukenumre samlet, noe som er svært nyttig når du planlegger ferier, prosjekter, sesonger eller arrangementer et år frem i tid. Du kan raskt se hvor månedsskiftene treffer ulike ukenumre og hvilke uker som ligger i hver måned. Alt skjer automatisk så snart årstallet er valgt."
  },
  {
    question: "Hvordan sikrer denne kalenderen god tilgjengelighet og brukervennlighet?",
    answer:
      "Kalenderen bruker semantiske tabeller og overskrifter med tydelige rad- og kolonneoverskrifter for ukedager og ukenummer, samt god fargekontrast og tastaturtilgang. Dette gjør det enklere for både skjermlesere og vanlige brukere å navigere i datoene. I tillegg sikrer fraværet av unødvendige animasjoner og tunge skript rask innlasting."
  },
  {
    question: "Hvorfor er automatisk oppdatering uten knapp en fordel i en kalender?",
    answer:
      "Når du skifter måned eller år i en kalender med ukenummer, vil du at oversikten skal endre seg med en gang uten ekstra klikk på en oppdater-knapp. Automatisk oppdatering gjør det raskt å bla gjennom måneder og år for å finne riktig ukenummer og dato. Samtidig beskytter innebygd validering mot ufullstendig input."
  },
  {
    question: "Kan jeg sjekke historiske eller fremtidige år i kalenderen?",
    answer:
      "Ja, du kan skrive inn både tidligere og fremtidige årstall innenfor et bredt gyldig område for å se hvordan månedene og ukenumrene så ut eller vil se ut. Det gjør verktøyet nyttig både når du skal bekrefte en dato bakover i tid og når du planlegger fremover."
  },
  {
    question: "Er kalender med ukenummer gratis å bruke på alle enheter?",
    answer:
      "Ja, verktøyet er helt gratis å bruke og tilpasset både mobilskjermer og dataskjermer med et rent, oversiktlig oppsett. Tabellene tilpasser seg skjermbredden slik at du enkelt kan lese ukenummer og ukedager uten rot."
  },
  {
    question: "Hvordan leser jeg ukenummeret i hver ukerad i kalenderen?",
    answer:
      "I hver ukerad står ukenummeret tydelig angitt i egen ukenummer-kolonne til venstre for mandag til søndag, i tråd med norsk standard. Dermed ser du med ett blikk hvilken uke hver rad representerer og hvilke datoer som hører til uken."
  }
];
