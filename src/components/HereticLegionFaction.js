const HereticLegionFaction = {
  id: "heretic_legions",
  name: "Heretic Legions",
  warbandPoints: 700,
  description: `A shroud of darkness blankets the world. Smoke and brimstone spew from the yawning Gates of Inferno, enveloping the lands where people have abandoned God and openly wage war against His Creation. The main satanic military force on Earth are the Heretic Legions, raised from amongst the citizens of the damned. Their forces include fanatical leaders, infiltrators, abominations, and the damned, all bound to serve infernal masters.`,
  
  factionRules: [
    "Fallen: Heretic Legions Warbands are Fallen.",
    "No special rules apply to a standard Heretic Legions Warband."
  ],

  equipment: [
    // Ranged Weapons
    { name: "Anti-Materiel Rifle", cost: 3, limit: 1, note: "☼" },
    { name: "Automatic Rifle", cost: 2, limit: 2, note: "Bayonet Lug, ☼" },
    { name: "Automatic Shotgun", cost: 15, note: "Bayonet Lug, Shield Combo" },
    { name: "Bolt-Action Rifle", cost: 10, note: "Bayonet Lug" },
    { name: "Flamethrower", cost: 30, limit: 3 },
    { name: "Grenade Launcher", cost: 30, limit: 2 },
    { name: "Heavy Flamethrower", cost: 55, limit: 2 },
    { name: "Machine Gun", cost: 50, limit: 1 },
    { name: "Pistol", cost: 6 },
    { name: "Semi-Automatic Rifle", cost: 15, note: "Bayonet Lug" },
    { name: "Shotgun", cost: 10, note: "Bayonet Lug, Shield Combo" },
    { name: "Silenced Pistol", cost: 15, note: "ELITE only" },
    { name: "Submachine Gun", cost: 2, note: "Bayonet Lug, Shield Combo, ☼" },

    // Melee Weapons
    { name: "Bayonet", cost: 2, note: "Shield Combo" },
    { name: "Blasphemous Staff", cost: 2, note: "ELITE only, ☼" },
    { name: "Great Hammer/Maul", cost: 10 },
    { name: "Great Sword/Axe", cost: 12 },
    { name: "Hellblade", cost: 1, limit: 2, note: "☼" },
    { name: "Polearm", cost: 7, note: "Shield Combo" },
    { name: "Sacrificial Blade", cost: 23, limit: 2, note: "ELITE only" },
    { name: "Sword/Axe", cost: 4 },
    { name: "Tartarus Claws", cost: 15, note: "Death Commando only" },
    { name: "Trench Club", cost: 3 },
    { name: "Trench Knife", cost: 1 },

    // Grenades
    { name: "Frag Grenades", cost: 7 },
    { name: "Gas Grenades", cost: 10 },
    { name: "Incendiary Grenades", cost: 15 },

    // Shields
    { name: "Trench Shield", cost: 10, note: "Shield Combo" },

    // Armour
    { name: "Reinforced Armour", cost: 40, note: "Anointed & ELITE only" },
    { name: "Standard Armour", cost: 15 },

    // Equipment
    { name: "Binoculars", cost: 10, note: "ELITE only" },
    { name: "Combat Helmet", cost: 5 },
    { name: "Gas Mask", cost: 5 },
    { name: "Hellbound Soul Contract", cost: 5, limit: 3, note: "Heretic Troopers & Legionnaires only" },
    { name: "Incendiary Ammunition", cost: 15, limit: 1, note: "Consumable" },
    { name: "Infernal Brand", cost: 5 },
    { name: "Mountaineer Kit", cost: 3, limit: 2 },
    { name: "Musical Instrument", cost: 15, limit: 1 },
    { name: "Shovel", cost: 5 },
    { name: "Troop Flag", cost: 1, limit: 1, note: "☼" },
    { name: "Unholy Relic", cost: 15 },
    { name: "Unholy Trinket", cost: 15, note: "Consumable" }
  ],

  uniqueBattlekit: [
    {
      name: "Blasphemous Staff",
      cost: 2,
      note: "ELITE only, ☼",
      type: "1-Handed Melee",
      keywords: ["CRITICAL", "FIRE"],
      abilities: ["Evil Power: Add +1 DICE to Success Rolls or Risky Success Rolls for a model with a Blasphemous Staff, apart from Success Rolls for Ranged or Melee Attacks or Risky Dash ACTION."]
    },
    {
      name: "Hellblade",
      cost: 1,
      limit: 2,
      type: "2-Handed Melee",
      keywords: ["+1 INJURY DICE", "FIRE"]
    },
    {
      name: "Sacrificial Blade",
      cost: 23,
      limit: 2,
      note: "ELITE only",
      type: "1-Handed Melee",
      keywords: ["+2 INJURY MODIFIER", "RISKY"]
    },
    {
      name: "Tartarus Claws",
      cost: 15,
      note: "Death Commando only",
      type: "Special Melee",
      keywords: ["CRITICAL", "CUMBERSOME"],
      abilities: ["Paired Weapon: Must be taken as a pair. Melee Attacks with the pair ignore Off-Hand Attack penalties. Targets Down or Out of Action allow immediate 3\" movement and a secondary Fight ACTION if within 1\" of another enemy."]
    }
  ]
};

export default HereticLegionFaction;
