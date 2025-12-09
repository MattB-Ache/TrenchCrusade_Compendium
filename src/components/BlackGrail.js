// src/data/BlackGrail.js
const BlackGrail = [
  {
    "id": "lord_of_tumors",
    "name": "0-1 Lord of Tumors",
    "restrictions":"A Cult of the Black Grail Warband must include at least 1 Lord of Tumours or 1 Plague Knigh",
    "info":" A high-ranking noble officiant in the Cult of the Black Grail, the Lord of Tumours spreads filth and corruption amongst friend and foe alike. They commune with the Lord of the Flies through a trance-like ecstasy and can channel the very power of the Seventh Circle of Hell which Beelzebub rules.",
    "stats": {
      "movement": "6' infantry" ,
      "melee": "+ 4 dice",
      "ranged": "+ 1 dice",
      "armor": 0,
      "base":  "50mm" 
    },
   
    "battlekit": "A Lord of Tumours can have any Battlekit from the Cult of the Black Grail Armoury Tables.",
   
    "abilities":{
      "abilityOne":"BELZEBUB TOUCH:   Whenever a Melee Attack made by a Lord of Tumours causes any BLOOD MARKERS or INFECTION MARKERS to be placed on the target, place 1 extra INFECTION MARKER next to the target model. ",
      "abilityTwo":"CRUSHING BLOWS:   A Lord of Tumours can make a Crushing Blows Melee Attack instead of using any Melee Weapons that it has. If does so, it can attack twice and the Off-Hand modifier does not apply to the second attack.",
      "abilityThree":"UNDEAD FORTITUDE:   Add -1 INJURY DICE to Injury Rolls for a Lord of Tumours unless the attack has the FIRE Keyword.",
      },
    
    "keywords": [ "BLACK GRAIL ," ,"ELITE ,", "FEAR ,", "LEADER ,", "NEGATE GAS ,", "STRONG ,", "TOUGH "],
   
    "points": 130
  },
  {
    "id": "plague_knights ",
    "name": "0-2 Plague Knights ",
    "restrictions":" A Cult of the Black Grail Warband must include either a Lord of Tumours accompanied by up to 2 Plague Knights, or, if no Lord of Tumours is taken, between 1 and 3 Plague Knights.",
    "info":" Ranking lowest in the nobility of the Black Grail, these great armoured warriors were once truly depraved worshippers of Beelzebub. When the Cult of the Black Grail came for them, they willingly submitted to the authority of the Lord of Flies. As a result they retain a semblance of sentience and the ability to wield weapons as they did in life. They aspire to win favour in the eyes of Beelzebub and one day be promoted in the hierarchy of the Order of the Fly.",
    "stats": {
      "movement": "6' infantry" ,
      "melee": "+ 2 dice",
      "ranged": "+ 0 dice",
      "armor": 0,
      "base": "32mm"
    },
   
    "battlekit": "A Plague Knight can have any Battlekit from the Cult of the Black Grail Armoury Tables. It must have a suit of Armour. No restrictions apply to any other Types of Battlekit.",
   
    "abilities":{
      "abilityOne":"UNDEAD FORTITUDE: Add -1 INJURY DICE to Injury Rolls for a Plague Knight unless the attack has the FIRE Keyword.",
      "abilityTwo":"PLAGUE KNIGHTS RANKS:  see Special Rules",
      
      },
    
    "keywords": [ "BLACK GRAIL ," ,"ELITE ,", "FEAR ,",  "NEGATE GAS ,", "STRONG "],
   
    "points": 60
  },  
  {
    "id": "corpse_guards",
    "name": "0-3 Corpse Guards",
    
    "info":" Only the strongest human devotees can survive the compounding blessings of the Cult of the Black Grail. The ones that do are inducted into the ranks of the Corpse Guards, bodyguards to the nobility of the Cult of the Black Grail. If they serve with distinction, they may one day join the ranks of the Infernal nobility.",
    "stats": {
      "movement": "6' infantry" ,
      "melee": "+ 1 dice",
      "ranged": "+ 0 dice",
      "armor": 0,
      "base": "32mm"
    },
   
    "battlekit": "A Corpse Guard can have any Battlekit from the Cult of the Black Grail Armoury Tables.",
   
    "abilities":{
      "abilityOne":"BODYGUARD: If a friendly Cult of the Black Grail model within 1 of a Corpse Guard is hit by a Ranged Attack or Melee Attack, you can say that the Corpse Guard will take the hit. If you do so, make an Injury Roll for the Corpse Guard instead of the original target. This ability cannot be used against attacks that have the BLAST Keyword.",
      "abilityTwo":"PARASITIC TICK:  Whenever a Melee Attack made by a Corpse Guard causes any BLOOD MARKERS or INFECTION MARKERS to be placed on the target, you can remove up to 1 BLOOD MARKER or INFECTION MARKER from the attacking Corpse Guard model. ",
      "abilityThree":"UNDEAD FORTITUDE:   Add -1 INJURY DICE to Injury Rolls for a Corpse Guard unless the attack has the FIRE Keyword.",
      },
    
    "keywords": [ "BLACK GRAIL ," ,"ELITE ,", "FEAR ,", "NEGATE GAS ,"],
   
    "points": 55
  }, 
  {
    "id": "grail_thralls",
    "name": "Grail Thralls",
    "restrictions":" Thralls come in two varieties: Grail Thralls, which have become almost impervious to pain, and Fly Thralls, controlled by the gargantuan hell-flies that have buried their proboscis deep into the central nervous system of their victims, allowing far greater mobility in exchange for less resistance to pain.",
    "info":" The boons of the Cult of the Black Grail lead slowly but surely down the path of utter corruption. Only very few of the chosen can withstand the blessings of the Lord of the Flies. Most are turned into Grail Thralls, destined to join the endless legions of empty, hollowed-out and diseased husks who must obey the whims of the Cult of the Black Grail nobles for all eternity, while suffering the torment of their countless supernatural infections.",
    "stats": {
      "movement": "5' infantry" ,
      "melee": "-1 DICE",
      "ranged": "-",
      "armor": 0,
      "base": "25mm"
    },
   
    "battlekit": "A Thrall cannot have any Battlekit.",
   
    "abilities":{
      "abilityOne":" OVERWHELMING HORDE: A Grail Thrall or Fly Thrall can make a Melee Attack even though it does not have a Melee Weapon. In addition, add +1 DICE to the Success Roll for a Melee Attack made by a Grail Thrall or Fly Thrall for each other friendly model within 3  of the attacking model (not including the attacking model itself ). ",
      "abilityTwo":"UNDEAD FORTITUDE (Grail Thralls only): Add -1 INJURY DICE to Injury Rolls for a Grail Thrall unless the attack has the FIRE Keyword.",
      
    
    "keywords": [ "BLACK GRAIL ," , "FEAR ,",  "NEGATE GAS ,"],
   
    "points": 25
  },
  },
  {
    "id": "fly_thralls",
    "name": "Fly Thrall",
    "restrictions":" Thralls come in two varieties: Grail Thralls, which have become almost impervious to pain, and Fly Thralls, controlled by the gargantuan hell-flies that have buried their proboscis deep into the central nervous system of their victims, allowing far greater mobility in exchange for less resistance to pain.",
    "info":" The boons of the Cult of the Black Grail lead slowly but surely down the path of utter corruption. Only very few of the chosen can withstand the blessings of the Lord of the Flies. Most are turned into Grail Thralls, destined to join the endless legions of empty, hollowed-out and diseased husks who must obey the whims of the Cult of the Black Grail nobles for all eternity, while suffering the torment of their countless supernatural infections.",
    "stats": {
      "movement": "6' Flying" ,
      "melee": "-1 DICE",
      "ranged": "-",
      "armor": 0,
      "base": "25mm"
    },
   
    "battlekit": "A Thrall cannot have any Battlekit.",
   
    "abilities":{
      "abilityOne":" OVERWHELMING HORDE: A Grail Thrall or Fly Thrall can make a Melee Attack even though it does not have a Melee Weapon. In addition, add +1 DICE to the Success Roll for a Melee Attack made by a Grail Thrall or Fly Thrall for each other friendly model within 3  of the attacking model (not including the attacking model itself ). ",
      
      
    
    "keywords": [ "BLACK GRAIL ," , "FEAR ,",  "NEGATE GAS ,"],
   
    "points": 25
  },

},

{
  "id": "hounds_black_grail",
  "name": "0-3 Hounds of the Black Grail",
  
  "info": "These are parasitic carcasses of canines infested with maggots and flies spawned from the body of Beelzebub himself. Their unholy mission is to prowl No Man’s Land and spread disease and pestilence in the name of their dark master.",
  
  "stats": {
    "movement": "8\" Infantry",
    "ranged": "-",
    "melee": "+1 DICE",
    "armor": 0,
    "base": "30mm x 60mm"
  },

  "battlekit": "A Hound of the Cult of the Black Grail cannot have any Battlekit.",

  "abilities": {
    "abilityOne": "Disease Carrier: If an enemy model is Activated while it is within 1\" of a Hound of the Cult of the Black Grail, place 1 INFECTION MARKER next to the enemy model before it carries out any Actions.",
    "abilityTwo": "Frightening Speed: Add +1 DICE to the Risky Success Roll for a Hound of the Cult of the Black Grail taking a Dash ACTION. Do not halve the Movement Characteristic of a Hound of the Cult of the Black Grail when it stands up at the start of an Activation.",
    "abilityThree": "Infested Carcasses: Hounds can add the INFECTION MARKERS Keyword to their melee attacks at a cost of +5 each.",
    "abilityFour": "Teeth & Claws: A Hound of the Cult of the Black Grail can make a Melee Attack even without a Melee Weapon.",
    "abilityFive": "Undead Fortitude: Add -1 INJURY DICE to Injury Rolls for a Hound of the Black Grail unless the attack has the FIRE Keyword."
  },

  "keywords": [
    "BLACK GRAIL",
    "FEAR",
    "NEGATE GAS"
  ],

  "points": 55
},

{
  "id": "heralds_beelzebub",
  "name": "0-4 Herald of Beelzebub",
  
  "info": "Some victims of the Cult of the Black Grail suffer a far worse fate than becoming a Thrall. They are bestowed with the black honour of being melded with hell-flies, growing into a grotesque winged insect made of bloated flesh. After this torturous metamorphosis they take to the air as Heralds of Beelzebub, the winged squires and scouts of the Order of the Fly. Their vestigial human bodies remain conscious as they are slowly eaten from within to fuel the Herald, forced to fight for Hell against their will. The Heralds are the vanguard in any assault of the Cult of the Black Grail. Their deafening, otherworldly wing-buzz instills terror, breaking focus and draining willpower. Heralds wield discarded weapons infested with worms that churn through them, infecting their victims. Each diseased bullet seeks weak points, burrowing through the nervous system to liquefy organs from within.",
  
  "stats": {
    "movement": "10\"/Flying",
    "melee": "+0 DICE",
    "ranged": "+0 DICE",
    "armor": 0,
    "base": "40mm"
  },

  "battlekit": "A Herald of Beelzebub can have any Ranged Weapon from the Cult of the Black Grail Armoury Tables. They cannot have any other Battlekit except a Compound Eyes Helmet or a single Grail Devotee.",

  "abilities": {
    "abilityOne": "Infected Proboscis: A Herald of Beelzebub can make a Melee Attack with the INFECTION MARKERS Keyword even though it does not have a Melee Weapon. If a Melee Attack made by a Herald causes any INFECTION MARKERS, you may remove up to 1 BLOOD MARKER from the attacking Herald.",
    "abilityTwo": "Maddening Buzzing: Up to 1 Herald of Beelzebub model can have this ability at a cost of +10 . Success Rolls taken for enemy models within 8\" of this model become Risky Success Rolls (no extra effect if already Risky)."
  },

  "keywords": [
    "BLACK GRAIL",
    "FEAR",
    "NEGATE GAS",
    "SKIRMISHER"
  ],

  "points": 50
},

{
  "id": "amalgam",
  "name": "Amalgam",
  
  "info": "An Amalgam is a massive, shambling mass of dozens of bodies—infected warriors, insects, mammals, and any other creatures unfortunate enough to succumb to the agonising blessings of the Cult of the Black Grail. These abominations lumber like mountains of diseased flesh, their many arms still clutching the weapons they once wielded in life. Anything caught in their path is crushed into pulp beneath their colossal feet. Amalgams are terrifying constructs of accumulated corpses and mutated biomass. Their immense weight and grotesque anatomy make them nearly unstoppable juggernauts, capable of wielding an arsenal of weapons thanks to their multiple arms and the unnatural strength granted by corruption.",

  "stats": {
    "movement": "6\"/Infantry",
    "melee": "+0 DICE",
    "ranged": "+0 DICE",
    "armor": 0,
    "base": "60mm"
  },

  "battlekit": "An Amalgam has six arms and the STRONG Keyword, allowing it to equip a wide combination of weapons. It may have up to six Ranged or Melee Weapons from the Black Grail Armoury. It may treat two 2-Handed Weapons as 1-Handed Weapons (instead of one, normally granted by STRONG). Remaining 2-Handed Weapons count as two weapons toward the total. It cannot take the same weapon more than twice and cannot have Grenades. It may take up to one Trench Shield instead of a 1-Handed Weapon, but does not benefit from Shield Combo. It cannot take any other Battlekit.",

  "abilities": {
    "abilityOne": "Six-armed Monstrosity: The normal rules for making more than one Ranged or Melee Attack do not apply. An Amalgam may take 1 Shoot ACTION per Activation with each Ranged Weapon it carries, and 1 Fight ACTION per Activation with each Melee Weapon it carries. Off-Hand modifiers do not apply to its Melee Attacks.",
    "abilityTwo": "Corpulent: Add -2 DICE to Injury Rolls for attacks targeting an Amalgam.",
    "abilityThree": "Trample ACTION: An Amalgam may take a Trample ACTION. If it does, it makes a Melee Attack that must target a Down enemy model. This attack does not use a Melee Weapon and gains the IGNORE ARMOUR Keyword.",
    "abilityFour": "Unstoppable: Enemy models on 32mm bases or smaller cannot make Melee Attacks when an Amalgam within 1\" retreats. In addition, the Amalgam may make a normal move or a charge move if all enemy models within 1\" are mounted on 32mm bases or smaller."
  },

  "keywords": [
    "BLACK GRAIL",
    "FEAR",
    "NEGATE GAS",
    "STRONG",
    "TOUGH"
  ],

  "points": 140
}


];

export default BlackGrail;
