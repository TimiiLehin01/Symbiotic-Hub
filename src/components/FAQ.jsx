import React, { useState } from "react";

const FAQS = [
  {
    q: "What is Universal Staking?",
    a: "A way to reuse staked assets across multiple networks to increase capital efficiency.",
  },
  {
    q: "Can my assets be slashed?",
    a: "Yes — slashing depends on the vault's rules and operators' behavior. Vaults use resolvers and safety modules to limit risk.",
  },
  {
    q: "Who can run an operator?",
    a: "Any qualified infra team or validator that meets the operator requirements can register and be selected by vaults.",
  },
];

export default function FAQ() {
  const [open, setOpen] = useState(null);
  return (
    <section id="faq" className="faq">
      <h2 className="section-title">FAQ</h2>
      <div className="faq-grid">
        {FAQS.map((f, i) => (
          <div key={i} className="faq-item">
            <button
              className="faq-q"
              onClick={() => setOpen(open === i ? null : i)}
            >
              {f.q}
              <span className="faq-toggle">{open === i ? "−" : "+"}</span>
            </button>
            {open === i && <div className="faq-a">{f.a}</div>}
          </div>
        ))}
      </div>
    </section>
  );
}
