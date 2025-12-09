const TrenchPilgrimsFaction = {
  id: "trench_pilgrims",
  name: "Trench Pilgrims",
  warbandPoints: 700,
  description: `As the war rages against the minions of Hell, strange visions torment the Faithful across the globe. 
Men and women touched by Heaven receive glimpses of divine mysteries, and revelations are bestowed upon them 
by the messengers of God. Pilgrims form processions led by War Prophets, guided by divine visions, 
armed with whatever they can find, and ready to face the Heretics in No Man's Land.`,
  factionRules: [
    "Faithful: Trench Pilgrims Warbands are Faithful.",
    "Pilgrim Processions: Trench Pilgrim Warbands are formed around War Prophets or Prophetesses, guided by Castigators who maintain discipline.",
    "Martyrdom: Fallen Trench Pilgrims may be resurrected as Martyr Penitents after a game, following the Resurrection rules."
  ],
  equipment: [
    // Ranged Weapons
    { name: "Automatic Pistol", cost: 20, limit: 2 },
    { name: "Blunderbuss", cost: 5, note: "Shield Combo" },
    { name: "Bolt-Action Rifle", cost: 10, note: "Bayonet Lug" },
    { name: "Flamethrower", cost: 30, limit: 2 },
    { name: "Machine Gun", cost: 2, note: "☼" },
    { name: "Musket", cost: 5, note: "Bayonet Lug" },
    { name: "Pistol", cost: 6 },
    { name: "Punt Gun", cost: 20, limit: 2, note: "2-Handed, HEAVY, +1 DICE, +1 INJURY DICE, SHOTGUN, SHRAPNEL" },
    { name: "Semi-Automatic Rifle", cost: 15, note: "Bayonet Lug" },
    { name: "Shotgun", cost: 10, note: "Bayonet Lug, Shield Combo" },
    { name: "Sniper Rifle", cost: 2, note: "☼" },
    { name: "Submachine Gun", cost: 2, note: "Bayonet Lug, Shield Combo, ☼" },

    // Melee Weapons
    { name: "Anti-Tank Hammer", cost: 35, note: "ELITE only, Limit: 3" },
    { name: "Bayonet", cost: 2, note: "Shield Combo" },
    { name: "Flail/Scourge", cost: 5 },
    { name: "Great Hammer/Maul", cost: 10 },
    { name: "Great Sword/Axe", cost: 12 },
    { name: "Misericordia", cost: 15, limit: 1 },
    { name: "Polearm", cost: 7, note: "Shield Combo" },
    { name: "Sword/Axe", cost: 4 },
    { name: "Trench Club", cost: 3 },
    { name: "Trench Knife", cost: 1 },

    // Grenades
    { name: "Incendiary Grenades", cost: 15 },
    { name: "Molotov Cocktail", cost: 5 },
    { name: "Warcross", cost: 5, note: "Grenade, 8\", ASSAULT, IGNORE LONG RANGE" },

    // Shields
    { name: "Holy Icon Shield", cost: 2, note: "ELITE only, Shield Combo, -1 INJURY MODIFIER, IMPERVIOUS" },
    { name: "Trench Shield", cost: 10, note: "Shield Combo" },

    // Armour
    { name: "Reinforced Armour", cost: 40, note: "ELITE only" },
    { name: "Standard Armour", cost: 15 },

    // Equipment
    { name: "Blessed Icon", cost: 15 },
    { name: "Field Shrine", cost: 2, note: "☼" },
    { name: "Gas Mask", cost: 5 },
    { name: "Holy Relic", cost: 2, note: "ELITE only, ☼" },
    { name: "Incendiary Ammunition", cost: 15, limit: 1 },
    { name: "Iron Capirote", cost: 7, note: "Headgear, NEGATE FEAR, NEGATE SHRAPNEL" },
    { name: "Martyrdom Pills", cost: 20, limit: 3 },
    { name: "Medi-kit", cost: 5 },
    { name: "Mountaineer Kit", cost: 3, limit: 1 },
    { name: "Musical Instrument", cost: 15, limit: 1 },
    { name: "Troop Flag", cost: 1, limit: 1, note: "☼" }
  ]
};

export default TrenchPilgrimsFaction;
