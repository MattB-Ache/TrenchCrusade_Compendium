const HereticLegion = [
  {
    id: "heretic_priest",
    name: "1 Heretic Priest",
    restrictions: "A Heretic Legions Warband must include 1 Heretic Priest.",
    info: "The leader of a Heretic warband. These fallen Priests wield unholy magics, summoning petrifying demons and creatures through their Goetic spells. Often pledged to a demon lord in Hell, such as Pazuzu or Guison, the profane gospels they recite strike fear into Church forces, causing ears to bleed and eyeballs to burst in their sockets.",
    stats: { movement: "6\"/Infantry", ranged: "+2 DICE", melee: "+2 DICE", armor: 0, base: "32mm" },
    battlekit: "A Heretic Priest can have any Battlekit from the Heretic Legions Armoury Tables.",
    abilities: {
      abilityOne: "PUPPET MASTER ACTION: Heretic Priest can take a Puppet Master ACTION. If they do so, take a Risky Success Roll for the model. If the roll is a Failure, the Heretic Priest’s Activation ends immediately. If the roll is a Success or Critical Success, pick 1 model (friend or foe) within 12\" of the Heretic Priest and in their Line of Sight. You can move the model D6\" in a straight line, in any direction, to make it move within 1\" of an enemy, retreat, Climb, Jump, or Jump Down. The model cannot make a Diving Charge and does not count as charging if it finishes the move within 1\" of an enemy model."
    },
    keywords: ["HERETIC", "ELITE", "LEADER", "TOUGH"],
    points: 80
  },
  {
    id: "death_commando",
    name: "0-1 Death Commando",
    restrictions: "These terrifying infiltrators are silent killers, equipped with stealth generators that hide them from the Eyes of God. They have been known to eliminate entire enemy squads single-handedly.",
    info: "These terrifying infiltrators are silent killers, equipped with stealth generators that hide them from the Eyes of God. They have been known to eliminate entire enemy squads single-handedly.",
    stats: { movement: "6\"/Infantry", ranged: "+1 DICE", melee: "+2 DICE", armor: 0, base: "32mm" },
    battlekit: "A Death Commando can have Battlekit from the Heretic Legions Armoury Tables. The only Ranged Weapons they can have are Silenced Pistols and Tormentor Chains, and the only Grenades they can have are Gas Grenades. No restrictions apply to any other Types of Battlekit.",
    abilities: {
      abilityOne: "STEALTH GENERATOR: Add -1 DICE to Ranged Attacks that target a Death Commando.",
      abilityTwo: "HIDE ACTION: A Death Commando can take a Hide ACTION if they are in contact with a terrain piece that is at least ½\" high. If they do so, take a Risky Success Roll for the model and add +1 DICE to the roll. On Failure, the Death Commando’s Activation ends immediately. On Success or Critical Success, enemy models cannot choose the Death Commando as the target for a Ranged Attack or Charge until the Death Commando moves, charges, retreats, makes a Ranged Attack, or an enemy model moves within 1.5\" of them. The Death Commando can be hit if they are within the blast radius of a Weapon with the BLAST Keyword."
    },
    keywords: ["HERETIC", "ELITE", "INFILTRATOR"],
    points: 90
  },

  {
  id: "chorister",
  name: "0-1 Chorister",
  restrictions: "Choristers sacrifice themselves upon black altars, and if worthy, rise after nine days, finishing their own beheading as their severed heads begin to sing.",
  info: "Their hymns conjure visions of Hell, sapping the strength and resolve of all who hear, the Chorister’s cold blood forming diabolic symbols in rhythm with their unholy chorus. Those who hear their song find their minds flooded with visions from the Pits of Hell, weakening both their resolve and strength, as the dreadful music eats away at their very soul.",
  stats: { movement: "6\"/Infantry", ranged: "-2 DICE", melee: "+2 DICE", armor: 0, base: "32mm" },
  battlekit: "A Chorister can have any Battlekit from the Heretic Legions Armoury Tables.",
  abilities: {
    abilityOne: "UNHOLY HYMNS: Add -1 DICE to Success Rolls taken for enemy models that are within 8\" of one or more Choristers."
  },
  keywords: ["HERETIC", "ELITE", "FEAR"],
  points: 65
},

{
  id: "heretic_trooper",
  name: "Heretic Troopers",
  restrictions: "These soldiers make up the bulk of the Heretic forces. Heretic Legionnaires have witnessed the Gate of Hell and survived; they are damned for all eternity.",
  info: "Heretic Troopers are the standard infantry of the Heretic Legions. They form the backbone of the warband and can be upgraded to Heretic Legionnaires for increased effectiveness.",
  stats: { movement: "6\"/Infantry", ranged: "+0 DICE", melee: "+0 DICE", armor: 0, base: "25mm" },
  battlekit: "A Heretic Trooper or Heretic Legionnaire can have any Battlekit from the Heretic Legions Armoury Tables.",
  abilities: {
    abilityOne: "HERETIC LEGIONNAIRES: You can upgrade Heretic Troopers in your Warband to Heretic Legionnaires, at a cost of +10 👑 each. You cannot upgrade a Heretic Trooper if doing so would result in there being more Heretic Legionnaires in your Warband than there are Heretic Troopers. When you upgrade a Heretic Trooper to a Heretic Legionnaire, you can change either their Ranged Characteristic or their Melee Characteristic from 0 to +1."
  },
  keywords: ["HERETIC"],
  points: 30
},
{
  id: "heretic_trooper",
  name: "Heretic Troopers",
  restrictions: "These soldiers make up the bulk of the Heretic forces. Heretic Legionnaires have witnessed the Gate of Hell and survived; they are damned for all eternity.",
  info: "Heretic Troopers are the standard infantry of the Heretic Legions. They can be upgraded to Heretic Legionnaires for +10 👑 each, improving either their Ranged or Melee characteristic from 0 to +1.",
  stats: { movement: "6\"/Infantry", ranged: "+0 DICE / +1 DICE if upgraded", melee: "+0 DICE / +1 DICE if upgraded", armor: 0, base: "25mm" },
  battlekit: "A Heretic Trooper or Heretic Legionnaire can have any Battlekit from the Heretic Legions Armoury Tables.",
  abilities: {
    abilityOne: "HERETIC LEGIONNAIRES: You can upgrade Heretic Troopers in your Warband to Heretic Legionnaires, at a cost of +10 👑 each. You cannot upgrade a Heretic Trooper if doing so would result in there being more Heretic Legionnaires in your Warband than there are Heretic Troopers. When you upgrade a Heretic Trooper to a Heretic Legionnaire, you can change either their Ranged Characteristic or their Melee Characteristic from 0 to +1."
  },
  keywords: ["HERETIC"],
  points: 30
},

{
  id: "war_wolf_assault_beast",
  name: "War Wolf Assault Beast",
  restrictions: "0-1 War Wolf Assault Beast can be included in a Heretic Legions Warband.",
  info: "This abomination charges through miles of barbed wire, clearing a path for the Heretic infantry. Its uniquely formed head is designed to cut cleanly through it. War Wolves wear unique armour forged in the factories of Hell, as seen by the maker’s marks stamped upon it.",
  stats: { movement: "8\"/Infantry", ranged: "-", melee: "+2 DICE", armor: -3, base: "50mm" },
  battlekit: "A War Wolf always has a Chainsaw Mouth and Shredding Claws. These weapons are part of the War Wolf and cannot be removed or lost throughout the campaign. It cannot have any other Battlekit.",
  abilities: {
    abilityOne: "ASSAULT BEAST: A War Wolf is armed with two Melee Weapons (its Chainsaw Mouth and Shredding Claws). When it makes a Melee Attack, it can attack once using either its Chainsaw Mouth or Shredding Claws, or twice, first with the Chainsaw Mouth and second with its Shredding Claws (the OffHand Weapon modifier applies to the attack made with the Shredding Claws). Both Weapons have the RISKY keyword, which means that the War Wolf’s Activation ends immediately if the Success Roll for an attack made with either weapon is a Failure.",
    abilityTwo: "LOPING DASH: Add +1 DICE to the Risky Success Roll for a War Wolf that is taking a Dash ACTION. The War Wolf ignores the penalty for moving through Difficult terrain."
  },
  keywords: ["HERETIC", "ARTIFICIAL", "FEAR", "TOUGH"],
  points: 145,
  weapons: [
    {
      name: "Chainsaw Mouth",
      type: "Special Melee",
      range: "+1 DICE, +1 INJURY DICE",
      keywords: ["IGNORE ARMOUR", "RISKY"]
    },
    {
      name: "Shredding Claws",
      type: "Special Melee",
      range: "+1 INJURY DICE",
      keywords: ["CUMBERSOME", "RISKY"]
    }
  ]
},

{
  id: "wretched",
  name: "Wretched",
  restrictions: "0 or more Wretched can be included in a Heretic Legions Warband.",
  info: "Many unfortunates fall into the hands of Heretic warbands, captured in raids, purchased from the slave markets, or seized by watchful patrols. Such Wretched are branded with cursed flesh-eating tattoos as a safeguard against escape and heavily drugged to degrade and dull their will, while still leaving their aggression intact.",
  stats: { movement: "6\"/Infantry", ranged: "-1 DICE", melee: "-1 DICE", armor: 0, base: "25mm" },
  battlekit: "Wretched can have any Battlekit from the Heretic Legions Armoury Tables that costs up to 10 👑. A Wretched must have at least 1 Weapon (they cannot be sent into battle completely unarmed).",
  abilities: {
    abilityOne: "CHATTEL: In a campaign, Wretched can be sold in the Quartermaster Step for 25 👑 plus half the cost in 👑 of any Battlekit they have.",
    abilityTwo: "DARK BLESSING: When a Wretched is taken Out of Action, place 1 BLESSING MARKER next to the nearest friendly model with the ELITE and HERETIC Keywords. If two or more eligible models are equally close to the Wretched, you can choose which receives the BLESSING MARKER.",
    abilityThree: "LAW OF HELL: If an attack made by a Wretched takes an enemy model with the ELITE Keyword out of Action, the Wretched model gains its freedom and is immediately removed from the game. It no longer counts as being part of the Warband for the purposes of Morale Checks and is removed from the Warband Roster."
  },
  keywords: ["HERETIC"],
  points: 25
},

{
  id: "anointed_heavy_infantry",
  name: "Anointed Heavy Infantry",
  restrictions: "0-5 Anointed Heavy Infantry can be included in a Heretic Legions Warband.",
  info: "Heavily armed and armoured assault troops. Their skin is burned and blistering from their ordained pilgrimages to Hell and back.",
  stats: { movement: "6\"/Infantry", ranged: "+1 DICE", melee: "+1 DICE", armor: -2, base: "32mm" },
  battlekit: "An Anointed Heavy Infantry always has Reinforced Armour and an Infernal Brand. This Battlekit cannot be removed or lost throughout the campaign for any reason. They can also have any Battlekit from the Heretic Legions Armoury Tables.",
  abilities: {},
  keywords: ["HERETIC", "STRONG"],
  points: 95
},

{
  id: "artillery_witch",
  name: "Artillery Witch",
  restrictions: "0-1 Artillery Witch can be included in a Heretic Legions Warband.",
  info: "Artillery Witches stalk the battlefields, hurling ordnance assembled in the death factories of Hell’s Third Circle. They are completely mute, and no one has ever seen their faces, leading some to question if they are even alive. Rumours suggest that they too were manufactured in Hell. They can call forth an endless number of Infernal bombs from a portal to Hell that they manifest at will, summoning them to their hands from a gate of midnight blackness.",
  stats: { movement: "6\"/Infantry", ranged: "+0 DICE", melee: "-1 DICE", armor: 0, base: "32mm" },
  battlekit: "An Artillery Witch always has Infernal Bombs and can have Battlekit from the Heretic Legions Armoury Tables except for Ranged Weapons or Grenades.",
  battlekitDetails: [
    {
      name: "Infernal Bomb",
      type: "1-Handed",
      range: "36\"",
      keywords: ["BLAST 3\"", "IGNORE COVER", "IGNORE ELEVATED POSITION", "IGNORE LONG RANGE", "RELOAD", "SCATTER", "SHRAPNEL"],
      specialRules: [
        "Duck: Add -1 INJURY DICE to the roll for a model that is hit by an Infernal Bomb if it is in contact with a terrain piece that is at least ½\" tall and that lies in between it and the target point.",
        "Infernal Strike: If a model was the target for an Infernal Bomb and hit by it, or if an Infernal Bomb scatters and the target point lands on a model's base, roll 3D6 for Injury instead of 2D6. Apply any +INJURY DICE or -INJURY DICE normally.",
        "Mighty Explosion: If a model that has been hit by an Infernal Bomb is not taken Out of Action by the Injury Roll, it is blown away D3\" in a straight line by the explosion. Stop if it hits another model, impassable terrain, or terrain it cannot cross without climbing."
      ]
    }
  ],
  abilities: {
    abilityOne: "Abiotic Life: Add -1 INJURY DICE for an Artillery Witch that has been hit by an attack with the GAS Keyword.",
    abilityTwo: "Artillery Witch Battery: You may include 0-2 Artillery Witches in a Warband if the total cost of all of the other models in the Warband (including their Battlekit, etc) adds up to 1,000 👑 or more.",
    abilityThree: "Levitate: You do not have to take a Risky Success Roll for an Artillery Witch when they Climb or Jump, or an Injury Roll if they Fall."
  },
  keywords: ["HERETIC", "ARTIFICIAL", "NEGATE FEAR", "NEGATE GAS"],
  points: 100
}







];

export default HereticLegion;
