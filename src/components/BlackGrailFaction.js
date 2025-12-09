const BlackGrailFaction = {
  id: "black_grail",
  name: "Cult of the Black Grail",
  warbandPoints: 700,
  description:
    "Concocted by Beelzebub himself, the Black Grail is the most calamitous plague to ravage this world. Neither living nor dead, its victims become vessels of corruption. Those depraved enough to embrace this 'gift' form the nobles of the Order of the Fly, shepherding their plagued brethren to infect all life.",

  factionRules: [
    "Fallen: Cult of the Black Grail Warbands are Fallen.",
    "Infection Markers: Some Cult of the Black Grail Weapons place INFECTION MARKERS instead of BLOOD MARKERS.",
    "Morale: Opponents suffer -1 DICE to Morale Checks unless their Warband is Court of the Seven-Headed Serpent or Cult of the Black Grail.",
    "The Infection Spreads: If a model begins its Activation with at least 1 INFECTION MARKER, place 1 more before taking any Actions.",
  ],

  plagueKnightRanks: [
    {
      name: "Plague Almoner",
      cost: 10,
      effect:
        "When converting an Injury Roll into a Bloodbath Roll, reduce the BLOOD/INFECTION cost by 1.",
    },
    {
      name: "Knight Companion of the Fly",
      cost: 5,
      effect: "+1 DICE to either Ranged or Melee Characteristic.",
    },
    {
      name: "Knight of the Rotten Cross",
      cost: 5,
      limit: 1,
      effect:
        "May purchase 1 weapon from New Antioch or Heretic Legions Armoury. Weapon cannot be resold or reassigned.",
    },
  ],

  equipment: [
    // Ranged Weapons
    { name: "Blunderbuss", cost: 5, note: "Shield Combo" },
    { name: "Bolt-Action Rifle", cost: 10, note: "Bayonet Lug" },
    { name: "Corruption Belcher", cost: 30, limit: 2, note: "Unique" },
    { name: "Infested Rifle", cost: 15, note: "Bayonet Lug" },
    { name: "Machine Gun", cost: 50, limit: 1, note: "Amalgam only" },
    { name: "Musket", cost: 5, note: "Bayonet Lug" },
    { name: "Pistol", cost: 6 },
    {
      name: "Putrid Shotgun",
      cost: 20,
      limit: 2,
      note: "Bayonet Lug, Shield Combo, Unique",
    },
    { name: "Shotgun", cost: 10, note: "Bayonet Lug, Shield Combo" },
    {
      name: "Viscera Cannon",
      cost: 50,
      limit: 2,
      note: "ELITE only, Unique",
    },

    // Melee Weapons
    { name: "Bayonet", cost: 2, note: "Shield Combo" },
    {
      name: "Beelzebub’s Axe",
      cost: 30,
      limit: 1,
      note: "ELITE only, Unique",
    },
    { name: "Great Hammer/Maul", cost: 10 },
    { name: "Great Sword/Axe", cost: 12 },
    {
      name: "Plague Blade",
      cost: 7,
      limit: 3,
      note: "ELITE only, Unique",
    },
    { name: "Polearm", cost: 7, note: "Shield Combo" },
    { name: "Sword/Axe", cost: 4 },
    { name: "Trench Club", cost: 3 },
    { name: "Trench Knife", cost: 1 },

    // Grenades
    { name: "Gas Grenades", cost: 10 },
    { name: "Parasite Grenades", cost: 15, note: "Unique" },

    // Shields
    {
      name: "Black Grail Shield",
      cost: 20,
      note: "ELITE only, Shield Combo, Unique",
    },
    { name: "Trench Shield", cost: 10, note: "Shield Combo" },

    // Armour
    { name: "Reinforced Armour", cost: 40, note: "ELITE only" },
    { name: "Standard Armour", cost: 15 },

    // Equipment
    { name: "Combat Helmet", cost: 5, note: "Headgear" },
    {
      name: "Compound Eyes Helmet",
      cost: 10,
      limit: 3,
      note: "ELITE & Heralds only, Headgear, Unique",
    },
    {
      name: "Grail Devotee",
      cost: 15,
      limit: 2,
      note: "ELITE only, may also cost 2 ☼",
    },
    { name: "Field Shrine", cost: 0, note: "2 ☼" },
    { name: "Musical Instrument", cost: 15, limit: 1 },
    { name: "Troop Flag", cost: 0, note: "1 ☼" },
    { name: "Unholy Trinket", cost: 15, note: "Consumable" },
  ],
};

export default BlackGrailFaction;
