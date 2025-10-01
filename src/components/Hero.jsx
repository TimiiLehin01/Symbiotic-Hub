import React from "react";

export default function Hero() {
  return (
    <section id="hero" className="hero">
      <div className="container hero-inner">
        <div className="hero-text">
          <h1 className="title">Shared Security. Infinite Possibilities.</h1>
          <p className="lead">
            Learn how Symbiotic connects stakers, vaults, operators and networks
            so capital works harder and systems launch faster.
          </p>
          <div className="hero-cta">
            <a className="btn primary" href="#flow">
              See The Flow
            </a>
            <a className="btn ghost" href="#playbook">
              Start The Playbook
            </a>
          </div>
        </div>

        <div className="hero-card">
          <div className="card-inner">
            <h3>Vault Explorer (demo)</h3>
            <p className="muted">Simulate a vault and see how assets flow.</p>
            <div className="stat-row">
              <div className="stat">
                <div className="stat-value">4.8%</div>
                <div className="stat-label">Demo APY</div>
              </div>
              <div className="stat">
                <div className="stat-value">120M</div>
                <div className="stat-label">Demo TVL</div>
              </div>
            </div>
            <small className="muted">
              Replace with live data for production
            </small>
          </div>
        </div>
      </div>
    </section>
  );
}
