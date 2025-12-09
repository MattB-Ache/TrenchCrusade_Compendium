const TheCourtFaction = {
  id: "the_court",
  name: "The Court of the Seven-Headed Serpent",
  warbandPoints: 700,
  description: `
Jutting from the eternally belching plumes of stinking, corrosive smoke rises the
accursed Iron City of Dis. Atop its shrieking, blackened keep sits the Infernal
War Council, a gathering of seven of the most wicked, cunning, and diabolical
archdevils in existence. Known as the Court of the Seven-Headed Serpent, each
Head of the Serpent embodies one of the Seven Deadly Sins. Together, their
decrees shape the course of the Great War, overseeing Hell’s campaign against
Creation on Earth and commanding all Infernal forces.
  `,
  factionRules: [
    "Seven Deadly Sins: Choose one sin (Wrath, Envy, Lust, Pride, Sloth, Gluttony, Greed) before recruiting models.",
    "Goetic Powers: ELITE models can have Goetic Abilities and Spells, using mortal suffering as energy.",
    "Warband Creation: Assemble your Court Warband with 700 👑, Fallen Warband."
  ],
  equipment: [
    // Ranged Weapons
    { name: "Arquebus", cost: 8, note: "• Court Battlekit" },
    { name: "Blunderbuss", cost: 5, note: "Shield Combo" },
    { name: "Flamethrower", cost: 30, limit: 2 },
    { name: "Heavy Flamethrower", cost: 55, limit: 1 },
    { name: "Ophidian Rifle", cost: 25, limit: 3, note: "ELITE only •" },
    { name: "Pistol", cost: 6 },
    { name: "Serpent Assault Gun", cost: 50, limit: 2, note: "•" },
    { name: "Shotgun", cost: 10, note: "Shield Combo" },

    // Melee Weapons
    { name: "Great Hammer/Maul", cost: 10 },
    { name: "Great Sword/Axe", cost: 12 },
    { name: "Headtaker", cost: 15, limit: 2, note: "•" },
    { name: "Hellblade", cost: 15, limit: 3, note: "•" },
    { name: "Malebranche Sword", cost: 50, limit: 1, note: "•" },
    { name: "Polearm", cost: 7, note: "Shield Combo" },
    { name: "Sword/Axe", cost: 4 },
    { name: "Torture Instrument", cost: 8, note: "•" },
    { name: "Trench Club", cost: 3 },
    { name: "Trench Knife", cost: 1 },

    // Grenades
    { name: "Gas Grenades", cost: 10 },
    { name: "Incendiary Grenades", cost: 15, limit: 2 },

    // Shields
    { name: "Trench Shield", cost: 10, note: "Shield Combo" },

    // Armour
    { name: "Infernal Iron Armour", cost: 50, note: "Hell Knights only •" },
    { name: "Reinforced Armour", cost: 40, note: "ELITE only" },
    { name: "Standard Armour", cost: 15 },

    // Equipment
    { name: "Combat Helmet", cost: 5 },
    { name: "Crown of Hellfire", cost: 15, note: "ELITE & Pit Locusts only •" },
    { name: "Gas Mask", cost: 5 },
    { name: "Incendiary Ammunition", cost: 15, limit: 1 },
    { name: "Musical Instrument", cost: 15, limit: 1 },
    { name: "Restraining Muzzle", cost: 10, limit: 3, note: "Yoke Fiend only •" },
    { name: "Shovel", cost: 5, note: "Wretched & Yoke Fiends only" },
    { name: "Troop Flag", cost: 1, limit: 1, note: "☼" },
    { name: "Unholy Relic", cost: 15 },
    { name: "Unholy Trinket", cost: 15, note: "Consumable" }
  ],

  goeticPowers: {
    anyWarband: [
      { name: "Burning Inferno", cost: 15, type: "Spell (Cost 1-3)", note: "Sorcerers only" },
      { name: "Slavemaster", cost: 10, type: "Spell (Cost 1)", note: "ELITE only" }
    ],
    wrath: [
      { name: "Blind Rage", cost: 10, type: "Ability", limit: 3, note: "ELITE only" },
      { name: "Charge of Hatred", cost: 10, type: "Ability", limit: 3, note: "ELITE only" },
      { name: "Lesser Mark of Cain", cost: 20, type: "Ability", limit: 1, note: "ELITE only" }
    ],
    envy: [
      { name: "Coveted Position", cost: 10, type: "Spell (Cost 2)", note: "Praetors & Sorcerers only" },
      { name: "Envious Eyes", cost: 5, type: "Ability", note: "Praetors & Sorcerers only" },
      { name: "What is Yours is Mine", cost: 10, type: "Spell (Cost 1)", note: "ELITE only" }
    ],
    lust: [
      { name: "Call of the Flesh", cost: 15, type: "Spell (Cost 2)", note: "Praetors & Sorcerers only" },
      { name: "Exquisite Pain", cost: 15, type: "Spell (Cost 1-2)", note: "ELITE only" },
      { name: "Forbidden Pleasures", cost: 10, type: "Ability", note: "Praetors & Sorcerers only" }
    ],
    pride: [
      { name: "Light of Samael", cost: 15, type: "Spell (Cost 2)", note: "Praetors & Sorcerers only" },
      { name: "Proud Defiance", cost: 15, type: "Ability", note: "ELITE only" },
      { name: "Too Proud to Fall", cost: 10, type: "Spell (Cost 2)", note: "Praetors & Sorcerers only" }
    ],
    sloth: [
      { name: "Charm of Acedia", cost: 15, type: "Spell (Cost 1)", note: "ELITE only" },
      { name: "Daemonium Meridianum", cost: 20, type: "Ability", limit: 1, note: "ELITE only" },
      { name: "Morphean Mind", cost: 15, type: "Ability", limit: 2, note: "ELITE only" }
    ],
    gluttony: [
      { name: "Belly of the Beast", cost: 5, type: "Ability", note: "ELITE only" },
      { name: "Eater of the Flesh", cost: 10, type: "Ability", limit: 1, note: "Praetors & Sorcerers only" },
      { name: "Uncaring Gluttony", cost: 10, type: "Spell (Cost 2)", limit: 1, note: "ELITE only" }
    ],
    greed: [
      { name: "Black Heart", cost: 5, type: "Spell (Cost 1)", limit: 2, note: "ELITE only" },
      { name: "Body of Gold", cost: 15, type: "Ability", limit: 1, note: "ELITE only" },
      { name: "Greedy Hearts", cost: 15, type: "Ability", limit: 1, note: "ELITE only" }
    ]
  }
};

export default TheCourtFaction;
