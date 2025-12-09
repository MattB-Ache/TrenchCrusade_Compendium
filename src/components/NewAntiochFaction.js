const NewAntiochFaction = {
  id: "new_antioch",
  name: "New Antioch",
  warbandPoints: 700,
  description: "New Antioch is a disciplined military faction, combining elite troops and specialist units to dominate No Man's Land. They rely on cohesion, strategic positioning, and specialised gear to overcome enemies and control the battlefield.",
  factionRules: [
    "Faithful: New Antioch Warbands are Faithful.",
    "New Antioch Fireteams: A New Antioch Warband can include up to 2 Fireteams. Each Fireteam consists of any two models from the Warband. All of the models in the Fireteams are given the FIRETEAM Keyword at no additional cost in 👑.",
    "Concentrated Attack: If a model from a Fireteam hits a target that had been hit by an attack made by the other member of their Fireteam earlier in the same Turn, then you can spend 3 BLOOD MARKERS to convert the Injury Roll for the second attack to a Bloodbath Roll, even if the target is not Down."
  ],
  equipment: [
    // Ranged Weapons
    { name: "Automatic Pistol", cost: 20, limit: 3, note: "ELITE only" },
    { name: "Automatic Rifle", cost: 40, limit: 1, note: "Bayonet Lug" },
    { name: "Automatic Shotgun", cost: 15, limit: 2, note: "Bayonet Lug, Shield Combo" },
    { name: "Bolt-Action Rifle", cost: 10, note: "Bayonet Lug" },
    { name: "Flamethrower", cost: 30, limit: 3 },
    { name: "Grenade Launcher", cost: 30, limit: 2 },
    { name: "Heavy Flamethrower", cost: 55, limit: 1 },
    { name: "Heavy Shotgun", cost: 20, limit: 2, note: "Shield Combo" },
    { name: "Machine Gun", cost: 50, limit: 2 },
    { name: "Pistol", cost: 6 },
    { name: "Semi-Automatic Rifle", cost: 15, note: "Bayonet Lug" },
    { name: "Shotgun", cost: 10, note: "Bayonet Lug, Shield Combo" },
    { name: "Sniper Rifle", cost: 35, limit: 3 },
    { name: "Submachine Gun", cost: 30, limit: 2, note: "Bayonet Lug, Shield Combo" },

    // Melee Weapons
    { name: "Bayonet", cost: 2, note: "Shield Combo" },
    { name: "Great Hammer/Maul", cost: 10 },
    { name: "Great Sword/Axe", cost: 12 },
    { name: "Misericordia", cost: 15, limit: 1, note: "Combat Medic only" },
    { name: "Polearm", cost: 7, note: "Shield Combo" },
    { name: "Sword/Axe", cost: 4 },
    { name: "Trench Club", cost: 3 },
    { name: "Trench Knife", cost: 1 },

    // Grenades
    { name: "Frag Grenades", cost: 7 },
    { name: "Incendiary Grenades", cost: 15, limit: 2 },
    { name: "Satchel Charge", cost: 15, limit: 3, note: "1 per model" },

    // Shields
    { name: "Heavy Ballistic Shield", cost: 15, note: "Models wearing Machine Armour only, Shield Combo" },
    { name: "Trench Shield", cost: 10, note: "Shield Combo" },

    // Armour
    { name: "Engineer Body Armour", cost: 45, note: "Combat Engineer only" },
    { name: "Machine Armour", cost: 50, limit: 1, note: "ELITE & Mechanized Heavy Infantry only" },
    { name: "Reinforced Armour", cost: 40, note: "ELITE & Mechanized Heavy Infantry only" },
    { name: "Standard Armour", cost: 15 },

    // Equipment
    { name: "Binoculars", cost: 10, note: "ELITE only" },
    { name: "Combat Helmet", cost: 5, note: "Headgear" },
    { name: "Field Shrine", cost: 2, note: "☼" },
    { name: "Gas Mask", cost: 5 },
    { name: "Martyrdom Pills", cost: 1, limit: 2, note: "ELITE only, ☼" },
    { name: "Medi-kit", cost: 5 },
    { name: "Mountaineer Kit", cost: 3, limit: 4 },
    { name: "Musical Instrument", cost: 15, limit: 1 },
    { name: "Shovel", cost: 5 },
    { name: "Troop Flag", cost: 1, note: "☼" }
  ]
};

export default NewAntiochFaction;
