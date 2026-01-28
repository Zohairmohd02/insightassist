import React from 'react'

export default function Navbar({ currentMode, toggleMode }) {
  return (
    <div className="navbar">
      <div className="navbar-brand">
        <span>🤖</span>
        <span>InsightAssist AI</span>
      </div>
      <div className="navbar-actions">
        <div className="mode-badge" id="modeBadge">{currentMode === 'admin' ? 'Admin Mode' : 'Customer Mode'}</div>
        <button className="btn btn-primary" onClick={toggleMode}>Switch Mode</button>
      </div>
    </div>
  )
}
