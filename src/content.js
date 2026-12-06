// ─────────────────────────────────────────────────────────────────────────────
//  Alt innhold på siden ligger her. Endre tekstene, lagre, og deploy på nytt.
//  Du trenger ikke røre noe annet. Ting i [HAKEPARENTES] er plassholdere.
// ─────────────────────────────────────────────────────────────────────────────

export const tilgang = {
  // SHA-256 av tilgangskoden (ikke selve koden). Lag en ny med:
  //   npm run hash-kode -- NYKODE
  // Nåværende kode: PREJULESANG
  kodeHash: '3c57eb0f20fee34500977a316319af79b511749092c35a6f090a0ff04fae4ce8',
};

export const kveld = {
  tittel: 'Juleverksted',
  // Dato og starttid styrer nedtellingen. Format: ÅÅÅÅ-MM-DDTTT:MM (norsk tid).
  start: '2026-12-11T19:00',
  datoTekst: 'Fredag 11. desember',
  tidTekst: 'kl. 19.00',
  velkomst:
    'Nissen har meldt fra om akutt mangel på verkstedhjelpere, og vi har sagt ja på vegne av dere alle. Ingen fagbrev kreves, og forkle er frivillig. Det eneste vi kan love, er glitter på steder dere ikke visste fantes.',
};

export const praktisk = {
  adresse: 'Huldervegen 65',
  // Eventyraktig veibeskrivelse ut fra nabogatene. Vises under adressen.
  veibeskrivelse:
    'Det var en gang et juleverksted som lå så langt inne i eventyret at selv nissen måtte spørre om veien. På veien møter dere kjente fjes: Bukkene Bruse trasker forbi, Tyrihans har en morsom historie, og trollene i Trollsvingen er overraskende hyggelige i desember. Spør Askeladden, han finner alltid frem. Huldra holder til i Huldervegen 65, der det lyser i vinduene og snacksen står klar. Snipp, snapp, snute, så er dere ute (av bilen).',
  adresseNotat: 'Ring på, så åpner vi.',
  // Kartlenke og kalenderfil vises automatisk når adressen er fylt ut.
  // De tre punktene under eventyret i «Praktisk».
  drikke: 'Ta med det dere har lyst til å drikke, enten det er gløgg, rødvin eller brus. Vi stiller med glass og korketrekker, og lover å ikke blande noe i glitterlimet.',
  mat: 'Det blir ingen middag, men vi setter frem snacks og småplukk. Har dere lyst til å ta med noe godt, eller har et ønske, er dere hjertelig velkomne.',
  taMed: 'Godt humør, og gjerne en idé til hva vi skal finne på. Legg den inn under Planlegging, så stemmer vi over forslagene sammen.',
};

// Programmet er ikke spikret: gjestene foreslår og stemmer under Planlegging.
// Her står bare det som ligger fast. Forslag som krysses av som «med i programmet»
// legges inn i tidslinjen automatisk, sortert etter klokkeslett.
export const programFast = [
  { tid: '19.00', tittel: 'Vi tar imot dere', tekst: 'Ta med det dere vil drikke, så har vi snacks på bordet.' },
];

// Typer programforslag (brukes i skjemaet og som merkelapp).
export const programTyper = [
  { id: 'verksted', tekst: 'Verksted' },
  { id: 'mat', tekst: 'Snacks og drikke' },
  { id: 'kos', tekst: 'Aktivitet/lek' },
  { id: 'annet', tekst: 'Annet' },
];

// Idéer til verksteder. Vises som inspirasjon, og kan foreslås til programmet med ett trykk.
// «ikon» kan være: krans, hus, kort, stjerne, gran.
export const aktiviteter = [
  {
    ikon: 'krans',
    tittel: 'Adventskrans',
    tekst: 'En enkel krans av gran, mose og fire lys. Vi har halmringer og ståltråd til alle.',
  },
  {
    ikon: 'hus',
    tittel: 'Pepperkakehus',
    tekst: 'Hvert par bygger ett hus. Vi stiller med ferdig stekte vegger og melisglasur.',
  },
  {
    ikon: 'kort',
    tittel: 'Julekort',
    tekst: 'For dem som vil ha en rolig stund: stempler, akvarell og fint papir.',
  },
];


// Gjestelisten (bare fornavn, siden er åpen for alle med lenken). «id» brukes i databasen. Ikke endre id etter at folk har svart.
export const par = [
  { id: 'vert', navn: ['Pål André', 'Ingrid'], vert: true },
  { id: 'par-2', navn: ['Sander', 'Kristina'] },
  { id: 'par-3', navn: ['Bjørn-Terje', 'Camilla'] },
  { id: 'par-4', navn: ['Eivind', 'Eirill'] },
];

// Forslag i «Hvem tar med hva». Gjestene kan legge til flere selv.
export const taMedForslag = [
  'Drikke til deling',
  'Snacks til bordet',
  'Ekstra limpistol',
  'Godteri til pepperkakehus',
  'Gran og mose til kransene',
  'Stearinlys',
]

// Avstemminger (valgfritt). Tom liste skjuler seksjonen. Hvert par har én stemme.
// (Programmet stemmes over for seg, under «Programforslag».)
export const avstemminger = [
  // Eksempel:
  // { id: 'musikk', sporsmal: 'Hva skal stå på?', valg: [{ id: 'norsk', tekst: 'Norske julesanger' }, { id: 'jazz', tekst: 'Julejazz' }] },
]
