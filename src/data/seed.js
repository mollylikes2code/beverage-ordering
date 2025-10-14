// src/data/seed.js
// Seed catalog for Bamboo Booze Ordering (Spirits / Wines / Sakes)
// ID scheme:
//   Spirits: sp-<subcatCode>-<slug>-<size>
//   Wines:   wi-<subcatCode>-<slug>-<size>
//   Sakes:   sk-<subcatCode>-<slug>
// Subcategory codes: vm=Vermouth, lq=Liqueur, cg=Cognac, gn=Gin, mz=Mezcal, ru=Rum, te=Tequila, vd=Vodka, wh=Whiskey
//                   rd=Red, wt=White, ro=Rosé, sp=Sparkling
// Size codes: 18=1.8 L, 750=750 ml, hot=Hot

export const SEED_ITEMS = [
  // =============== SPIRITS ===============
  // Vermouth
  { id: 'sp-vm-dolin-dry-vermouth-750ml', category: 'Spirits', subcategory: 'Vermouth', name: 'Dolin Dry Vermouth', size: '750 ml', par: 3 },
  { id: 'sp-vm-cocchi-di-torino-sweet-vermouth-750ml', category: 'Spirits', subcategory: 'Vermouth', name: 'Cocchi Di Torino Sweet Vermouth', size: '750 ml', par: 2 },
  { id: 'sp-vm-cocchi-americano-750ml', category: 'Spirits', subcategory: 'Vermouth', name: 'Cocchi Americano', size: '750 ml', par: 3 },

  // Liqueur
  { id: 'sp-lq-aperol-750ml', category: 'Spirits', subcategory: 'Liqueur', name: 'Aperol', size: '750 ml', par: 1 },
  { id: 'sp-lq-campari-750ml', category: 'Spirits', subcategory: 'Liqueur', name: 'Campari', size: '750 ml', par: 1 },
  { id: 'sp-lq-cointreau-750ml', category: 'Spirits', subcategory: 'Liqueur', name: 'Cointreau', size: '750 ml', par: 3 },
  { id: 'sp-lq-grand-marnier-750ml', category: 'Spirits', subcategory: 'Liqueur', name: 'Grand Marnier', size: '750 ml', par: 1 },
  { id: 'sp-lq-macchu-pisco-750ml', category: 'Spirits', subcategory: 'Liqueur', name: 'Macchu Pisco', size: '750 ml', par: 3 },
  { id: 'sp-lq-st-elder-750ml', category: 'Spirits', subcategory: 'Liqueur', name: 'St. Elder', size: '750 ml', par: 1 },
  { id: 'sp-lq-giffard-peche-de-vigne-750ml', category: 'Spirits', subcategory: 'Liqueur', name: 'Giffard Peche de Vigne', size: '750 ml', par: 1 },
  { id: 'sp-lq-giffard-lichi-li-750ml', category: 'Spirits', subcategory: 'Liqueur', name: 'Giffard Lichi-Li', size: '750 ml', par: 2 },

  // Cognac
  { id: 'sp-cg-hennessy-vs-750ml', category: 'Spirits', subcategory: 'Cognac', name: 'Hennessy VS', size: '750 ml', par: 1 },

  // Gin
  { id: 'sp-gn-sun-ranch-750ml', category: 'Spirits', subcategory: 'Gin', name: 'Sun Ranch', size: '750 ml', par: 3 },
  { id: 'sp-gn-gray-whale-750ml', category: 'Spirits', subcategory: 'Gin', name: 'Gray Whale', size: '750 ml', par: 1 },
  { id: 'sp-gn-hendricks-750ml', category: 'Spirits', subcategory: 'Gin', name: "Hendrick's", size: '750 ml', par: 1 },
  { id: 'sp-gn-tanqueray-750ml', category: 'Spirits', subcategory: 'Gin', name: 'Tanqueray', size: '750 ml', par: 1 },
  { id: 'sp-gn-roku-gin-750ml', category: 'Spirits', subcategory: 'Gin', name: 'Roku Gin', size: '750 ml', par: 1 },
  { id: 'sp-gn-wildroots-cucumber-grapefruit-750ml', category: 'Spirits', subcategory: 'Gin', name: 'Wildroots Cucumber/Grapefruit', size: '750 ml', par: 3 },

  // Mezcal
  { id: 'sp-mz-banhez-750ml', category: 'Spirits', subcategory: 'Mezcal', name: 'Banhez', size: '750 ml', par: 3 },
  { id: 'sp-mz-del-maguey-vida-750ml', category: 'Spirits', subcategory: 'Mezcal', name: 'Del Maguey Vida', size: '750 ml', par: 2 },

  // Rum
  { id: 'sp-ru-bacardi-superior-750ml', category: 'Spirits', subcategory: 'Rum', name: 'Bacardi Superior', size: '750 ml', par: 1 },
  { id: 'sp-ru-plantation-3-star-750ml', category: 'Spirits', subcategory: 'Rum', name: 'Plantation 3 Star', size: '750 ml', par: 4 },

  // Tequila
  { id: 'sp-te-peublo-viejo-blanco-750ml', category: 'Spirits', subcategory: 'Tequila', name: 'Peublo Viejo Blanco', size: '750 ml', par: 4 },
  { id: 'sp-te-peublo-viejo-reposado-750ml', category: 'Spirits', subcategory: 'Tequila', name: 'Peublo Viejo Reposado', size: '750 ml', par: 2 },
  { id: 'sp-te-siete-leguas-blanco-750ml', category: 'Spirits', subcategory: 'Tequila', name: 'Siete Leguas Blanco', size: '750 ml', par: 1 },
  { id: 'sp-te-siete-leguas-reposado-750ml', category: 'Spirits', subcategory: 'Tequila', name: 'Siete Leguas Reposado', size: '750 ml', par: 1 },
  { id: 'sp-te-don-julio-blanco-750ml', category: 'Spirits', subcategory: 'Tequila', name: 'Don Julio Blanco', size: '750 ml', par: 1 },
  { id: 'sp-te-don-julio-reposado-750ml', category: 'Spirits', subcategory: 'Tequila', name: 'Don Julio Reposado', size: '750 ml', par: 1 },
  { id: 'sp-te-don-julio-anejo-750ml', category: 'Spirits', subcategory: 'Tequila', name: 'Don Julio Anejo', size: '750 ml', par: 1 },

  // Vodka
  { id: 'sp-vd-grey-goose-750ml', category: 'Spirits', subcategory: 'Vodka', name: 'Grey Goose', size: '750 ml', par: 1 },
  { id: 'sp-vd-kettle-one-750ml', category: 'Spirits', subcategory: 'Vodka', name: 'Kettle One', size: '750 ml', par: 1 },
  { id: 'sp-vd-monopolowa-750ml', category: 'Spirits', subcategory: 'Vodka', name: 'Monopolowa', size: '750 ml', par: 4 },
  { id: 'sp-vd-titos-750ml', category: 'Spirits', subcategory: 'Vodka', name: "Tito's", size: '750 ml', par: 2 },
  { id: 'sp-vd-haku-vodka-750ml', category: 'Spirits', subcategory: 'Vodka', name: 'Haku Vodka', size: '750 ml', par: 1 },

  // Whiskey
  { id: 'sp-wh-four-roses-750ml', category: 'Spirits', subcategory: 'Whiskey', name: 'Four Roses', size: '750 ml', par: 4 },
  { id: 'sp-wh-george-dickel-rye-750ml', category: 'Spirits', subcategory: 'Whiskey', name: 'George Dickel Rye', size: '750 ml', par: 2 },
  { id: 'sp-wh-rittenhouse-rye-750ml', category: 'Spirits', subcategory: 'Whiskey', name: 'Rittenhouse Rye', size: '750 ml', par: 2 },
  { id: 'sp-wh-knob-creek-bourbon-750ml', category: 'Spirits', subcategory: 'Whiskey', name: 'Knob Creek Bourbon', size: '750 ml', par: 1 },
  { id: 'sp-wh-knob-creek-rye-750ml', category: 'Spirits', subcategory: 'Whiskey', name: 'Knob Creek Rye', size: '750 ml', par: 1 },
  { id: 'sp-wh-whistlepig-750ml', category: 'Spirits', subcategory: 'Whiskey', name: 'Whistlepig', size: '750 ml', par: 1 },
  { id: 'sp-wh-jameson-750ml', category: 'Spirits', subcategory: 'Whiskey', name: 'Jameson', size: '750 ml', par: 1 },
  { id: 'sp-wh-johnnie-walker-black-750ml', category: 'Spirits', subcategory: 'Whiskey', name: 'Johnnie Walker Black', size: '750 ml', par: 1 },
  { id: 'sp-wh-famous-grouse-750ml', category: 'Spirits', subcategory: 'Whiskey', name: 'Famous Grouse', size: '750 ml', par: 3 },
  { id: 'sp-wh-macallan-12yr-750ml', category: 'Spirits', subcategory: 'Whiskey', name: 'Macallan 12yr', size: '750 ml', par: 1 },
  { id: 'sp-wh-fukano-750ml', category: 'Spirits', subcategory: 'Whiskey', name: 'Fukano', size: '750 ml', par: 1 },
  { id: 'sp-wh-suntory-toki-whisky-750ml', category: 'Spirits', subcategory: 'Whiskey', name: 'Suntory Toki Whisky', size: '750 ml', par: 4 },
  { id: 'sp-wh-hatozaki-finest-whisky-750ml', category: 'Spirits', subcategory: 'Whiskey', name: 'Hatozaki Finest Whisky', size: '750 ml', par: 1 },
  { id: 'sp-wh-hibiki-harmony-whisky-750ml', category: 'Spirits', subcategory: 'Whiskey', name: 'Hibiki Harmony Whisky', size: '750 ml', par: 1 },
  { id: 'sp-wh-nikka-coffee-grain-whisky-750ml', category: 'Spirits', subcategory: 'Whiskey', name: 'Nikka Coffee Grain Whisky', size: '750 ml', par: 1 },
  { id: 'sp-wh-yamazaki-12yr-whisky-750ml', category: 'Spirits', subcategory: 'Whiskey', name: 'Yamazaki 12yr Whisky', size: '750 ml', par: 1 },

  // =============== SAKES ===============
  // 1.8 L
  { id: 'sk-18-bride-of-the-fox-18l', category: 'Sakes', subcategory: '1.8 L', name: 'Bride of the Fox', size: '1.8 L', par: 2 },
  { id: 'sk-18-cabin-in-the-snow-18l', category: 'Sakes', subcategory: '1.8 L', name: 'Cabin in the Snow', size: '1.8 L', par: 2 },
  { id: 'sk-18-dry-mountain-18l', category: 'Sakes', subcategory: '1.8 L', name: 'Dry Mountain', size: '1.8 L', par: 2 },
  { id: 'sk-18-old-school-extra-dry-18l', category: 'Sakes', subcategory: '1.8 L', name: 'Old School Extra Dry', size: '1.8 L', par: 1 },

  // 750 ml
  { id: 'sk-750-bride-of-the-fox-750ml', category: 'Sakes', subcategory: '750 ml', name: 'Bride of the Fox', size: '750 ml', par: 4 },
  { id: 'sk-750-cabin-in-the-snow-750ml', category: 'Sakes', subcategory: '750 ml', name: 'Cabin in the Snow', size: '750 ml', par: 4 },
  { id: 'sk-750-dry-mountain-750ml', category: 'Sakes', subcategory: '750 ml', name: 'Dry Mountain', size: '750 ml', par: 6 },
  { id: 'sk-750-old-school-extra-dry-750ml', category: 'Sakes', subcategory: '750 ml', name: 'Old School Extra Dry', size: '750 ml', par: 4 },
  { id: 'sk-750-little-lilly-750ml', category: 'Sakes', subcategory: '750 ml', name: 'Little Lilly', size: '750 ml', par: 6 },
  { id: 'sk-750-hannya-750ml', category: 'Sakes', subcategory: '750 ml', name: 'Hannya', size: '750 ml', par: 4 },
  { id: 'sk-750-the-55-750ml', category: 'Sakes', subcategory: '750 ml', name: 'The 55', size: '750 ml', par: 5 },
  { id: 'sk-750-shogun-750ml', category: 'Sakes', subcategory: '750 ml', name: 'Shogun', size: '750 ml', par: 5 },

  // Hot
  { id: 'sk-hot-hot-sake', category: 'Sakes', subcategory: 'Hot', name: 'Hot Sake', size: 'Hot', par: 1.5 },

  // =============== WINES ===============
  // Sparkling
  { id: 'wi-sp-codorniu-ars-collecta-cava-brut-750ml', category: 'Wines', subcategory: 'Sparkling', name: "Codorniu 'Ars Collecta' Cava Brut", size: '750 ml', par: 6 },

  // White
  { id: 'wi-wt-roco-gravel-road-chardonnay-750ml', category: 'Wines', subcategory: 'White', name: 'Roco Gravel Road Chardonnay', size: '750 ml', par: 5 },
  { id: 'wi-wt-amity-vineyards-pinot-blanc-750ml', category: 'Wines', subcategory: 'White', name: 'Amity Vineyards Pinot Blanc', size: '750 ml', par: 6 },
  { id: 'wi-wt-king-estate-pinot-gris-750ml', category: 'Wines', subcategory: 'White', name: 'King Estate Pinot Gris', size: '750 ml', par: 5 },
  { id: 'wi-wt-eola-hills-pinot-gris-750ml', category: 'Wines', subcategory: 'White', name: 'Eola Hills Pinot Gris', size: '750 ml', par: 6 },

  // Red
  { id: 'wi-rd-eola-hills-pinot-noir-750ml', category: 'Wines', subcategory: 'Red', name: 'Eola Hills Pinot Noir', size: '750 ml', par: 6 },
  { id: 'wi-rd-resonance-pinot-noir-750ml', category: 'Wines', subcategory: 'Red', name: 'Resonance Pinot Noir', size: '750 ml', par: 6 },
  { id: 'wi-rd-owen-roe-abbots-table-red-blend-750ml', category: 'Wines', subcategory: 'Red', name: "Owen Roe Abbot's Table Red Blend", size: '750 ml', par: 6 },
  { id: 'wi-rd-bodega-norton-malbec-750ml', category: 'Wines', subcategory: 'Red', name: 'Bodega Norton Malbec', size: '750 ml', par: 5 },

  // Rosé
  { id: 'wi-ro-sokol-blosser-rose-pinot-noir-750ml', category: 'Wines', subcategory: 'Rosé', name: 'Sokol Blosser Rosé Pinot Noir', size: '750 ml', par: 4 },
];
