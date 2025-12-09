import React, { useState } from "react";
import TrenchPilgrimsFaction from "../components/TrenchPilgrimsFaction"; // path corretto
import TrenchPilgrims from "../components/TrenchPilgrims"; // lista unità con id, name, stats ecc.
import '../App.css';
import TrenchPilgrimsFactionCard from "../components/TrenchPilgrimsFactionCard";
import TrenchPilgrimsLogo from '../assets/Trench_Pilgrims_Logo.png';

const TrenchPilgrimsCards = () => {
  const [open, setOpen] = useState(false);
  

  return (
    <div className="cards-container">
      <div className="headingContainer">
        <img src={TrenchPilgrimsLogo} alt="Trench Pilgrims logo" className="factionLogo" />
        <h1
          onClick={() => setOpen(!open)}
          className={`dropdown-title ${open ? 'open' : ''}`}
          aria-expanded={open}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setOpen(!open); }}
        >
          Trench Pilgrims Units
        </h1>
      </div>

      <div className={`allcardscontainer ${open ? 'open' : ''}`}>
        <TrenchPilgrimsFactionCard />
       

        {/* Unit Cards */}
        {TrenchPilgrims.map(unit => (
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
              <p>KEYWORDS: {unit.keywords}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TrenchPilgrimsCards;
