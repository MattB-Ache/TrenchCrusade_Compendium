import React, { useState } from "react";
import TheCourtFaction from "../components/TheCourtFaction"; // Assumi il path corretto

const TheCourtFactionCard = () => {
  const [showEquipment, setShowEquipment] = useState(false);

  return (
    <div className="max-w-3xl mx-auto p-6 bg-gray-900 text-white rounded-xl shadow-lg">
      {/* Titolo della fazione */}
      <h1 className="text-3xl font-bold mb-4">{TheCourtFaction.name}</h1>
      
      {/* Descrizione */}
      <p className="mb-4">{TheCourtFaction.description}</p>

      {/* Warband points */}
      <p className="mb-4 font-semibold">
        Warband Points: {TheCourtFaction.warbandPoints} 👑
      </p>

      {/* Abilità speciali */}
      <div className="mb-4">
        <h2 className="text-xl font-semibold mb-2">Faction Abilities</h2>
        <ul className="list-disc list-inside">
          {TheCourtFaction.factionRules.map((rule, index) => (
            <li key={index}>{rule}</li>
          ))}
        </ul>
      </div>

      {/* Toggle lista equipaggiamenti */}
      <div>
        <button
          onClick={() => setShowEquipment(!showEquipment)}
          className="mb-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded transition-colors"
        >
          {showEquipment ? "Hide Equipment" : "Show Equipment"}
        </button>

        {showEquipment && (
          <div className="mt-2 max-h-96 overflow-y-auto">
            <h2 className="text-xl font-semibold mb-2">Equipment Options</h2>
            <ul className="list-disc list-inside space-y-1">
              {TheCourtFaction.equipment.map((item, index) => (
                <li key={index}>
                  {item.name} – {item.cost} 👑
                  {item.limit ? `, Limit: ${item.limit}` : ""}
                  {item.note ? ` (${item.note})` : ""}
                </li>
              ))}
            </ul>

            {/* Goetic Powers */}
            {TheCourtFaction.goeticPowers && (
              <div className="mt-4">
                <h2 className="text-xl font-semibold mb-2">Goetic Powers</h2>
                {Object.entries(TheCourtFaction.goeticPowers).map(([category, powers]) => (
                  <div key={category} className="mb-2">
                    <h3 className="font-semibold capitalize">{category.replace(/([A-Z])/g, ' $1')}</h3>
                    <ul className="list-disc list-inside ml-4">
                      {powers.map((power, idx) => (
                        <li key={idx}>
                          {power.name} – {power.cost} 👑 {power.type} {power.limit ? `(Limit: ${power.limit})` : ""} {power.note ? `(${power.note})` : ""}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default TheCourtFactionCard;
