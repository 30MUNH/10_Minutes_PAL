import React from 'react';
import { NavLink } from 'react-router-dom';

const navItems = [
  { path: '/', label: 'Overview & Portal', section: 'Main' },
  { path: '/current-funnel', label: 'Current Funnel', section: 'Main' },
  { path: '/first-run', label: '1. Select Outcome', section: 'Golden Path' },
  { path: '/first-run/input', label: '2. Provide Input', section: 'Golden Path' },
  { path: '/first-run/execute', label: '3. Multi-Agent Run', section: 'Golden Path' },
  { path: '/first-run/result', label: '4. View Deliverable', section: 'Golden Path' },
  { path: '/first-run/workflow', label: '5. Workflow Canvas', section: 'Golden Path' },
  { path: '/activation', label: 'Activation (PFV10)', section: 'Analytics' },
  { path: '/experiments', label: 'A/B Experiments', section: 'Analytics' },
  { path: '/docs', label: 'Documentation Map', section: 'Meta' },
];

export const Navigation: React.FC = () => {
  return (
    <aside className="pal-sidebar">
      <div>
        {/* Workspace Switcher */}
        <div className="pal-workspace-selector">
          <div className="pal-logo-avatar">mp</div>
          <span className="pal-workspace-name">Default</span>
          <span style={{ fontSize: '12px', color: 'var(--color-text-muted)' }}>↕</span>
        </div>

        {/* Nav Sections */}
        <div className="pal-nav-section">
          <div className="pal-nav-header">Prototype Nav</div>
          {navItems.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.path === '/'}
              className={({ isActive }) => `pal-nav-item ${isActive ? 'active' : ''}`}
            >
              <span className="pal-nav-icon">
                {item.section === 'Golden Path' ? '⚡' : item.section === 'Analytics' ? '📊' : '📁'}
              </span>
              <span className="pal-nav-text">{item.label}</span>
            </NavLink>
          ))}
        </div>
      </div>

      {/* Sidebar Footer */}
      <div className="pal-sidebar-footer">
        <button className="btn-upgrade-workspace">
          <span>⚡</span>
          <span className="btn-upgrade-text">Upgrade Workspace</span>
        </button>
        <div className="pal-user-profile">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div className="pal-user-avatar">N</div>
            <div style={{ fontSize: '13px', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '130px' }}>
              Case Study User
            </div>
          </div>
          <span style={{ cursor: 'pointer', fontSize: '14px' }}>🌙</span>
        </div>
      </div>
    </aside>
  );
};
