import React, { useState } from "react";
import TheCourtFaction from "../components/TheCourtFaction"; // path corretto
import TheCourt from "./TheCourt"; // lista unità con id, name, stats ecc.
import '../App.css';
import TheCourtFactionCard from "../components/TheCourtFactionCard";
import TheCourtLogo from '../assets/TheCourtLogo.png';

const TheCourtCards = () => {
  const [open, setOpen] = useState(false);
  const [showEquipment, setShowEquipment] = useState(false);

  return (
    <div className="cards-container">
      <div className="headingContainer">
        <img src={TheCourtLogo} alt="The Court logo" className="factionLogo" />
        <h1
          onClick={() => setOpen(!open)}
          className={`dropdown-title ${open ? 'open' : ''}`}
          aria-expanded={open}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setOpen(!open); }}
        >
          The Court Units
        </h1>
      </div>

      <div className={`allcardscontainer ${open ? 'open' : ''}`}>
        <TheCourtFactionCard />

        

        {/* Unit Cards */}
        {TheCourt.map(unit => (
          <div key={unit.id} className="scroll-container">
            <h2>{unit.name}</h2>
            <p className="points">Points: {unit.points}</p>
            {unit.restrictions && <p className="unitRestrictions">{unit.restrictions}</p>}
            {unit.info && <p className="unitInfo">{unit.info}</p>}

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
                {Object.values(unit.abilities).map((ability, idx) => (
                  <p key={idx}>{ability}</p>
                ))}
              </div>
            )}

            {unit.weapons && (
              <div className="unitWeapons">
                <h3>Weapons</h3>
                <ul>
                  {unit.weapons.map((weapon, idx) => (
                    <li key={idx}>
                      {weapon.name} – {weapon.type} {weapon.range ? `(${weapon.range})` : ""} {weapon.keywords ? `Keywords: ${weapon.keywords.join(", ")}` : ""} {weapon.special ? `• ${weapon.special}` : ""}
                    </li>
                  ))}
                </ul>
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

export default TheCourtCards;
