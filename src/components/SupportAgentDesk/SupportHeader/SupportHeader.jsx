import React from 'react';

export default function SupportHeader({ openCount, inProgressCount, escalatedCount, resolvedToday }) {
  return (
    <div className="hero-panel">
      <div className="hero-box glass-card">
        <div className="hero-title">Support operations workspace</div>
        <div className="hero-copy">A cleaner queue for agents with ticket metadata, SLA visibility, search, macros, and context-rich conversations.</div>
        <div className="metric-pill-row">
          <span className="metric-pill">Median response 6m</span>
          <span className="metric-pill">Backlog healthy</span>
          <span className="metric-pill">CSAT 4.6/5</span>
        </div>
        <div className="quick-actions">
          <button className="quick-action">Macros</button>
          <button className="quick-action">SLA rules</button>
        </div>
      </div>
      <div className="hero-box glass-card">
        <div style={{ fontSize: '12px', color: 'var(--color-text-muted)', marginBottom: '10px' }}>Agent health</div>
        <div className="split-stats">
          <div className="split-stat"><div className="label">Open</div><div className="val">{openCount}</div></div>
          <div className="split-stat"><div className="label">Escalated</div><div className="val">{escalatedCount}</div></div>
          <div className="split-stat"><div className="label">Resolved today</div><div className="val">{resolvedToday}</div></div>
        </div>
      </div>
    </div>
  );
}
