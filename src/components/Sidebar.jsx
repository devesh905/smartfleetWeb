const NAV = [
  { icon: "dashboard", label: "Dashboard", section: "Overview", active: true },
  { icon: "drivers",   label: "Drivers",   section: "Overview", badge: 24 },
  { icon: "vehicles",  label: "Vehicles",  section: "Fleet",    badge: 38 },
  { icon: "tracking",  label: "Live Tracking", section: "Fleet" },
  { icon: "orders",    label: "Orders",    section: "Fleet",    badge: 12 },
  { icon: "settings",  label: "Settings",  section: "System" },
];

const SVG_ICONS = {
  dashboard: <><rect x="1" y="1" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.4"/><rect x="9" y="1" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.4"/><rect x="1" y="9" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.4"/><rect x="9" y="9" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.4"/></>,
  drivers:  <><circle cx="8" cy="6" r="3" stroke="currentColor" strokeWidth="1.4"/><path d="M3 14c0-2.76 2.24-5 5-5s5 2.24 5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></>,
  vehicles: <><rect x="1" y="6" width="10" height="6" rx="1" stroke="currentColor" strokeWidth="1.4"/><path d="M11 8h2l2 2v2h-4V8z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/></>,
  tracking: <><circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4"/><path d="M8 5v3l2 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></>,
  orders:   <path d="M2 4h12M4 8h8M6 12h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>,
  settings: <><circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.4"/><path d="M8 2v2M8 12v2M2 8h2M12 8h2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></>,
};

function NavIcon({ name }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ flexShrink: 0 }}>
      {SVG_ICONS[name]}
    </svg>
  );
}

export default function Sidebar() {
  const sections = [...new Set(NAV.map(n => n.section))];

  return (
    <aside className="sidebar">
      <div className="logo">
        <div className="logo-icon">
          <svg viewBox="0 0 18 18" fill="none" width="18" height="18">
            <circle cx="9" cy="9" r="3" fill="#0A0C0F"/>
            <path d="M9 2v2M9 14v2M2 9h2M14 9h2" stroke="#0A0C0F" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
        <span className="logo-text">Smart<span className="logo-accent">Fleet</span></span>
      </div>

      <nav className="nav">
        {sections.map(section => (
          <div key={section}>
            <div className="nav-section-label">{section}</div>
            {NAV.filter(n => n.section === section).map(item => (
              <div key={item.label} className={`nav-item ${item.active ? "nav-item--active" : ""}`}>
                <NavIcon name={item.icon} />
                {item.label}
                {item.badge && <span className="nav-badge">{item.badge}</span>}
              </div>
            ))}
          </div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="user-card">
          <div className="user-avatar">D</div>
          <div>
            <div className="user-name">Devesh</div>
            <div className="user-role">Fleet Admin</div>
          </div>
        </div>
      </div>
    </aside>
  );
}
