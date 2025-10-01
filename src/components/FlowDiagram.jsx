import React from "react";

export default function FlowDiagram() {
  return (
    <section id="flow" className="flow-section">
      <h2 className="section-title">Assets Flow</h2>
      <p className="muted center">
        Visualizing how stakers → vaults → operators → networks connect
      </p>

      <div className="flow-wrapper" aria-hidden="false">
        <svg
          viewBox="0 0 900 200"
          className="flow-svg"
          role="img"
          aria-label="Flow diagram"
        >
          <defs>
            <linearGradient id="g1" x1="0" x2="1">
              <stop offset="0" stopColor="#1dbf73" />
              <stop offset="1" stopColor="#0794d0" />
            </linearGradient>
            <marker
              id="arrow"
              markerWidth="8"
              markerHeight="8"
              refX="6"
              refY="4"
              orient="auto"
            >
              <path d="M0,0 L8,4 L0,8 z" fill="#1dbf73" />
            </marker>
          </defs>

          {/* nodes */}
          <g className="node" id="stakers">
            <rect x="30" y="60" rx="12" ry="12" width="160" height="80" />
            <text x="110" y="110" textAnchor="middle" className="node-text">
              Stakers
            </text>
          </g>

          <g className="node" id="vaults">
            <rect x="250" y="40" rx="12" ry="12" width="160" height="120" />
            <text x="330" y="110" textAnchor="middle" className="node-text">
              Vaults
            </text>
          </g>

          <g className="node" id="operators">
            <rect x="480" y="60" rx="12" ry="12" width="180" height="80" />
            <text x="570" y="110" textAnchor="middle" className="node-text">
              Operators
            </text>
          </g>

          <g className="node" id="networks">
            <rect x="720" y="40" rx="12" ry="12" width="160" height="120" />
            <text x="800" y="110" textAnchor="middle" className="node-text">
              Networks
            </text>
          </g>

          {/* connecting paths with animated circle */}
          <path
            d="M190 100 C230 100 250 100 250 100"
            className="flow-path"
            stroke="url(#g1)"
            fill="none"
            strokeWidth="6"
            markerEnd="url(#arrow)"
          />
          <path
            d="M410 100 C460 100 480 100 480 100"
            className="flow-path"
            stroke="url(#g1)"
            fill="none"
            strokeWidth="6"
            markerEnd="url(#arrow)"
          />
          <path
            d="M660 100 C700 100 720 100 720 100"
            className="flow-path"
            stroke="url(#g1)"
            fill="none"
            strokeWidth="6"
            markerEnd="url(#arrow)"
          />

          {/* moving dots */}
          <circle className="dot d1" cx="60" cy="100" r="6" fill="#1dbf73" />
          <circle className="dot d2" cx="300" cy="80" r="6" fill="#1dbf73" />
          <circle className="dot d3" cx="520" cy="100" r="6" fill="#1dbf73" />
          <circle className="dot d4" cx="760" cy="80" r="6" fill="#1dbf73" />
        </svg>
      </div>
    </section>
  );
}
