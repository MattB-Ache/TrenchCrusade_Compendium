// src/data/BlackGrail.js
const TrenchPilgrims = [
{
  "id": "war_prophet",
  "name": "1 War Prophet",
  "restrictions": "A Trench Pilgrim Warband must include 1 War Prophet.",
  
  "info": "A charismatic leader and powerful fighter of the Pilgrim group. They are driven by visions of Armageddon, and their preaching and prophecies drive the pilgrimage from one battlefield to the next, as they seek to thwart the forces of Satan and find martyrdom in combat. They are equipped with loudspeakers, allowing them to blare out holy sermons and dire prophecies at 100 decibels to inspire the faithful.",
  
  "stats": {
    "movement": "6\"/Infantry",
    "ranged": "+2 DICE",
    "melee": "+2 DICE",
    "armor": 0,
    "base": "32mm"
  },

  "battlekit": "A War Prophet can have any Battlekit from the Trench Pilgrims Armoury Tables.",

  "abilities": {
    "abilityOne": "Loudspeakers ACTION: A War Prophet can take a Loudspeakers ACTION. If they do so, take a Risky Success Roll for the model and add +2 DICE to the roll. If the roll is a Failure, the War Prophet’s Activation ends immediately. If the roll is a Success or Critical Success, you can move all friendly models within 8\" of the War Prophet up to 3\". They must end the move as close as possible to the nearest enemy model that was visible to them at the start of the move. This move can be used to bring a model within 1\" of an enemy model, in which case the model counts as charging. If no enemy models are visible, they can move normally.",
    
    "abilityTwo": "Laying on of Hands ACTION: A War Prophet can take a Laying on of Hands ACTION. If they do so, take a Success Roll for the model. If the roll is a Failure, nothing happens. If the roll is a Success, remove 1 BLOOD MARKER from a friendly model within 6\" of the War Prophet. If the roll is a Critical Success, remove 3 BLOOD MARKERS instead. The War Prophet can use this ACTION to heal themselves.",

    "abilityThree": "Memento Mori: The War Prophet is touched by a higher power. The first time the War Prophet suffers an Out of Action result on the Injury Table, treat it as a No Effect result instead."
  },

  "keywords": [
    "PILGRIM",
    "ELITE",
    "LEADER"
  ],

  "points": 80
},

  {
  "id": "communicant",
  "name": "0-1 Communicant",

  "info": "Communicants are devotees who consumed the flesh of a Meta-Christ and drank its blood. Strengthened by the divine essence, they grow to enormous size, and the wounds they suffer close miraculously. They see more clearly blind, so blessed crosses are nailed through their eyes.",

  "stats": {
    "movement": "6\"/Infantry",
    "ranged": "-3 DICE",
    "melee": "+2 DICE",
    "armor": 0,
    "base": "40mm"
  },

  "battlekit": "A Communicant has a Communicant Cross. The Communicant can also have any Battlekit from the Trench Pilgrims Armoury Tables.",

  "abilities": {
    "abilityOne": "Bodyguard: If a friendly PILGRIM model within 1\" of a Communicant is hit by a Ranged Attack or Melee Attack, you can say that the Communicant will take the hit. If you do so, make an Injury Roll for the Communicant instead of the original target. This ability cannot be used against attacks that have the BLAST Keyword.",

    "abilityTwo": "Miracle of Regeneration: When you Activate a Communicant, before carrying out any ACTIONS, you can remove up to 1 BLOOD MARKER from the model.",

    "abilityThree": "The Communicant Cross: A sacred cross is nailed to the face of the Communicant. A Communicant counts as having the following pieces of Equipment at no cost: Iron Capirote (Headgear) and Gas Mask. This equipment cannot be removed or lost for any reason."
  },

  "keywords": [
    "PILGRIM",
    "ELITE",
    "STRONG",
    "TOUGH"
  ],

  "points": 100
},

  {
  "id": "castigator",
  "name": "0-1 Castigator",

  "info": "Tasked with instilling the fear of God in the troops, this orthodox officer keeps the warriors on the path of righteousness and punishes those who transgress. They are protected by their unwavering faith as well as by the saints they revere.",

  "stats": {
    "movement": "6\"/Infantry",
    "ranged": "+1 DICE",
    "melee": "+1 DICE",
    "armor": 0,
    "base": "32mm"
  },

  "battlekit": "A Castigator can have any Battlekit from the Trench Pilgrims Armoury Tables.",

  "abilities": {
    "abilityOne": "Enforced Orthodoxy ACTION: A Castigator can take an Enforced Orthodoxy ACTION. If they do so, take a Risky Success Roll for the model and add +1 DICE to the roll. If the roll is a Failure, the Castigator’s Activation ends immediately. If the roll is a Success or Critical Success, all friendly models within 8\" of the Castigator that are Down immediately stand back up at no cost to their movement.",

    "abilityTwo": "Whip of God: When a Castigator makes a Melee Attack, they can target a friendly model within 1\" instead of an enemy model. Set aside a D6 each time a Castigator attacks a friendly model and takes them Out of Action with a Melee Attack. The next time the Castigator’s Warband must take a Morale Check, each D6 that was set aside adds +1 DICE to the roll and is then discarded.",

    "abilityThree": "Zealot Strength: A Castigator can have the STRONG Keyword at a cost of +5 👑."
  },

  "keywords": [
    "PILGRIM",
    "ELITE"
  ],

  "points": 50
},

  {
  "id": "trench_pilgrim",
  "name": "Trench Pilgrims",

  "info": "A holy warrior of the trenches. They consider it their religious duty to make pilgrimages to the sacred battlefields to fight the Heretic Legions. Pilgrims wear the iron capirote to insulate their minds from the horrors of war.",

  "stats": {
    "movement": "6\"/Infantry",
    "ranged": "+0 DICE",
    "melee": "+0 DICE",
    "armor": 0,
    "base": "25mm"
  },

  "battlekit": "A Trench Pilgrim can have any Battlekit from the Trench Pilgrims Armoury Tables.",

  "abilities": {
    "abilityOne": "Resurrection: If a Trench Pilgrim is killed after a game, they can be resurrected as a Martyr Penitent with the Martyr Penitent Profile for a cost of 45 👑. Add -1 INJURY DICE to Injury Rolls for a Martyr Penitent. A Martyr Penitent keeps their Battlekit and Zealot Strength if the ability was purchased, but loses any Scars, Experience, and Advancements. Martyrdom Pills have no effect on a Martyr Penitent model.",

    "abilityTwo": "Zealot Strength: Up to 1 Trench Pilgrim or Martyr Penitent can have the STRONG Keyword at a cost of +5 👑."
  },

  "keywords": [
    "PILGRIM"
  ],

  "points": 30
},

  {
  "id": "trench_pilgrim",
  "name": "Trench Pilgrim",

  "info": "A holy warrior of the trenches. They consider it their religious duty to make pilgrimages to the sacred battlefields to fight the Heretic Legions. Pilgrims wear the iron capirote to insulate their minds from the horrors of war.",

  "stats": {
    "movement": "6\"/Infantry",
    "ranged": "+0 DICE",
    "melee": "+1 DICE",
    "armor": 0,
    "base": "25mm"
  },

  "battlekit": "A Trench Pilgrim can have any Battlekit from the Trench Pilgrims Armoury Tables.",

  "abilities": {
    "abilityOne": "Resurrection: If a Trench Pilgrim is killed after a game, they can be resurrected as a Martyr Penitent with the Martyr Penitent Profile for a cost of 45 👑. Add -1 INJURY DICE to Injury Rolls for a Martyr Penitent. A Martyr Penitent keeps their Battlekit and Zealot Strength if the ability was purchased, but loses any Scars, Experience, and Advancements. Martyrdom Pills have no effect on a Martyr Penitent model.",

    "abilityTwo": "Zealot Strength: Up to 1 Trench Pilgrim or Martyr Penitent can have the STRONG Keyword at a cost of +5 👑."
  },

  "keywords": [
    "PILGRIM"
  ],

  "points": 30
},


{
  "id": "stigmatic_nun",
  "name": "Stigmatic Nun",

  "info": "Blessed with stigmata and unshakeable faith, these swordmaster nuns are the vanguard of any assault by the holy armies.",

  "stats": {
    "movement": "8\"/Infantry",
    "ranged": "+1 DICE",
    "melee": "+1 DICE",
    "armor": 0,
    "base": "25mm"
  },

  "battlekit": "A Stigmatic Nun can have Battlekit from the Trench Pilgrims Armoury Tables. The only Ranged Weapons they can have are Automatic Pistols and Pistols, and the only Grenades they can have are Warcrosses. No restrictions apply to any other types of Battlekit.",

  "abilities": {
    "abilityOne": "Agile: Add +1 DICE to Risky Success Roll when a Stigmatic Nun Climbs, Jumps, or makes a Diving Charge, or takes a Dash ACTION.",
    "abilityTwo": "Blessed Stigmata: When you Activate a Stigmatic Nun, before carrying out any ACTIONS, you can remove up to 1 BLOOD MARKER from the model and replace it with 1 BLESSING MARKER."
  },

  "keywords": [
    "PILGRIM"
  ],

  "points": 50,
  "max": 4
},


{
  "id": "ecclesiastic_prisoner",
  "name": "Ecclesiastic Prisoner",

  "info": "Bound in chains, their minds consumed by a desperate resolve, Ecclesiastic Prisoners surge forward, driven by the hope that their sacrificial charge will somehow cleanse their tarnished souls.",

  "stats": {
    "movement": "6\"/Infantry",
    "ranged": "-",
    "melee": "-1 DICE",
    "armor": 0,
    "base": "25mm"
  },

  "battlekit": "An Ecclesiastic Prisoner always has an Iron Capirote (▶ see Trench Pilgrim Battlekit). Up to 4 Ecclesiastic Prisoners can have a Martyrdom Device for 35 👑. They cannot have any other Battlekit.",

  "abilities": {
    "abilityOne": "Awaited: An Ecclesiastic Prisoner that is taken Out of Action when their Martyrdom Device is triggered does not count towards the number of models from the Warband taken Out of Action for Morale Checks.",
    "abilityTwo": "Feeble Flailing: An Ecclesiastic Prisoner can make a Melee Attack even though it doesn't have a melee weapon. If it does so, add -1 DICE to the Success Roll for the attack.",
    "abilityThree": "Mad Dash: Add +1 DICE to the Risky Success Roll for an Ecclesiastic Prisoner that is taking a Dash ACTION.",
    "abilityFour": "Martyrdom Device: An Ecclesiastic Prisoner with a Martyrdom Device can take a Trigger Martyrdom Device ACTION. If they do so, the Martyrdom Device detonates and cannot be used again. Make an Injury Roll for all models within 3\" of the Ecclesiastic Prisoner (friend or foe, including the Ecclesiastic Prisoner). Make the Injury Roll for the Ecclesiastic Prisoner by rolling 4D6 and adding all 4 dice together, and add +1 INJURY DICE to the Injury Rolls for other models that are within 1\" of the Ecclesiastic Prisoner. If an Ecclesiastic Prisoner detonates their Martyrdom Device and survives the game, you must either buy them a new Martyrdom Device for 35 👑, or use them without one."
  },

  "keywords": [
    "PILGRIM"
  ],

  "points": 20,
  "max": 4
},


{
  "id": "anchorite_shrine",
  "name": "Anchorite Shrine",
  "info": "A colossal suit of machine armour fuelled by diesel and faith, the Anchorite Shrine stands as a grim symbol of humanity’s despair. Within its spiked, blood-stained interior, the pilot-monk endures a terrible form of penance, his anguished prayers and chants echoing across the battlefield. This grotesque amalgamation of suffering and devotion instills fear in the heart of the Heretic, as the Anchorite, a malevolent weapon draped in holy iconography and weeping gore, emerges to unleash a symphony of slaughter, where the wretched union of man and machine heralds the demise of all who oppose the Almighty.",
  
  "stats": {
    "movement": "6\"/Infantry",
    "ranged": "-",
    "melee": "+2 DICE",
    "armor": -3,
    "base": "60mm"
  },
  
  "battlekit": "An Anchorite Shrine has a Bonebreaker Mace and a Catherine Wheel. These Weapons are built into the Anchorite Shrine and cannot be removed or lost throughout the campaign for any reason.",
  
  "abilities": {
    "abilityOne": "Broken on the Wheel: At the start of each game, before deployment, you can say that one Trench Pilgrim or Ecclesiastic Prisoner will be broken on the wheel to show their piety and devotion. The model you choose is permanently removed from your Warband, but you can redistribute their Battlekit to other models that would be allowed to have it. The Anchorite Shrine then shatters the bones of the volunteer and carries the broken victim to battle on its Wheel. Injuries that would be inflicted on the Anchorite Shrine are instead inflicted on its unfortunate victim, until the victim finally passes away. Special rules until it suffers an Out of Action result: 1) Armour Characteristic is 0 and does not have NEGATE SHRAPNEL or TOUGH Keywords; 2) Down results are treated as Minor Hit results; 3) The first time it suffers an Out of Action result on the Injury Table, it is treated as No Effect. Blood Markers are removed, and these special rules no longer apply.",
    "abilityTwo": "Symphony of Slaughter: The Anchorite Shrine is armed with two 1-Handed Melee Weapons (Catherine Wheel and Bonebreaker Mace). It can attack once using either weapon, or twice—first with the Catherine Wheel and second with the Bonebreaker Mace (Off-Hand modifier applies to the Bonebreaker Mace). Both Weapons have the RISKY keyword, so the Activation ends immediately if the Success Roll for an attack made with either weapon is a Failure.",
    "abilityThree": "Mighty Blows (Catherine Wheel only): When you make an Injury Roll for an attack with the Catherine Wheel, roll 3D6 and add all 3 dice together. Any +INJURY DICE or -INJURY DICE are added normally, except that you pick the 3 highest or lowest dice in the roll instead of the 2 highest or lowest."
  },
  
  "weapons": [
    {
      "name": "Bonebreaker Mace",
      "type": "1-Handed Melee",
      "keywords": ["+1 INJURY DICE", "RISKY"]
    },
    {
      "name": "Catherine Wheel",
      "type": "1-Handed Melee",
      "keywords": ["+1 DICE", "HEAVY", "RISKY"]
    }
  ],
  
  "keywords": [
    "PILGRIM",
    "FEAR",
    "NEGATE SHRAPNEL",
    "STRONG",
    "TOUGH"
  ],
  
  "points": 140,
  "max": 1
}


];

export default TrenchPilgrims;
