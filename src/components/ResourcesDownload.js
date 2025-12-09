import React from "react";
import digitalImg from "../assets/TC_DigitalRulebook.jpg";
import skirmishImg from "../assets/warbands.jpg";

export default function ResourcesDownload() {
  return (
    <div className="downloadableContent">

      <a href="/resources/Warbands-of-Trench-Crusade.pdf" download>
        <img
          src={digitalImg}
          alt="Digital Rulebook"
          className="rulesBook"
        />
      </a>

      <a href="/resources/TC_SkirmishRules.pdf" download>
        <img
          src={skirmishImg}
          alt="Skirmish Rules"
          className="rulesBook"
        />
      </a>

    </div>
  );
}
