import React from "react";
import HeaderLogo from '../assets/TC-logo.png';

export default function Header() {
  return (
    <header className="header">
      <img src={HeaderLogo} alt="Trench Crusade Logo" className="logo" />
    </header>
  );
}
