import React, { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <header className="nav">
      <div className="nav-inner container">
        <div className="brand">
          <div className="logo-circle">S</div>
          <div className="brand-text">
            <span className="brand-name">Symbiotic</span>
            <small className="brand-sub">Hub</small>
          </div>
        </div>

        <nav className={`nav-links ${open ? "open" : ""}`}>
          <a href="#hero">Home</a>
          <a href="#features">Vaults</a>
          <a href="#flow">How it works</a>
          <a href="#playbook">Playbook</a>
          <a href="#faq">FAQ</a>
        </nav>

        <button
          aria-label="menu"
          className="nav-toggle"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="hamburger" />
        </button>
      </div>
    </header>
  );
}
