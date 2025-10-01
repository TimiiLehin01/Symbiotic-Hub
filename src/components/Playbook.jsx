import React from "react";

const STEPS = [
  {
    title: "Stake your tokens",
    text: "Deposit ETH or approved collateral into a vault.",
  },
  {
    title: "Choose a vault",
    text: "Pick a vault with risk/reward settings that fit your goals.",
  },
  {
    title: "Operators secure networks",
    text: "Operators run validators using the vault's collateral.",
  },
  {
    title: "Networks get security",
    text: "Appchains leverage the pooled security to operate safely.",
  },
];

export default function Playbook() {
  return (
    <section id="playbook" className="playbook">
      <h2 className="section-title">Playbook — Quick Start</h2>
      <div className="playbook-grid">
        {STEPS.map((s, i) => (
          <article key={i} className="play-step">
            <div className="stepnum">{i + 1}</div>
            <h4>{s.title}</h4>
            <p>{s.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
