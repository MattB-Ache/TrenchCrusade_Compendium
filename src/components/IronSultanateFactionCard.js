import React, { useState } from "react";
import IronSultanateFaction from "../components/IronSultanateFaction";

const IronSultanateFactionCard = () => {
  const [showEquipment, setShowEquipment] = useState(false);
  //const [showRanks, setShowRanks] = useState(false);

  return (
    <div className="max-w-3xl mx-auto p-6 bg-gray-900 text-white rounded-xl shadow-lg">
      
      {/* Titolo */}
      <h1 className="text-3xl font-bold mb-4">{IronSultanateFaction.name}</h1>
      
      {/* Descrizione */}
      <p className="mb-4">{IronSultanateFaction.description}</p>

      {/* Warband Points */}
      <p className="mb-4 font-semibold">
        Warband Points: {IronSultanateFaction.warbandPoints} 👑
      </p>

      {/* Regole di fazione */}
      <div className="mb-6">
        <h2 className="text-xl font-semibold mb-2">Faction Abilities</h2>
        <ul className="list-disc list-inside space-y-1">
          {IronSultanateFaction.factionRules.map((rule, index) => (
            <li key={index}>{rule}</li>
          ))}
        </ul>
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
              {IronSultanateFaction.equipment.map((item, index) => (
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

export default IronSultanateFactionCard;
