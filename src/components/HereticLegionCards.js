import React, { useState } from "react";
import HereticLegion from "../components/HereticLegion";
import '../App.css';
import HereticLegionFactionCard from "./HereticLegionFactionCard";
import HereticLogo from '../assets/HereticLegionLogo.png';

const HereticLegionCards = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="cards-container">
      {/* Header Fazione */}
      <div className="headingContainer">
        <img
          src={HereticLogo}
          alt="Heretic Legions Logo"
          className="factionLogo"
        />
        <h1
          onClick={() => setOpen(!open)}
          className={`dropdown-title ${open ? 'open' : ''}`}
          aria-expanded={open}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setOpen(!open); }}
        >
          Heretic Legions Units
        </h1>
      </div>

      {/* Contenuto */}
      <div className={`allcardscontainer ${open ? 'open' : ''}`}>
        {/* Faction Card */}
        <HereticLegionFactionCard />

        {/* Lista Unit */}
        {HereticLegion.map(unit => (
          <div key={unit.id} className="scroll-container">
            <h2>{unit.name}</h2>
            <p className="points">Points: {unit.points} 👑</p>
            <p className="unitRestrictions">{unit.restrictions}</p>
            <p className="unitInfo">{unit.info}</p>

            {/* Statistiche */}
            <div className="stat-section">
              <p>Stats:</p>
              <div className="stat-div">
                <div className="stat-title">
                  MOV<p>{unit.stats.movement}</p>
                </div>
                <div className="stat-title">
                  MELEE<p>{unit.stats.melee}</p>
                </div>
                <div className="stat-title">
                  RANGED<p>{unit.stats.ranged}</p>
                </div>
                <div className="stat-title">
                  ARMOR<p>{unit.stats.armor}</p>
                </div>
                <div className="stat-title">
                  BASE<p>{unit.stats.base}</p>
                </div>
              </div>
            </div>

            {/* Battlekit */}
            <p className="unitInfo">
              BATTLEKIT: {unit.battlekit || "Any from Armoury"}
            </p>

            {/* Abilità */}
            {unit.abilities && Object.keys(unit.abilities).length > 0 && (
              <div className="unitAbilities">
                {Object.values(unit.abilities).map((ability, index) => (
                  <p key={index}>{ability}</p>
                ))}
              </div>
            )}

            {/* Keywords */}
            <div>
              <p>KEYWORDS: {unit.keywords.join(", ")}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HereticLegionCards;
