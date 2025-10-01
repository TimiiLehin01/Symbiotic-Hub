import React from "react";

const FEATURES = [
  {
    title: "Vaults",
    text: "Programmable pools that accept collateral, delegate to operators, and define slashing and reward rules.",
  },
  {
    title: "Operators",
    text: "Infrastructure providers who run validators and secure networks chosen by vaults and curators.",
  },
  {
    title: "Networks",
    text: "Protocols and appchains that opt into vault security instead of bootstrapping their own validator set.",
  },
];

export default function Features() {
  return (
    <section id="features" className="features">
      <h2 className="section-title">Core Concepts</h2>
      <div className="features-grid">
        {FEATURES.map((f) => (
          <article key={f.title} className="feature-card animated">
            <h3>{f.title}</h3>
            <p>{f.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
