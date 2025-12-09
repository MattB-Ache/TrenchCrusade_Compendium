const IronSultanateFaction = {
  id: "iron_sultanate",
  name: "Iron Sultanate",
  warbandPoints: 700,
  description: `When the Infidels opened the thricecursed Gate to Jahannam, Gog and Magog were unleashed upon the Believers. 
The Creator intervened, manifesting the great Iron Wall of Dhu al-Qarnayn in the lands ruled by the Sultan of Rûm. 
The Iron Sultanate now stands as the greatest defensive power in the world, led by elite Janissaries, defended by Azeb sharpshooters, 
and supported by the knowledge of the House of Wisdom and the secret arts of the Jabirean Alchemists.`,

  factionRules: [
    "Faithful: Iron Sultanate Warbands are Faithful.",
    "No special rules apply to a standard Iron Sultanate Warband."
  ],

  equipment: [
    // Ranged Weapons
    { name: "Alaybozan", cost: 9, note: "Sultanate Sappers only, Shield Combo" },
    { name: "Flame Cannon", cost: 60, limit: 1, note: "Brazen Bull only" },
    { name: "Flamethrower", cost: 30, limit: 3 },
    { name: "Jezzail", cost: 7 },
    { name: "Machine Gun", cost: 50, limit: 1 },
    { name: "M.U.R.A.D. Bombard", cost: 50, limit: 1, note: "Brazen Bull only" },
    { name: "Musket", cost: 5, note: "Bayonet Lug" },
    { name: "Pistol", cost: 6 },
    { name: "Shotgun", cost: 10, note: "Bayonet Lug, Shield Combo" },
    { name: "Siege Jezzail", cost: 30 },
    { name: "Sniper Rifle", cost: 35, limit: 2, note: "ELITE & Janissaries only" },

    // Melee Weapons
    { name: "Assassin’s Dagger", cost: 15, note: "Assassin only" },
    { name: "Bayonet", cost: 2, note: "Shield Combo" },
    { name: "Great Hammer/Maul", cost: 10 },
    { name: "Great Sword/Axe", cost: 12 },
    { name: "Halberd-Gun", cost: 20, note: "ELITE only" },
    { name: "Polearm", cost: 7, note: "Shield Combo" },
    { name: "Sword/Axe", cost: 4 },
    { name: "Titan Zulfiqar", cost: 30, note: "Brazen Bull only" },
    { name: "Trench Club", cost: 3 },
    { name: "Trench Knife", cost: 1 },

    // Grenades
    { name: "Frag Grenades", cost: 7 },
    { name: "Incendiary Grenades", cost: 15, note: "Alchemist only" },

    // Shields
    { name: "Trench Shield", cost: 10, note: "Shield Combo" },

    // Armour
    { name: "Alchemist Armour", cost: 50, limit: 1, note: "ELITE only" },
    { name: "Reinforced Armour", cost: 40, note: "ELITE & Janissaries only" },
    { name: "Standard Armour", cost: 15 },

    // Equipment
    { name: "Alchemical Ammunition", cost: 3, note: "Models with Jezzail, Siege Jezzail, Alaybozan or Halberd-Gun only" },
    { name: "Binoculars", cost: 10, note: "ELITE only" },
    { name: "Cloak of Alamut", cost: 25, limit: 1, note: "ELITE only" },
    { name: "Combat Helmet", cost: 5 },
    { name: "Gas Mask", cost: 5 },
    { name: "Holy Relic", cost: 2, note: "ELITE only, ☼" },
    { name: "Marid Shovel", cost: 15, note: "Brazen Bull only" },
    { name: "Medi-kit", cost: 5 },
    { name: "Mountaineer Kit", cost: 3, limit: 2 },
    { name: "Musical Instrument", cost: 15, limit: 1 },
    { name: "Shovel", cost: 5 },
    { name: "Takwin Anqā Bird", cost: 2, limit: 1, note: "ELITE only, ☼" },
    { name: "Troop Flag", cost: 1, limit: 1, note: "☼" },
    { name: "Wind Amulet", cost: 10, limit: 2 }
  ]
};

export default IronSultanateFaction;
