import React from "react"
import Header from "./components/Header";
import BlackGrailCards from "./components/BlackGrailCards";
import NewAntiochCards from "./components/NewAntiochCards";
import TrenchPilgrimsCards from "./components/TrenchPilgrimsCards";
import IronSultanateCards from "./components/IronSultanateCards";
import HereticLegionCards from "./components/HereticLegionCards";
import TheCourtCards from "./components/TheCourtCards";
import ResourcesDownload from "./components/ResourcesDownload";


import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      
      <div className="factionsCardsContainer">
      <NewAntiochCards />
      <TrenchPilgrimsCards/>
      <IronSultanateCards/>
      <HereticLegionCards/>
      <BlackGrailCards />
      <TheCourtCards/>

      <ResourcesDownload/>
      </div>
    </div>
  );
}

export default App;
