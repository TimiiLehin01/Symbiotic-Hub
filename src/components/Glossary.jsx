import React, { useState } from "react";

const TERMS = [
  {
    term: "Staker",
    def: "A participant who locks tokens in vaults to earn rewards.",
  },
  {
    term: "Vault",
    def: "A smart contract pool that manages collateral, delegation, and slashing settings.",
  },
  {
    term: "Operator",
    def: "Entity that runs validators and secures networks.",
  },
  {
    term: "Resolver",
    def: "An arbiter or contract that vets slashing requests.",
  },
  {
    term: "Collateral",
    def: "Token types accepted by vaults (ETH, LSTs, ERC20s).",
  },
];

export default function Glossary() {
  const [query, setQuery] = useState("");
  const list = TERMS.filter(
    (t) =>
      t.term.toLowerCase().includes(query.toLowerCase()) ||
      t.def.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <section className="glossary">
      <h2 className="section-title">Glossary</h2>
      <input
        className="gloss-search"
        placeholder="Search terms..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <ul className="gloss-list">
        {list.map((t, i) => (
          <li key={i}>
            <strong>{t.term}</strong>: <span>{t.def}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}
