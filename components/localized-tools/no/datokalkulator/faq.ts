export interface FaqItem {
  question: string;
  answer: string;
}

export const datokalkulatorFaqs: FaqItem[] = [
  {
    question: "Hvordan fungerer en datokalkulator og hvordan beregner jeg dager mellom to datoer?",
    answer:
      "En datokalkulator beregner automatisk nøyaktig antall dager, uker, måneder og år mellom en valgt startdato og sluttdato uten at du trenger å trykke på en egen beregningsknapp. Når du fyller inn begge datoene i vår dato kalkulator, oppdateres resultatet umiddelbart i nettleseren din. Du kan også velge om tellingen skal være inkluderende (inclusive) eller ekskluderende (exclusive) for sluttdagen, noe som er svært nyttig ved prosjektplanlegging, leieperioder, ferieoversikt og fristberegning. Dersom en av datoene mangler eller er ugyldig, vises en tydelig varselmelding slik at du vet nøyaktig hva som må fullføres. Verktøyet følger den gregorianske kalenderen og tar hensyn til skuddår og ulik månedslengde, slik at du får pålitelige tall til både privat bruk, studier og profesjonell planlegging."
  },
  {
    question: "Hvordan bruker jeg dato kalkulator til å legge til eller trekke fra dager?",
    answer:
      "For å legge til eller trekke fra et bestemt antall dager fra en startdato velger du operasjonen Legg til dager eller Trekk fra dager i vår datokalkulator, angir startdatoen og skriver inn antall dager i tallfeltet. Så snart inputet er fullført, regner kalkulatoren automatisk ut ny sluttdato, ukedag og total varighet. Dette gjør det enkelt å finne forfallsdatoer, leveringsfrister, karantenetider eller fremtidige milepæler uten manuell blading i kalenderen. Hvis du skriver inn et ugyldig eller ufullstendig antall dager, stanses beregningen midlertidig og en tydelig advarsel vises på skjermen. Med presis dato kalkulator-logikk unngår du feil ved månedsskifter og årsskifter, og du får et oversiktlig resultat som er klart til kopiering og videre planlegging."
  },
  {
    question: "Hva er forskjellen på inkluderende og ekskluderende dager i en datokalkulator?",
    answer:
      "I en datokalkulator betyr ekskluderende telling (exclusive) at du teller antall dager som går mellom startdatoen og sluttdatoen, på samme måte som antall dager mellom mandag og onsdag er 2 dager. Inkluderende telling (inclusive) legger til én dag slik at både startdatoen og sluttdatoen regnes med i totalen, noe som ofte brukes når du teller arbeidsdager, hotellnetter, kursdager eller aktive abonnementsdager. Ved å bytte mellom disse alternativene i vår dato kalkulator ser du øyeblikkelig hvordan totalt antall dager, uker og omtrentlige måneder endrer seg. Denne funksjonaliteten gjør verktøyet ekstra presist når du skal dokumentere perioder i kontrakter, timelister eller reiseplaner der start- og sluttdato har praktisk betydning."
  },
  {
    question: "Hvordan beregner datokalkulator uker, måneder og år nøyaktig?",
    answer:
      "Når du oppgir startdato og sluttdato i en datokalkulator, omregnes tidsrommet automatisk til totalt antall dager, antall hele uker (delt på 7 med restdager) samt en kalenderbasert fordeling i år, måneder og dager. Fordi måneder har ulik lengde fra 28 til 31 dager og skuddår har 366 dager, gir en kombinasjon av eksakt dagtelling og kalenderoppdeling det mest realistiske bildet av varigheten. I vår dato kalkulator vises både samlet dagantall og oppdelingen i år, måneder, uker og dager side om side. Dersom du legger inn en sluttdato som er tidligere enn startdatoen i differansemodus, gir kalkulatoren en klar melding om at sluttdatoen bør være etter eller lik startdatoen, slik at du alltid kan stole på resultatet."
  },
  {
    question: "Hvorfor får jeg varselmelding når jeg fyller inn datoer i kalkulatoren?",
    answer:
      "Varselmeldingen i denne datokalkulator-løsningen er laget for å sikre høy datakvalitet og forhindre misvisende resultater når et felt er tomt, ufullstendig eller satt i feil rekkefølge. Siden kalkulatoren beregner alt automatisk uten knapp, må alle påkrevde inputfelt være gyldige før output vises. Hvis startdato mangler, sluttdato mangler i differanseberegning, eller antall dager er under 0 ved pluss/minus-beregning, får du en vennlig og tydelig beskjed på norsk som forklarer hva som mangler. Så snart du fullfører inputet korrekt, forsvinner varselet automatisk og de beregnede verdiene for dager, uker, måneder, år og ny dato vises umiddelbart."
  },
  {
    question: "Kan en datokalkulator brukes til planlegging av ferier, prosjekter og frister?",
    answer:
      "Ja, en datokalkulator er et svært praktisk verktøy for både ferieplanlegging, prosjektstyring, eksamensnedtelling og juridiske eller økonomiske frister. Når du skal planlegge en reise eller et prosjekt, hjelper dato kalkulator deg med å se nøyaktig hvor mange dager og uker du har til rådighet, eller hvilken dato en oppgave må være ferdig hvis den skal vare i for eksempel 45 eller 90 dager. Ved å kombinere automatisk beregning med inkluderende eller ekskluderende dager får du full kontroll på tidslinjen uten behov for regneark eller manuell opptelling. Dette sparer tid i hverdagen og reduserer risikoen for feilberegninger når tidsfrister nærmer seg."
  },
  {
    question: "Hva bør jeg sjekke når jeg bruker dato kalkulator på tvers av skuddår?",
    answer:
      "Skuddår inntreffer hvert fjerde år i den gregorianske kalenderen og legger til 29. februar som en ekstra dag i året. Når en periode strekker seg over februar i et skuddår, blir det totale antallet dager én dag høyere enn i et vanlig år på 365 dager. Vår datokalkulator håndterer skuddår automatisk i bakgrunnen ved hjelp av standard kalenderdatoer, slik at du ikke trenger å gjøre egne justeringer for 29. februar. Enten du regner ut dager mellom to år eller legger til et høyt antall dager fra en gitt dato, tar kalkulatoren hensyn til faktiske kalenderdager og gir deg nøyaktige resultater."
  },
  {
    question: "Hvordan sikrer jeg god SEO og brukeropplevelse med en datokalkulator på nett?",
    answer:
      "En god datokalkulator på nett bør kombinere rask lastetid, tydelig typografi, høy kontrast og automatisk beregning uten unødvendige klikk. Når brukere søker etter dato kalkulator eller datokalkulator, forventer de et responsivt verktøy som fungerer like godt på mobil som på desktop, med klare forklaringer på hvordan beregningene utføres. Tydelige overskrifter, tilgjengelige knapper og skjermleservennlige etiketter bidrar til både bedre brukeropplevelse og sterkere søkemotoroptimalisering. I tillegg gjør automatisk validering av ufullstendig input det enkelt for besøkende å rette opp manglende verdier og raskt finne svaret de leter etter."
  },
  {
    question: "Hvilke fordeler gir automatisk beregning uten knapp i en datokalkulator?",
    answer:
      "Automatisk beregning i en datokalkulator gjør arbeidsflyten raskere fordi resultatet oppdateres i sanntid hver gang du endrer en dato, et antall dager eller en tellemodus. Du slipper ekstra museklikk eller ventetid, og du ser umiddelbart hvordan en liten endring i sluttdato eller antall dager påvirker totalt antall uker, måneder og dager. Samtidig sørger innebygd inputkontroll for at ufullstendige felter ikke gir tomme eller feilaktige tall, men i stedet viser en klar melding om hva som må fylles ut. Denne kombinasjonen av fart og presisjon gjør verktøyet ideelt for raske oppslag i en travel hverdag."
  },
  {
    question: "Hvordan kan jeg sammenligne ulike datointervaller effektivt med dato kalkulator?",
    answer:
      "For å sammenligne to eller flere datointervaller effektivt kan du først notere resultatet for første periode i vår datokalkulator og deretter oppdatere startdato eller sluttdato for neste periode. Siden beregningen skjer automatisk med en gang feltene er utfylt, kan du teste flere scenarier på få sekunder. Du kan for eksempel sammenligne varigheten av to ulike kampanjeperioder, leieavtaler eller studietrinn i både dager og uker. Ved å bruke samme inkluderende eller ekskluderende innstilling gjennom hele sammenligningen sikrer du at tallene er konsistente og direkte sammenlignbare."
  },
  {
    question: "Er denne datokalkulator-tjenesten gratis og tilgjengelig på alle enheter?",
    answer:
      "Ja, denne datokalkulator-løsningen er helt gratis å bruke og bygget for å fungere sømløst i moderne nettlesere på mobiltelefon, nettbrett og datamaskin. Grensesnittet er utformet med tydelige kontraster, lettleste skriftstørrelser og tastaturvennlige elementer som følger gode prinsipper for universell utforming og tilgjengelighet. Alle beregninger skjer direkte i nettleseren din, noe som gir rask respons og høy ytelse. Enten du trenger en kjapp dato kalkulator hjemme, på kontoret eller på farten, har du alltid tilgang til nøyaktige dato- og dagberegninger."
  },
  {
    question: "Hva kjennetegner en pålitelig nettbasert datokalkulator for daglig bruk?",
    answer:
      "En pålitelig nettbasert datokalkulator kjennetegnes av nøyaktig kalenderlogikk, umiddelbar oppdatering, tydelige feil- og varselmeldinger og et ryddig grensesnitt uten distraksjoner. Når du bruker verktøyet til å finne dager mellom datoer eller legge til og trekke fra dager, skal det være lett å se hvilke verdier som er lagt inn og hva hvert tall i resultatet betyr. Med støtte for både uker, måneder, år og inkluderende/ekskluderende telling dekker denne datokalkulator-en både enkle og mer detaljerte behov. Det gir trygghet i hverdagen når du planlegger fremover eller ser tilbake på tidligere datoer."
  }
];
