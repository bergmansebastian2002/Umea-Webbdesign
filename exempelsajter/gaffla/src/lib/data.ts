/**
 * Allt innehåll för exempelsajten Gaffla.
 *
 * Gaffla är en PÅHITTAD restaurang. Sajten är ett säljexempel för
 * restauranger med lunchbuffé + pizza/pasta (byggd för att visa
 * Restaurang Mix hur en modern sajt kan se ut). Namn, adress, priser och
 * rätter är fiktiva. Telefonnumret ligger i PTS serie för fiktiva nummer
 * (070-174 06 05 till 070-174 06 99) och går inte till någon.
 */

export const restaurang = {
  namn: "Gaffla",
  undertitel: "Buffé, pizza och pasta i Umeå",
  gata: "Sågargränd 4",
  postort: "903 47 Umeå",
  telefon: "070-174 06 42",
  telefonLank: "+46701740642",
  url: "https://gaffla-umea.vercel.app",
  karta: {
    // Utsnitt över centrala Umeå. Adressen är fiktiv, kartan är bara exempel.
    embed:
      "https://www.openstreetmap.org/export/embed.html?bbox=20.2440%2C63.8200%2C20.2840%2C63.8320&layer=mapnik",
  },
};

/** 0 = måndag ... 6 = söndag. Tider i minuter efter midnatt. */
export type Dag = { namn: string; kort: string; oppnar: number; stanger: number };

const t = (h: number, m = 0) => h * 60 + m;

export const oppettider: Dag[] = [
  { namn: "Måndag", kort: "Mån", oppnar: t(10, 30), stanger: t(21) },
  { namn: "Tisdag", kort: "Tis", oppnar: t(10, 30), stanger: t(21) },
  { namn: "Onsdag", kort: "Ons", oppnar: t(10, 30), stanger: t(21) },
  { namn: "Torsdag", kort: "Tor", oppnar: t(10, 30), stanger: t(21) },
  { namn: "Fredag", kort: "Fre", oppnar: t(10, 30), stanger: t(22) },
  { namn: "Lördag", kort: "Lör", oppnar: t(12), stanger: t(22) },
  { namn: "Söndag", kort: "Sön", oppnar: t(12), stanger: t(20) },
];

export const buffe = {
  start: t(10, 30),
  slut: t(14),
  tider: "Vardagar 10:30–14:00",
  priser: [
    { namn: "Lunchbuffé", pris: 129 },
    { namn: "Student och pensionär", pris: 109 },
    { namn: "Barn under 12 år", pris: 69 },
    { namn: "Matlåda att ta med", pris: 99 },
  ],
  ingar: "Salladsbord, nybakat bröd, dryck och kaffe med kaka ingår.",
};

export type Buffedag = { dag: string; ratter: { namn: string; veg?: boolean }[] };

export const buffeVecka: Buffedag[] = [
  {
    dag: "Måndag",
    ratter: [
      { namn: "Köttbullar med gräddsås, potatismos och lingon" },
      { namn: "Kyckling tikka masala med basmatiris" },
      { namn: "Pasta med pesto och rostade grönsaker", veg: true },
    ],
  },
  {
    dag: "Tisdag",
    ratter: [
      { namn: "Ugnsbakad lax med dillsås och kokt potatis" },
      { namn: "Pannbiff med stekt lök och skysås" },
      { namn: "Röd curry med sötpotatis och kokos", veg: true },
    ],
  },
  {
    dag: "Onsdag",
    ratter: [
      { namn: "Lasagne al forno" },
      { namn: "Kycklinggryta med ingefära och jasminris" },
      { namn: "Falafel med tahinisås och bulgur", veg: true },
    ],
  },
  {
    dag: "Torsdag",
    ratter: [
      { namn: "Ärtsoppa och pannkakor med sylt och grädde" },
      { namn: "Fläskfilé med pepparsås och klyftpotatis" },
      { namn: "Grönsakswok med nudlar och sesam", veg: true },
    ],
  },
  {
    dag: "Fredag",
    ratter: [
      { namn: "Pizzabuffé: fem sorter direkt från stenugnen" },
      { namn: "Biff Stroganoff med ris" },
      { namn: "Halloumi med couscous och tzatziki", veg: true },
    ],
  },
];

export type Ratt = { namn: string; besk: string; pris: number; veg?: boolean };
export type Menysektion = { id: string; rubrik: string; ingress?: string; ratter: Ratt[] };

