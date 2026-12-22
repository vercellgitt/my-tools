// components/localized-tools/sv/bmi-kalkylatorn/faq.ts
export interface FaqItem {
  question: string;
  answer: string;
}

export const svBmiCalculatorFaqs: FaqItem[] = [
  {
    question: "Vad är en BMI-kalkylator och hur fungerar den?",
    answer:
      "En BMI-kalkylator är ett digitalt verktyg som beräknar ditt Body Mass Index utifrån din längd och din vikt. Genom att dividera vikten i kilogram med längden i meter i kvadrat får du ett nyckeltal som används för att bedöma om din kroppsvikt ligger inom ett normalt intervall. Den här avancerade versionen fungerar helt lokalt i webbläsaren utan att skicka data till någon server, vilket ger omedelbara beräkningar så fort du skriver in dina värden. Utöver grundläggande BMI visar kalkylatorn även BMI Prime, uppskattad kroppsfettprocent, midja–längd-kvot, midja–höft-kvot, BMR och TDEE. Du kan växla mellan metriska och imperiska enheter samt mellan vuxenläge och barn/ungdomsläge. Resultaten är avsedda som vägledning och ersätter inte en medicinsk bedömning av läkare eller dietist.",
  },
  {
    question: "Hur räknar man ut BMI manuellt och automatiskt?",
    answer:
      "För att räkna ut BMI i det metriska systemet tar du din vikt i kilogram och dividerar med din längd i meter upphöjt till två, det vill säga BMI = vikt (kg) / (längd (m) × längd (m)). Om du använder centimeter omvandlar du först längden till meter genom att dela med 100. I det imperiska systemet multiplicerar du vikten i pounds med 703 och dividerar med längden i tum i kvadrat. I den här BMI-kalkylatorn sker hela omvandlingen automatiskt när du väljer centimeter, meter, feet och inches, kilogram, pounds eller stone. Det finns ingen beräkna-knapp eftersom alla mätvärden uppdateras i realtid. Samtidigt beräknas målviktens BMI, vikt att gå ner eller gå upp samt ditt hälsosamma viktintervall utan fördröjning.",
  },
  {
    question: "Vad visar en BMI-tabell för vuxna?",
    answer:
      "En BMI-tabell för vuxna delar in resultatet i standardiserade kategorier enligt internationella riktlinjer. Undervikt motsvarar ett BMI under 18,5, normalvikt ligger mellan 18,5 och 24,9, övervikt mellan 25,0 och 29,9 och fetma delas in i klass I (30,0–34,9), klass II (35,0–39,9) och klass III (40,0 eller högre). Tabellerna är enkla att överblicka men tar inte hänsyn till muskelmassa, benstomme eller var fettet är placerat på kroppen. Därför kompletterar den här kalkylatorn skalan med midjemått, höftmått, halsmått och uppskattad kroppsfettprocent. På så sätt får du en mer nyanserad bild av din kroppssammansättning än vad enbart ett indexvärde kan ge.",
  },
  {
    question: "Skiljer sig BMI för kvinnor och män?",
    answer:
      "Själva BMI-formeln är densamma för kvinnor och män, men tolkningen av kroppssammansättning skiljer sig åt. Kvinnor har i genomsnitt en högre andel essensielt kroppsfett och annan fettfördelning än män, medan män ofta har högre muskelmassa och basalomsättning. I den här kalkylatorn används ditt valda kön för att anpassa uppskattad kroppsfettprocent, idealvikt, BMR och midja–höft-kvot. Midja–höft-kvoten och midja–längd-kvoten hjälper till att bedöma bukfetma, som har starkare koppling till metabola risker än totalvikten ensam. Att kombinera BMI med mått kring midja, höft och hals ger därför ett mer träffsäkert beslutsunderlag.",
  },
  {
    question: "Hur fungerar BMI för barn och ungdomar?",
    answer:
      "För barn och ungdomar mellan 2 och 19 år används inte fasta vuxengränser eftersom kroppen förändras snabbt under tillväxten. I stället jämförs värdena mot ålders- och könspecifika percentilkurvor för att avgöra om barnet följer en jämn tillväxtkurva. När du aktiverar läget för barn och ungdomar i kalkylatorn visas en anpassad percentilbedömning utifrån ålder, kön, längd och vikt. Tillfälliga variationer i vikt och längd är vanliga under tillväxtspurtar. Om du är osäker på ett barns tillväxtkurva bör du alltid kontakta skolhälsovården eller barnläkare för individuell rådgivning.",
  },
  {
    question: "Vad är ett normalt BMI och vad betyder BMI Prime?",
    answer:
      "Ett normalt BMI för vuxna ligger vanligtvis mellan 18,5 och 24,9, vilket motsvarar det hälsosamma viktintervallet för din längd. BMI Prime är kvoten mellan ditt faktiska BMI och den övre gränsen för normalvikt (25). Ett BMI Prime under 1,0 innebär att du ligger under gränsen för övervikt, medan 0,74 till 0,99 motsvarar normalvikt. Att följa både BMI och BMI Prime gör det enklare att se hur nära eller långt ifrån referensgränsen du befinner dig när du arbetar mot en målvikt.",
  },
  {
    question: "Hur hänger BMI ihop med kroppsfett, BMR och TDEE?",
    answer:
      "BMI mäter enbart vikt i relation till längd och skiljer inte mellan fettfri massa och kroppsfett. Genom att lägga till halsmått, midjemått, höftmått, ålder och kön kan kalkylatorn ge en uppskattad kroppsfettprocent. Dessutom beräknas BMR (basalomsättning), som visar hur mycket energi kroppen förbrukar i vila, samt TDEE (total daglig energiförbrukning) utifrån din aktivitetsnivå. Tillsammans hjälper dessa värden dig att planera en realistisk takt för viktminskning, viktuppgång eller viktstabilitet.",
  },
  {
    question: "Hur använder jag midja–längd-kvot och midja–höft-kvot?",
    answer:
      "Midja–längd-kvoten beräknas genom att dividera midjemåttet med längden i samma enhet och används ofta som ett komplement för att bedöma central fetma. Midja–höft-kvoten beräknas genom att dividera midjemåttet med höftmåttet och ger en indikation på fettfördelning. När du fyller i midjemått och höftmått uppdateras båda kvoterna automatiskt. Om du lämnar dessa fält tomma visas tydliga påminnelser under respektive fält så att du vet exakt vilka mått som saknas.",
  },
  {
    question: "Varför visas varningsmeddelanden under inmatningsfälten?",
    answer:
      "Kalkylatorn använder löpande validering utan någon skicka-knapp. Om ett fält är tomt eller innehåller ett orimligt värde visas ett tydligt rött meddelande direkt under fältet som uppmanar dig att slutföra din inmatning. Så snart du anger ett giltigt värde försvinner varningen automatiskt och alla beräkningar uppdateras. Om du rensar ett fält igen återkommer meddelandet direkt.",
  },
  {
    question: "Hur beräknas vikt att gå ner, vikt att gå upp och målviktens BMI?",
    answer:
      "När du anger en målvikt jämför kalkylatorn din nuvarande vikt med ditt mål. Om din nuvarande vikt är högre än målvikten visas hur många kilogram du behöver gå ner; om den är lägre visas hur många kilogram du behöver gå upp. Samtidigt beräknas målviktens BMI utifrån din längd så att du kan kontrollera om målet hamnar inom det hälsosamma viktintervallet.",
  },
  {
    question: "Är denna avancerade BMI-kalkylator gratis och privat?",
    answer:
      "Ja, verktyget är helt kostnadsfritt och körs 100 procent klientsides i din webbläsare. Inga personuppgifter, kroppsmått eller beräkningar sparas på externa servrar. Du kan när som helst återställa alla fält med återställningsknappen och arbeta vidare med nya värden.",
  },
  {
    question: "Hur ofta bör jag mäta BMI och kroppsmått?",
    answer:
      "För de flesta räcker det att mäta vikt och kroppsmått varannan till var fjärde vecka under samma tid på dygnet, till exempel på morgonen före frukost. Dagliga viktfluktuationer beror ofta på vätskebalans, saltintag och matsmältning snarare än förändringar i kroppsfett.",
  },
  {
    question: "Fungerar kalkylatorn på mobil och surfplatta?",
    answer:
      "Ja, layouten är byggd med responsiv CSS och tydlig kontrast för att fungera smidigt på mobiltelefoner, surfplattor och datorer med snabb laddningstid och full tillgänglighet.",
  },
];