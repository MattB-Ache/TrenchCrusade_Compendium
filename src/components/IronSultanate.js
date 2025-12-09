const IronSultanate = [
  {
    id: "yuzbasi",
    name: "1 Yüzbaşı",
    restrictions: "An Iron Sultanate Warband must include 1 Yüzbaşı.",
    info: "Military expeditions over the Great Iron Wall into No Man’s Land carry many risks, and their commanders are field officers known as Yüzbaşı. They are expected to lead from the front and their selection is solely on merit, with no consideration given to family pedigree or wealth. Yüzbaşı are selected from amongst the very best soldiers of the Sultanate, and their bodies are hardened against injury by the Jabirean arts.",
    stats: { movement: "6\"/Infantry", melee: "+2 DICE", ranged: "+2 DICE", armor: 0, base: "32mm" },
    battlekit: "A Yüzbaşı can have any Battlekit from the Iron Sultanate Armoury Tables.",
    abilities: {
      abilityOne: "JANISSARY VETERAN: You can make the Yüzbaşı a Janissary Veteran with the STRONG Keyword and the Janissary CounterCharge ability at a cost of +10 👑.",
      abilityTwo: "COUNTER-CHARGE (Janissary Veterans only): If the first ACTION a Yüzbaşı makes during their Activation is a Charge, add +1 DICE to Melee Attacks made by the Yüzbaşı for the rest of the Activation.",
      abilityThree: "MUBARIZUN: A Yüzbaşı is expected to face the mightiest of their enemies in personal combat, inspiring the troops to victory with their personal prowess. Add +1 INJURY DICE for attacks made by a Yüzbaşı if the target model has the TOUGH Keyword."
    },
    keywords: ["SULTANATE", "ELITE", "LEADER", "NEGATE FEAR", "TOUGH"],
    points: 70
  },
  {
    id: "jabirean_alchemist",
    name: "0-1 Jabirean Alchemist",
    restrictions: "The Jabirean Alchemist can be included up to 1 per Iron Sultanate Warband.",
    info: "The Jabirean Alchemist is a master of esoteric powers, able to control fire, ice, metal and liquid, capable of creating intricate mechanical devices and artificial life as well as weapons of calamitous potency. In exchange for the freedom to practise their arts, the Alchemists supply the Sultanate with the peerless Jabirean Battle Lions, and serve on the front lines, where their devastating alchemical compounds melt the flesh from the bones of the Unbelievers, or dissolve through even the toughest enemy armour.",
    stats: { movement: "6\"/Infantry", melee: "+1 DICE", ranged: "+2 DICE", armor: 0, base: "32mm" },
    battlekit: "A Jabirean Alchemist can have any Battlekit from the Iron Sultanate Armoury Tables.",
    abilities: {
      abilityOne: "MASTERY OF THE ELEMENTS: When this model is deployed for the first time in a game, you can give one of the following Keywords to all of the Jabirean Alchemist’s Ranged Weapons and Melee Weapons: FIRE or GAS or SHRAPNEL. All of the Weapons have the same Keyword. If the Weapon already has the Keyword, it does not receive it a second time.",
      abilityTwo: "ELEMENTAL CHANGE ACTION: A Jabirean Alchemist can take an Elemental Change ACTION. If they do so, take a Risky Success Roll for the model. If the roll is a Failure, nothing happens and the Jabirean Alchemist’s Activation ends. If the roll is a Success or a Critical Success, you can change the Master of the Elements Keyword on all of the Jabirean Alchemist’s Weapons to one of the other two choices."
    },
    keywords: ["SULTANATE", "ELITE"],
    points: 55
  },
  {
    id: "sultanate_assassin",
    name: "0-1 Sultanate Assassin",
    restrictions: "The Sultanate Assassin can be included up to 1 per Iron Sultanate Warband.",
    info: "Assassins are a legendary order of mystic warriors, whispered about the world over for their secrecy and ruthlessness. Assassins are able to bend space and time using the sacred rituals and powerful hallucinogens discovered by magi of the order. With this esoteric power they prowl behind enemy lines, hunting their targets with merciless efficiency. They can seemingly appear in two places simultaneously, strike a foe with startling speed and then travel back into time to a moment a few heartbeats before, safe from any retaliation.",
    stats: { movement: "6\"/Infantry", melee: "+2 DICE", ranged: "+1 DICE", armor: 0, base: "32mm" },
    battlekit: "A Sultanate Assassin can have any Battlekit from the Iron Sultanate Armoury.",
    abilities: {
      abilityOne: "TEMPORAL ASSASSIN: After determining the Charge Bonus for an Assassin that has not already carried out a Fight ACTION in its Activation, you can say that the Assassin will split itself through time. If you do so, choose two different enemy models that the Assassin can reach with its Charge, move the Assassin to within 1\" of one of the enemy models you picked as normal, and then make a Melee Attack with the enemy model as the target. After resolving the Melee Attack, you can immediately redeploy the Assassin to within 1\" of the other model that you picked, and then make a second Melee Attack with the other enemy model as the target. The Assassin must use the same Melee Weapon for both attacks, and cannot take a Fight ACTION later in the same Activation.",
      abilityTwo: "TIME SLIP: If your opponent fails their Success Roll for an attack targeting an Assassin, you can say the Assassin will slip into a moment in the future. If you do so, you can redeploy it anywhere within 6\" of its original location (measured from the centre of its base to the centre of its base), and more than 1\" away from any enemy models. Note that if the Assassin starts within 1\" of an enemy model, this is not treated as a Retreat, so the enemy model cannot make a Melee Attack before the Assassin makes the time slip."
    },
    keywords: ["SULTANATE", "ELITE", "INFILTRATOR"],
    points: 85
  },
  {
    id: "azeb",
    name: "Azebs",
    restrictions: "0 or more Azebs can be included in an Iron Sultanate Warband.",
    info: "Azebs are soldiers recruited from the multitude of provinces of the sultanate, where one house in every twenty is required to equip and provide a warrior to serve the prince of Those Who Believe. They are often used by their superiors as light skirmishers to harass and tie down the enemy while heavier troops close in for the kill.",
    stats: { movement: "6\"/Infantry", melee: "+0 DICE", ranged: "-1 DICE", armor: 0, base: "25mm" },
    battlekit: "An Azeb can have any Battlekit from the Iron Sultanate Armoury Tables.",
    abilities: {
      abilityOne: "LIGHT SKIRMISHERS: Any number of Azebs can have the SKIRMISHER Keyword at a cost of +5 👑 each."
    },
    keywords: ["SULTANATE"],
    points: 25
  },
  {
    id: "sultanate_sapper",
    name: "0-2 Sultanate Sappers",
    restrictions: "Up to 2 Sultanate Sappers can be included in a Warband.",
    info: "The Sultan’s Sappers are valued specialists, holding the great cannons of the Iron Wall no matter what their enemies throw at them. They are easily identified by the terrible burns all over their bodies as their mighty artillery is prone to overheating.",
    stats: { movement: "6\"/Infantry", melee: "+0 DICE", ranged: "+1 DICE", armor: 0, base: "25mm" },
    battlekit: "A Sultanate Sapper always has a Shovel which cannot be removed or lost over the course of the campaign. They can also have any Battlekit from the Iron Sultanate Armoury Tables.",
    abilities: {
      abilityOne: "SET MINE ACTION: A Sultanate Sapper can take a Set Mine ACTION if they are in contact with a terrain piece that measures up to 8\" by 8\". Take a Success Roll for the model and add +2 DICE. On Failure, nothing happens. On Success or Critical Success, the terrain piece becomes Mined.",
      abilityTwo: "DEFUSE MINE: When a Sultanate Sapper moves into contact with a Mined terrain piece, they can attempt to defuse it. Take a Risky Success Roll. On Failure, the mine detonates and the Sapper’s Activation ends. On Success or Critical Success, the mine does not detonate and the terrain piece is no longer considered Mined.",
      abilityThree: "FORTIFY ACTION: The Sapper can take a Fortify ACTION. Take a Risky Success Roll. On Failure, the Activation ends. On Success or Critical Success, the Sapper has the COVER Keyword until it moves away.",
      abilityFour: "FORWARD POSITIONS: When deploying a Sultanate Sapper for the first time in a game, you must deploy them up to 6\" away from your deployment zone and in contact with a terrain piece that is at least ½\" high."
    },
    keywords: ["SULTANATE"],
    points: 50
  },
  {
    id: "lion_of_jabir",
    name: "0-2 Lions of Jabir",
    restrictions: "Up to 2 Lions of Jabir can be included in a Warband.",
    info: "Named after the deadly hunters of the plains, the Lions of Jabir can take many forms, not all of them leonine. Each one is a unique masterwork, and they are grown according to the skills and artistry of the Jabirean scientist that created them. The speed and ferocity of the Lions is nearly unmatched, and some even have strange powers granted by their alchemical birth.",
    stats: { movement: "8\"/Infantry", melee: "+1 DICE", ranged: "–", armor: 0, base: "50mm" },
    battlekit: "A Lion of Jabir can have Armour and/or a Wind Amulet from the Iron Sultanate Armoury Tables. They cannot have Shields or other Battlekit. Any number of Lions of Jabir can have the FEAR Keyword at a cost of +5 👑 each.",
    abilities: {
      abilityOne: "AGILE: Add +1 DICE to Risky Success Roll when a Lion of Jabir Climbs, Jumps, makes a Diving Charge, or takes a Dash ACTION.",
      abilityTwo: "ARTIFICIAL LIFE: Add -1 INJURY DICE to Injury Rolls for a Lion of Jabir.",
      abilityThree: "TEETH AND CLAWS: A Lion of Jabir can make a Melee Attack even though it does not have any Melee Weapons.",
      abilityFour: "PIN: Enemy models that are Down and mounted on a base of 40mm or less cannot stand if a Lion of Jabir is within 1\"."
    },
    keywords: ["SULTANATE", "ARTIFICIAL"],
    points: 60
  },
  {
    id: "janissary",
    name: "0-6 Janissaries",
    restrictions: "Up to 6 Janissaries can be included in a Warband.",
    info: "The Janissaries are the Sultanate’s elite warriors, raised from childhood in the arts of war. Captured during raids upon the desolate northern and eastern marches beyond the Iron Wall, they are subjected to rigorous martial training and indoctrination from an early age. On the battlefield, Janissaries excel at devastating countercharges, crushing the enemy’s elite formations and acting as the bodyguard for high-ranking individuals.",
    stats: { movement: "6\"/Infantry", melee: "+1 DICE", ranged: "+1 DICE", armor: 0, base: "32mm" },
    battlekit: "A Janissary can have any Battlekit from the Iron Sultanate Armoury Tables.",
    abilities: {
      abilityOne: "COUNTER-CHARGE: If the first ACTION a Janissary makes during their Activation is a Charge, add +1 DICE to Melee Attacks made by the Janissary for the rest of the Activation."
    },
    keywords: ["SULTANATE", "STRONG"],
    points: 55
  },
  {
    id: "brazen_bull",
    name: "0-1 Brazen Bull",
    restrictions: "Up to 1 Brazen Bull can be included in a Warband.",
    info: "A Brazen Bull is a monstrous being of immense power and vitality, capable of tearing even the bastard child of a demon clean in half. The Sultan’s armourers equip the Bulls with heavy artillery that even the superhuman Janissaries cannot lift, let alone use in battle: flame cannons, volley guns and holy blades blessed by the Word of the Great Protector.",
    stats: { movement: "6\"/Infantry", melee: "+2 DICE", ranged: "+0 DICE", armor: 0, base: "60mm" },
    battlekit: "A Brazen Bull can have Battlekit from the Iron Sultanate Armoury Tables. It may only have Weapons that have the HEAVY Keyword, and may not have a Shovel unless it is a Marid Shovel. No restrictions apply to any other types of Battlekit.",
    abilities: {
      abilityOne: "ARTIFICIAL LIFE: Add -1 INJURY DICE to Injury Rolls for a Brazen Bull.",
      abilityTwo: "TRAMPLE ACTION: A Brazen Bull can take a Trample ACTION. It can make a Melee Attack that must target an enemy model that is Down. A Trample Melee Attack does not use a Melee Weapon and has the IGNORE ARMOUR Keyword."
    },
    keywords: ["SULTANATE", "ARTIFICIAL", "FEAR", "STRONG", "TOUGH"],
    points: 100
  }
];

export default IronSultanate;