export const meny: Menysektion[] = [
  {
    id: "pizza",
    rubrik: "Pizza",
    ingress:
      "Stenugnsbakad på deg som jäst i två dygn. Alla med tomatsås och mozzarella om inget annat står. Familjepizza +100 kr, glutenfri botten +20 kr.",
    ratter: [
      { namn: "Margherita", besk: "Tomatsås, mozzarella, basilika, olivolja", pris: 125, veg: true },
      { namn: "Vesuvio", besk: "Skinka", pris: 129 },
      { namn: "Capricciosa", besk: "Skinka, champinjoner", pris: 135 },
      { namn: "Hawaii", besk: "Skinka, ananas", pris: 135 },
      { namn: "Quattro stagioni", besk: "Skinka, champinjoner, räkor, kronärtskocka", pris: 139 },
      { namn: "Calzone", besk: "Inbakad med skinka", pris: 139 },
      { namn: "Diavola", besk: "Salami picante, chili, honung", pris: 145 },
      {
        namn: "Bianca",
        besk: "Crème fraiche, tunn potatis, rödlök, rosmarin, parmesan",
        pris: 145,
        veg: true,
      },
      { namn: "Kebabpizza", besk: "Kebabkött, lök, peperoncini, kebabsås", pris: 149 },
      { namn: "Burrata", besk: "Körsbärstomater, burrata, basilika, olivolja", pris: 155, veg: true },
      { namn: "Gaffla", besk: "Oxfilé, rödlök, jalapeño, ruccola, bearnaise", pris: 159 },
    ],
  },
  {
    id: "pasta",
    rubrik: "Pasta",
    ingress: "Färsk pasta från vår egen maskin. Byt till glutenfri pasta utan kostnad.",
    ratter: [
      { namn: "Penne arrabbiata", besk: "Tomat, vitlök, chili, persilja", pris: 139, veg: true },
      { namn: "Carbonara", besk: "Guanciale, äggula, pecorino, svartpeppar", pris: 149 },
      { namn: "Gnocchi gorgonzola", besk: "Gorgonzolagrädde, valnötter, spenat", pris: 149, veg: true },
      { namn: "Tagliatelle pollo", besk: "Kyckling, champinjoner, grädde, parmesan", pris: 155 },
      { namn: "Lasagne", besk: "Långkokt köttfärssås, béchamel, sallad", pris: 155 },
      { namn: "Frutti di mare", besk: "Räkor, musslor, bläckfisk, tomat, vitt vin", pris: 169 },
    ],
  },
  {
    id: "grill",
    rubrik: "Från grillen",
    ingress: "Serveras med pommes frites, klyftpotatis eller ris och säsongens sallad.",
    ratter: [
      { namn: "Hamburgare 180 g", besk: "Cheddar, picklad lök, gaffladressing", pris: 169 },
      { namn: "Schnitzel", besk: "Kalv, kapris, citron, rödvinssås", pris: 199 },
      { namn: "Grillad kycklingfilé", besk: "Örtmarinerad, tzatziki", pris: 199 },
      { namn: "Halstrad lax", besk: "Citronsmör, sparris", pris: 229 },
      { namn: "Ryggbiff 250 g", besk: "Bearnaise, grillad tomat", pris: 279 },
    ],
  },
  {
    id: "sallader",
    rubrik: "Sallader",
    ratter: [
      { namn: "Grekisk sallad", besk: "Fetaost, oliver, gurka, rödlök, tomat", pris: 129, veg: true },
      { namn: "Kycklingsallad", besk: "Grillad kyckling, avokado, majs, honungsdressing", pris: 135 },
      { namn: "Caesarsallad", besk: "Kyckling, bacon, krutonger, parmesan", pris: 139 },
    ],
  },
  {
    id: "barn",
    rubrik: "Barn",
    ingress: "För barn upp till 12 år. Saft ingår.",
    ratter: [
      { namn: "Pasta med köttfärssås", besk: "Riven ost", pris: 79 },
      { namn: "Köttbullar", besk: "Potatismos, lingon", pris: 79 },
      { namn: "Barnpizza", besk: "Välj två valfria fyllningar", pris: 89 },
    ],
  },
  {
    id: "dessert",
    rubrik: "Dessert",
    ratter: [
      { namn: "Glass", besk: "Två kulor, chokladsås", pris: 55 },
      { namn: "Pannacotta", besk: "Hallon, rostad mandel", pris: 69 },
      { namn: "Tiramisu", besk: "Husets, med espresso och mascarpone", pris: 79 },
    ],
  },
  {
    id: "dryck",
    rubrik: "Dryck",
    ratter: [
      { namn: "Kaffe eller te", besk: "Påtår ingår", pris: 25 },
      { namn: "Läsk 33 cl", besk: "Cola, Fanta, Sprite, Loka", pris: 29 },
      { namn: "Lättöl", besk: "33 cl", pris: 35 },
      { namn: "Öl på fat", besk: "40 cl", pris: 79 },
      { namn: "Husets vin", besk: "Rött, vitt eller rosé, glas", pris: 89 },
    ],
  },
];

/** Unsplash-foton (Unsplash-licensen, fri kommersiell användning). */
export const foton = {
  hero: "1595854341625-f33ee10dbf94", // Margherita på mjölat, mörkt bakbord
  buffe: "1555244162-803834f70033", // Buffébord med serveringskärl
  pizza: "1579751626657-72bc17010498", // Pizza framför vedugn
  pasta: "1621996346565-e3dbc646d9a9", // Penne i tomatsås
  carbonara: "1612874742237-6526221588e3", // Carbonara
  lokal: "1552566626-52f8b828add9", // Matsal i varmt ljus
};
