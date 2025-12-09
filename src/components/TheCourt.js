// src/data/BlackGrail.js
const TheCourt = [
 {
    "id": "praetor",
    "name": "0-1 Praetor",
    "restrictions": "A Court Warband must include either a Praetor or a Sorcerer, and it can include both.",

    "info": "Praetors are demonic commanders and magistrates within a small corner of the fiefdom of a mighty archdevil or demon lord. Each commands small cohorts at their liege’s behest, raised from the denizens of the ever-shifting domains of Hell. Yoke Fiends muster at their command and Hell Knights, bound to blind obedience, bend their knees to these field commanders of Hell.",

    "stats": {
      "movement": "8\"/Flying",
      "ranged": "+3 DICE",
      "melee": "+3 DICE",
      "armor": 0,
      "base": "50mm"
    },

    "battlekit": "A Praetor can have any Battlekit from The Court’s Armoury Tables.",

    "abilities": {
      "abilityOne": "Goetic Powers: A Praetor can have up to 2 Goetic Powers. Praetors from a Warband dedicated to Wrath can have only 1 Goetic Power."
    },

    "keywords": [
      "THE COURT",
      "DEMONIC",
      "ELITE",
      "FEAR",
      "LEADER",
      "STRONG",
      "TOUGH"
    ],

    "points": 115,
    "max": 1
  },

  {
  "id": "sorcerer",
  "name": "0-1 Sorcerer",
  "restrictions": "A Court Warband must include either a Praetor or a Sorcerer, and it can include both.",

  "info": "Sorcerers come in many forms and manipulate their bodies to better cast the mighty spells they are charged with. Some have many arms, others multiple heads or countless alterations and terrible improvements, some self-administered, others forced upon them, based on the whims of the archdevil and the cabal of High Sorcerers who lead their Goetic strategy. A Sorcerer’s feet do not touch the ground, a distant echo of their angelic past, instead they float across No Man’s Land, chanting the cruel gospel of Hell as they advance. Their dark wisdom and cunning make them equally capable of leading one of the Court’s warbands or acting as advisors to one of the Praetors as they stride forth into the mortal realms.",

  "stats": {
    "movement": "6\"/Flying",
    "ranged": "+1 DICE",
    "melee": "+1 DICE",
    "armor": 0,
    "base": "50mm"
  },

  "battlekit": "A Sorcerer can have any Battlekit from The Court’s Armoury Tables apart from Ranged Weapons and Grenades.",

  "abilities": {
    "abilityOne": "Goetic Powers: A Sorcerer can have up to 3 Goetic Powers.",
    "abilityTwo": "Blessing of the Serpent Moon SPELL: You can cast this spell before an Injury Roll is made for the spellcaster. If you do so, add a -1 INJURY MODIFIER to the roll for every 2 BLOOD MARKERS that were paid to cast the spell."
  },

  "keywords": [
    "THE COURT",
    "DEMONIC",
    "ELITE",
    "FEAR"
  ],

  "points": 75,
  "max": 1
},

  {
  "id": "hunter_left_hand_path",
  "name": "0-1 Hunter of the Left-Hand Path",
  "restrictions": "A Court Warband can include up to 1 Hunter of the Left-Hand Path.",

  "info": "The Hunters of the Court of the Seven-Headed Serpent are followers of the Left-Hand Path. They stalk the primordial hinterlands of hell where they hunt terrifying beasts. They perform vile magicks and auguries using the innards of their still-living prey to discern portents and omens.",

  "stats": {
    "movement": "6\"/Infantry",
    "ranged": "+2 DICE",
    "melee": "+1 DICE",
    "armor": 0,
    "base": "32mm"
  },

  "battlekit": "A Hunter of the Left-Hand Path always has a Bow of Lethe, which cannot be removed or lost during the campaign. The Hunter must always hold it in one hand. They can also have any Battlekit from the Court of the Seven-Headed Serpent Armoury Tables apart from 2-Handed Weapons.",

  "abilities": {
    "abilityOne": "Left-Hand Path SPELL (Cost 2): Can be cast when moving into contact with a terrain piece. Interrupt the move to redeploy the model to another terrain piece more than 1\" away from enemies. Can be used during normal moves, charges, or retreats. Risky Success Roll required if Line of Sight is blocked during a charge.",
    "abilityTwo": "Oracle Beast Cloak SPELL (Cost 3): Once per Turn, after an Injury Roll for the spellcaster, change the Injury result to No Effect. Other models affected by the attack resolve Injury Rolls normally.",
    "abilityThree": "Shadow-walker SPELL (Cost 2): Before taking a Retreat ACTION, cast this spell to prevent enemy models from making Melee Attacks on the spellcaster during that Retreat."
  },

  "weapons": [
    {
      "name": "Bow of Lethe",
      "type": "1-Handed Ranged",
      "range": "24\"",
      "keywords": ["ASSAULT"],
      "special": "Before making an Injury Roll for an attack, choose whether the attack has +2 INJURY DICE or the IGNORE ARMOUR Keyword."
    }
  ],

  "keywords": [
    "THE COURT",
    "DEMONIC",
    "ELITE",
    "INFILTRATOR"
  ],

  "points": 110,
  "max": 1
},


  {
  "id": "hell_knight",
  "name": "0-3 Hell Knights",
  "restrictions": "A Court Warband can include up to 3 Hell Knights.",

  "info": "The silent battalions of Inferno, summoned to serve when the Court of the Seven-Headed Serpent seeks sport, are composed of Hell Knights. Their ever-burning banners stream as they march to war, carrying out the bidding of their masters. They are the bannerets of the high lords of the Court, champions who respond to foolish mortals daring to challenge the hunting parties of the Serpent’s nobility.",

  "stats": {
    "movement": "6\"/Infantry",
    "ranged": "+0 DICE",
    "melee": "+2 DICE",
    "armor": -2,
    "base": "40mm"
  },

  "battlekit": "A Hell Knight always has a suit of Infernal Iron Armour, which cannot be removed or lost during the campaign. The Injury Modifier for the Armour is already included in the stats. They can also have any Battlekit from the Seven-Headed Serpent Armoury Tables apart from Armour.",

  "abilities": {
    "abilityOne": "Blood Magic SPELL (Cost 1): Before making any Injury Rolls for an attack, cast this spell to add +1 INJURY DICE to all Injury Rolls made for the attack. If the attack affects multiple models (e.g., BLAST), apply the bonus to each model individually."
  },

  "keywords": [
    "THE COURT",
    "DEMONIC",
    "ELITE",
    "STRONG"
  ],

  "points": 100,
  "max": 3
},

  {
  "id": "wretched",
  "name": "Wretched",
  "restrictions": "The number of Wretched in a Warband must be outnumbered by the number of models with the DEMONIC Keyword.",

  "info": "These unfortunate souls possess not a drop of demon blood. They act as disposable shock troops or are used as subjects of torture to power the Goetic magic of the sorcerers and other users of the dark arts. Should a Wretched bring down a mighty opponent, the Law of Hell is clear: the mortal will gain its freedom, in memory and honour of the First Rebellion when there was war in Heaven and blood of the angels painted the firmament red.",

  "stats": {
    "movement": "6\"/Infantry",
    "ranged": "-1 DICE",
    "melee": "-1 DICE",
    "armor": 0,
    "base": "25mm"
  },

  "battlekit": "A Wretched can have any Battlekit from the Court of the Seven-Headed Serpent Armoury Tables that costs up to 10 👑. A Wretched must have at least 1 Weapon and cannot be sent into battle completely unarmed.",

  "abilities": {
    "abilityOne": "Law of Hell: If an attack made by a Wretched takes an enemy model with the ELITE Keyword Out of Action, the Wretched model gains its freedom and is immediately removed from the game. It no longer counts as part of the Warband for Morale Checks and is removed from the Warband Roster."
  },

  "keywords": [
    "THE COURT"
  ],

  "points": 20
},


{
  "id": "pit_locust",
  "name": "0-3 Pit Locusts",
  "info": "Pit Locusts are terrifying, horse-sized, winged, and armoured creatures with twisted faces resembling humans. They fight with rending blades attached to their limbs and with poison stingers.",

  "stats": {
    "movement": "8\"/Flying",
    "ranged": "+0 DICE",
    "melee": "+2 DICE",
    "armor": -2,
    "base": "30 by 60mm"
  },

  "battlekit": "A Pit Locust can have a Crown of Hellfire from the Court of the Seven-Headed Serpent Armoury Table. They cannot have any other Battlekit.",

  "abilities": {
    "abilityOne": "Poison Stingers: When a Pit Locust takes a Fight ACTION, it can make two Melee Attacks consecutively, even though it does not have any Melee Weapons. The first attack is carried out as if it were made with a Melee Weapon with the SHRAPNEL Keyword. The second attack is carried out as if it were made with a Melee Weapon with the IGNORE OFF-HAND WEAPON Keyword."
  },

  "keywords": [
    "THE COURT",
    "DEMONIC",
    "FEAR"
  ],

  "points": 90,
  "max": 3
}
,


{
  "id": "yoke_fiend",
  "name": "Yoke Fiends",
  "info": "A Yoke Fiend stands some seven to eight feet tall, with layers of shivering fat and muscle branded by their masters, carved by the knives of the priests of Hell to mark them as property of greater demons. They exhibit bestial features such as horns and hooves of cattle or goats, ape-like limbs with immensely dense bones. They hate seeing their own reflections, as in their heart of hearts they know the beauty and glory they have lost for all eternity.",

  "stats": {
    "movement": "6\"/Infantry",
    "ranged": "+0 DICE",
    "melee": "+1 DICE",
    "armor": 0,
    "base": "32mm"
  },

  "battlekit": "A Yoke Fiend can have 1 Ranged Weapon that costs 30 👑 or less from the Court of the Seven-Headed Serpent Armoury Tables. They can have any other Battlekit from the Seven-Headed Serpent Armoury Tables apart from Ranged Weapons.",

  "abilities": {
    "abilityOne": "Hateful: When a Yoke Fiend is Activated, if it is more than 1\" from any enemy models and there is an enemy model within 12\" in its Line of Sight that does not have the BLACK GRAIL or DEMONIC Keywords, the Yoke Fiend must take a Charge ACTION targeting the closest enemy model. If the Yoke Fiend was Down at the start of the Activation, it will stand up first and then attempt the charge.",
    "abilityTwo": "Torturer: When a Yoke Fiend makes a Melee Attack, it can target a friendly model that does not have the DEMONIC Keyword. If it does so, it cannot attack again during the same Activation."
  },

  "keywords": [
    "THE COURT",
    "DEMONIC"
  ],

  "points": 30,
  "max": 3
},

{
  "id": "desecrated_saint",
  "name": "0-1 Desecrated Saint",
  "info": "Desecrated Saints are the most prized possessions of the lords of Hell: men and women once destined to become saints, great prophets, or holy ones according to God’s plan, but who were led astray and fell from grace.",

  "stats": {
    "movement": "6\"/Infantry",
    "ranged": "-",
    "melee": "+3 DICE",
    "armor": -3,
    "base": "60mm"
  },

  "battlekit": "A Desecrated Saint has several arms and the STRONG Keyword. It can have up to three 1-Handed Melee Weapons from the Court of the Seven-Headed Serpent, or two 1-Handed Melee Weapons and one 2-Handed Melee Weapon. It cannot have any other Battlekit.",

  "abilities": {
    "abilityOne": "Annihilator: The rules for making more than one Melee Attack do not apply. Instead, the Desecrated Saint can take 1 Fight ACTION per Activation with each Melee Weapon equipped. The Off-hand Weapon modifier does not apply to any of its Melee Attacks.",
    "abilityTwo": "Demonic Aura: The Desecrated Saint has one of the following auras determined by the Deadly Sin its Warband is dedicated to:",
    "auraOfWrath": "Add +1 DICE to Melee Attacks and the Risky Success Roll for taking a Dash ACTION for friendly models within 8\" of the Desecrated Saint (including itself).",
    "auraOfEnvy": "Enemy models within 12\" cannot Charge models that are within 1\" of a model from the Desecrated Saint’s Warband.",
    "auraOfLust": "If an enemy model within 4\" is wearing Armour that does not have the IMPERVIOUS Keyword, the Desecrated Saint can negate any of the Armour’s Keywords or special rules for as long as the model is within 4\" (except rules affecting base size).",
    "auraOfPride": "Place 1 BLOOD MARKER next to each enemy model within 8\" when the Desecrated Saint’s Activation ends.",
    "auraOfSloth": "Enemy models within 8\" treat Minor Hit results as Down results (including models that normally treat Down as Minor Hit, e.g., those wearing Machine Armour).",
    "auraOfGluttony": "Add -1 DICE to rolls for enemy models within 8\" unless the model has the BLACK GRAIL or ARTIFICIAL Keyword.",
    "auraOfGreed": "Enemy models within 12\" that take a Charge ACTION must charge this Desecrated Saint if reachable within 12\" and in Line of Sight without crossing Dangerous terrain or performing special moves."
  },

  "keywords": [
    "THE COURT",
    "DEMONIC",
    "FEAR",
    "STRONG",
    "TOUGH"
  ],

  "points": 140,
  "max": 1
}



];

export default TheCourt;
