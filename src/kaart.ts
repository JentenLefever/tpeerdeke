// Menukaart Eetcafé Den Hertog
// BELANGRIJKE OPMERKING VOOR FEMKE:
// Dit is een PLACEHOLDER menu met voorbeeldgerechten en prijzen.
// De echte menukaart moet nog aangeleverd worden. 
// Neem contact op met Online Design (Jenten) om de definitieve kaart in te vullen.

export interface Gerecht {
  n: string;    // naam
  p: string;    // prijs (zonder €)
  o?: string;   // omschrijving (optioneel)
}

export interface Groep {
  titel: string;  // groepnaam
  items: Gerecht[];
}

export interface Rubriek {
  id: string;     // voor tabs
  tab: string;    // tab-label
  titel: string;  // volledige titel
  groepen: Groep[];
}

export const KAART: Rubriek[] = [
  {
    id: 'lunch',
    tab: 'Lunch',
    titel: 'Lunch',
    groepen: [
      {
        titel: "Broodjes & Tosti's",
        items: [
          { n: 'Croque Monsieur', p: '8.50', o: 'Belegd brood met ham en kaas, gegratineerd' },
          { n: 'Croque Madame', p: '9.50', o: 'Croque monsieur met gebakken ei' },
          { n: 'Club Sandwich', p: '11.50', o: 'Kip, bacon, sla, tomaat, ei, mayonaise' },
          { n: 'Broodje Americain', p: '7.50', o: 'Met uitjes en augurk' },
          { n: 'Broodje Kaas', p: '6.50' },
        ],
      },
      {
        titel: 'Salades',
        items: [
          { n: 'Salade Geitenkaas', p: '14.50', o: 'Warme geitenkaas, honing, noten, balsamico' },
          { n: 'Caesar Salade', p: '13.50', o: 'Kip, parmezaan, croutons, caesar dressing' },
          { n: 'Salade met Garnalen', p: '15.50', o: 'Grijze garnalen, cocktailsaus, ei' },
        ],
      },
    ],
  },
  {
    id: 'warm',
    tab: 'Warme Gerechten',
    titel: 'Warme Gerechten',
    groepen: [
      {
        titel: 'Vlaamse Klassiekers',
        items: [
          { n: 'Stoofvlees', p: '18.50', o: 'Met frietjes en seizoenssalade' },
          { n: 'Vol-au-Vent', p: '17.50', o: 'Huisgemaakte vol-au-vent met frietjes' },
          { n: 'Konijn met Pruimen', p: '19.50', o: 'Gestoofd konijn, frietjes en appelmoes' },
          { n: 'Mosselen (seizoen)', p: 'MP', o: 'Bereiding naar keuze, met frietjes' },
        ],
      },
      {
        titel: 'Steaks & Grillades',
        items: [
          { n: 'Ribeye Steak', p: '24.50', o: 'Ca. 250g, met pepersaus of bearnaise' },
          { n: 'Entrecote', p: '22.50', o: 'Ca. 200g, met kruidenboter' },
          { n: 'Spareribs', p: '19.50', o: 'Halve rack met barbecuesaus en frietjes' },
          { n: 'Kippenbrochette', p: '16.50', o: 'Met currysaus en rijst of frietjes' },
        ],
      },
      {
        titel: 'Burgers',
        items: [
          { n: 'Hertogburger', p: '15.50', o: 'Rundsburger, cheddar, bacon, ui, sla, tomaat, frietjes' },
          { n: 'Kipburger', p: '14.50', o: 'Gegrilde kip, sla, tomaat, mayonaise, frietjes' },
          { n: 'Veggie Burger', p: '14.50', o: 'Groenteburger met halloumi, frietjes' },
        ],
      },
    ],
  },
  {
    id: 'hapjes',
    tab: 'Hapjes',
    titel: 'Hapjes & Voorgerechten',
    groepen: [
      {
        titel: 'Om te Delen',
        items: [
          { n: 'Hapjesplank', p: '14.50', o: 'Kroketjes, bitterballen, uienringen, loempia, dips' },
          { n: 'Charcuterieplank', p: '16.50', o: 'Vleeswaren, kaas, brood, mosterd' },
          { n: 'Kaasplank', p: '15.50', o: 'Selectie Vlaamse kazen, vijgen, noten, brood' },
          { n: 'Bruchetta', p: '9.50', o: 'Geroosterd brood, tomaat, basilicum, olijfolie' },
        ],
      },
      {
        titel: 'Kleine Hapjes',
        items: [
          { n: 'Kroketten (6st.)', p: '8.50', o: 'Huisgemaakte kroketten' },
          { n: 'Garnaalkroketten (4st.)', p: '12.50', o: 'Grijze garnalen' },
          { n: 'Lookbrood', p: '6.50' },
          { n: 'Uienringen', p: '7.50', o: 'Met mayonaise' },
        ],
      },
    ],
  },
  {
    id: 'desserts',
    tab: 'Desserts',
    titel: 'Desserts & Tea-room',
    groepen: [
      {
        titel: 'Desserts',
        items: [
          { n: 'Dame Blanche', p: '7.50', o: 'Vanille-ijs, warme chocoladesaus, slagroom' },
          { n: 'Tiramisu', p: '7.50', o: 'Huisgemaakt' },
          { n: 'Crème Brûlée', p: '8.50' },
          { n: 'IJs (3 bollen)', p: '6.50', o: 'Vraag naar de smaken' },
        ],
      },
      {
        titel: 'Koffie & Gebak',
        items: [
          { n: 'Koffie/Thee', p: '2.80' },
          { n: 'Cappuccino', p: '3.50' },
          { n: 'Latte Macchiato', p: '4.00' },
          { n: 'Warme Chocolademelk', p: '3.80' },
          { n: 'Gebak van de Dag', p: '4.50', o: 'Met koffie of thee: €6.50' },
          { n: 'Wafel', p: '5.50', o: 'Met slagroom en poedersuiker' },
        ],
      },
      {
        titel: 'Kinderkaart',
        items: [
          { n: 'Kipnuggets met Frietjes', p: '9.50' },
          { n: 'Mini-Burger met Frietjes', p: '9.50' },
          { n: 'Spaghetti Bolognaise', p: '9.50' },
          { n: 'Pannenkoek', p: '5.50', o: 'Met suiker of stroop' },
        ],
      },
    ],
  },
  {
    id: 'dranken',
    tab: 'Dranken',
    titel: 'Dranken',
    groepen: [
      {
        titel: 'Bieren',
        items: [
          { n: 'Pils (25cl)', p: '2.80' },
          { n: 'Trappist (33cl)', p: '4.50' },
          { n: 'Westmalle Dubbel/Tripel', p: '4.80' },
          { n: 'St. Bernardus 12', p: '5.20' },
          { n: 'Speciaalbier', p: 'V.A. 3.50' },
        ],
      },
      {
        titel: 'Frisdranken',
        items: [
          { n: 'Coca-Cola / Fanta / Sprite', p: '2.80' },
          { n: 'Plat / Bruisend Water', p: '2.50' },
          { n: 'Fruitsap', p: '3.20' },
          { n: 'Ice Tea', p: '3.00' },
        ],
      },
      {
        titel: 'Wijnen (per glas)',
        items: [
          { n: 'Huiswijn Wit', p: '4.50' },
          { n: 'Huiswijn Rood', p: '4.50' },
          { n: 'Cava / Prosecco', p: '5.50' },
          { n: 'Fles Huiswijn', p: '18.50' },
        ],
      },
      {
        titel: 'Cocktails',
        items: [
          { n: 'Mojito', p: '9.50', o: 'Rum, munt, limoen, bruiswater' },
          { n: 'Gin-Tonic', p: '9.00', o: 'Diverse gins beschikbaar' },
          { n: 'Aperol Spritz', p: '8.50', o: 'Aperol, prosecco, bruiswater' },
          { n: 'Moscow Mule', p: '9.50', o: 'Vodka, gemberbier, limoen' },
        ],
      },
    ],
  },
];
