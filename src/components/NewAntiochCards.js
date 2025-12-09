import React, { useState } from "react";
import NewAntioch from "./NewAntioch";
import '../App.css';
import NewAntiochFactionCard from "./NewAntiochFactionCard";
import NewAntiochLogo from '../assets/NewAntiochLogo.png';

const NewAntiochCards = () => {
const [open, setOpen] = useState(false);


return (
<div className="cards-container">
<div className="headingContainer">
<img src={NewAntiochLogo} alt="bg logo" className="factionLogo" />
<h1
onClick={() => setOpen(!open)}
className={`dropdown-title ${open ? 'open' : ''}`}
aria-expanded={open}
role="button"
tabIndex={0}
onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setOpen(!open); }}
>
New Antioch Units
</h1>
</div>



<div className={`allcardscontainer ${open ? 'open' : ''}`}>
    <NewAntiochFactionCard/>
{NewAntioch.map(unit => (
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
<p>KEYWORDS {unit.keywords}</p>
</div>
</div>
))}
</div>
</div>
);
};

export default NewAntiochCards;