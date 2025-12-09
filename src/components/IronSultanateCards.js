import React, { useState } from "react";
import IronSultanateFaction from "../components/IronSultanateFaction"; // info generali fazione
import IronSultanateUnits from "../components/IronSultanate"; // lista unità con id, name, stats ecc.
import '../App.css';
import IronSultanateFactionCard from "../components/IronSultanateFactionCard";
import IronSultanateLogo from '../assets/Iron_Sultanate_Logo.png';

const IronSultanateCards = () => {
  const [open, setOpen] = useState(false);
  const [showEquipment, setShowEquipment] = useState(false);

  return (
    <div className="cards-container">
      <div className="headingContainer">
        <img src={IronSultanateLogo} alt="Iron Sultanate logo" className="factionLogo" />
        <h1
          onClick={() => setOpen(!open)}
          className={`dropdown-title ${open ? 'open' : ''}`}
          aria-expanded={open}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setOpen(!open); }}
        >
          Iron Sultanate Units
        </h1>
      </div>

      <div className={`allcardscontainer ${open ? 'open' : ''}`}>
        <IronSultanateFactionCard />


        {/* Unit Cards */}
        {IronSultanateUnits.map(unit => (
          <div key={unit.id} className="scroll-container">
            <h2>{unit.name}</h2>
            <p className="points">Points: {unit.points}</p>
            <p className="unitRestrictions">{unit.restrictions}</p>
            <p className="unitInfo">{unit.info}</p>

            <div className="stat-section">
              <p>Stats:</p>
              <div className="stat-div">
                <div className="stat-title">MOV<p>{unit.stats.movement}</p></div>
                <div className="stat-title">MELEE<p>{unit.stats.melee}</p></div>
                <div className="stat-title">RANGED<p>{unit.stats.ranged}</p></div>
                <div className="stat-title">ARMOR<p>{unit.stats.armor}</p></div>
                <div className="stat-title">BASE<p>{unit.stats.base}</p></div>
              </div>
            </div>

            <p className="unitInfo">BATTLEKIT: {unit.battlekit}</p>

            {unit.abilities && (
              <div className="unitAbilities">
                {unit.abilities.abilityOne && <p>{unit.abilities.abilityOne}</p>}
                {unit.abilities.abilityTwo && <p>{unit.abilities.abilityTwo}</p>}
                {unit.abilities.abilityThree && <p>{unit.abilities.abilityThree}</p>}
              </div>
            )}

            <div>
              <p>KEYWORDS: {unit.keywords.join(", ")}</p>
            </div>
          </div>
        ))}

      </div>
    </div>
  );
};

export default IronSultanateCards;
