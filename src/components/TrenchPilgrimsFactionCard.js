import React, { useState } from "react";
import TrenchPilgrimsFaction from "../components/TrenchPilgrimsFaction"; // Assumi il path corretto

const TrenchPilgrimsFactionCard = () => {
  const [showEquipment, setShowEquipment] = useState(false);

  return (
    <div className="max-w-3xl mx-auto p-6 bg-gray-900 text-white rounded-xl shadow-lg">
      {/* Titolo della fazione */}
      <h1 className="text-3xl font-bold mb-4">{TrenchPilgrimsFaction.name}</h1>
      
      {/* Descrizione */}
      <p className="mb-4">{TrenchPilgrimsFaction.description}</p>

      {/* Warband points */}
      <p className="mb-4 font-semibold">
        Warband Points: {TrenchPilgrimsFaction.warbandPoints} 👑
      </p>

      {/* Abilità speciali */}
      <div className="mb-4">
        <h2 className="text-xl font-semibold mb-2">Faction Abilities</h2>
        <ul className="list-disc list-inside">
          {TrenchPilgrimsFaction.factionRules.map((rule, index) => (
            <li key={index}>{rule}</li>
          ))}
        </ul>
      </div>

      {/* Toggle lista equipaggiamenti */}
      <div>
        <button
          onClick={() => setShowEquipment(!showEquipment)}
          className="gothicButton"
        >
          {showEquipment ? "Hide Equipment" : "Show Equipment"}
        </button>

        {showEquipment && (
          <div className="mt-2 max-h-96 overflow-y-auto">
            <h2 className="text-xl font-semibold mb-2">Equipment Options</h2>
            <ul className="list-disc list-inside space-y-1">
              {TrenchPilgrimsFaction.equipment.map((item, index) => (
                <li key={index}>
                  {item.name} – {item.cost} 👑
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

export default TrenchPilgrimsFactionCard;
