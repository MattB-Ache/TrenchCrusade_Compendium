import React, { useState } from "react";
import BlackGrailFaction from "../components/BlackGrailFaction";

const BlackGrailFactionCard = () => {
  const [showEquipment, setShowEquipment] = useState(false);
  const [showRanks, setShowRanks] = useState(false);

  return (
    <div className="max-w-3xl mx-auto p-6 bg-gray-900 text-white rounded-xl shadow-lg">
      
      {/* Titolo */}
      <h1 className="text-3xl font-bold mb-4">{BlackGrailFaction.name}</h1>
      
      {/* Descrizione */}
      <p className="mb-4">{BlackGrailFaction.description}</p>

      {/* Warband Points */}
      <p className="mb-4 font-semibold">
        Warband Points: {BlackGrailFaction.warbandPoints} 👑
      </p>

      {/* Regole di fazione */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Faction Abilities</h2>
        <ul className="list-disc list-inside space-y-1">
          {BlackGrailFaction.factionRules.map((rule, index) => (
            <li key={index}>{rule}</li>
          ))}
        </ul>
      </div>

      {/* PLAGUE KNIGHT RANKS */}
      <div className="mb-6">
        <button
          onClick={() => setShowRanks(!showRanks)}
          className="gothicButton"
        >
          {showRanks ? "Hide Plague Knight Ranks" : "Show Plague Knight Ranks"}
        </button>

        {showRanks && (
          <div className="mt-2 bg-gray-800 p-4 rounded-lg max-h-72 overflow-y-auto">
            <h2 className="text-xl font-semibold mb-3">Plague Knight Ranks</h2>
            <ul className="list-disc list-inside space-y-2">
              {BlackGrailFaction.plagueKnightRanks.map((rank, index) => (
                <li key={index}>
                  <span className="font-bold">{rank.name}</span> – {rank.cost} 👑
                  {rank.limit ? `, Limit: ${rank.limit}` : ""}
                  <br />
                  <span className="text-gray-300 text-sm">{rank.effect}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* EQUIPAGGIAMENTO / ARMOURY */}
      <div>
        <button
          onClick={() => setShowEquipment(!showEquipment)}
          className="gothicButton"
        >
          {showEquipment ? "Hide Equipment" : "Show Equipment"}
        </button>

        {showEquipment && (
          <div className="mt-2 bg-gray-800 p-4 rounded-lg max-h-96 overflow-y-auto">
            <h2 className="text-xl font-semibold mb-3">Equipment Options</h2>
            <ul className="list-disc list-inside space-y-1">
              {BlackGrailFaction.equipment.map((item, index) => (
                <li key={index}>
                  <span className="font-bold">{item.name}</span> – {item.cost} 👑
                  {item.limit ? `, Limit: ${item.limit}` : ""}
                  {item.note ? ` (${item.note})` : ""}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

    </div>
  );
};

export default BlackGrailFactionCard;
