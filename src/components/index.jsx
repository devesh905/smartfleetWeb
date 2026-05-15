// ─── SIDEBAR ─────────────────────────────────────────────────────────────────
// CONCEPT: Static component — no state, just layout

const NAV_ITEMS = [
  { icon: "dashboard", label: "Dashboard", active: true },
  { icon: "drivers", label: "Drivers", badge: 24 },
  { icon: "vehicles", label: "Vehicles", badge: 38 },
  { icon: "tracking", label: "Live Tracking" },
  { icon: "orders", label: "Orders", badge: 12 },
  { icon: "settings", label: "Settings" },
];

function NavIcon({ name }) {
  const icons = {
    dashboard: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="1" y="1" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.4"/><rect x="9" y="1" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.4"/><rect x="1" y="9" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.4"/><rect x="9" y="9" width="6" height="6" rx="1.5" stroke="currentColor" strokeWidth="1.4"/></svg>,
    drivers: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="6" r="3" stroke="currentColor" strokeWidth="1.4"/><path d="M3 14c0-2.76 2.24-5 5-5s5 2.24 5 5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
    vehicles: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><rect x="1" y="6" width="10" height="6" rx="1" stroke="currentColor" strokeWidth="1.4"/><path d="M11 8h2l2 2v2h-4V8z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/></svg>,
    tracking: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4"/><path d="M8 5v3l2 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
    orders: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M2 4h12M4 8h8M6 12h4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
    settings: <svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="2" stroke="currentColor" strokeWidth="1.4"/><path d="M8 2v2M8 12v2M2 8h2M12 8h2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></svg>,
  };
  return icons[name] || null;
}

export function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="logo">
        <div className="logo-icon">
          <svg viewBox="0 0 18 18" fill="none" width="18" height="18">
            <circle cx="9" cy="9" r="3" fill="#0A0C0F"/>
            <path d="M9 2L9 4M9 14L9 16M2 9L4 9M14 9L16 9" stroke="#0A0C0F" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </div>
        <span className="logo-text">Smart<span className="logo-accent">Fleet</span></span>
      </div>

      <nav className="nav">
        <div className="nav-section-label">Overview</div>
        {NAV_ITEMS.slice(0, 2).map(item => (
          <div key={item.label} className={`nav-item ${item.active ? "nav-item--active" : ""}`}>
            <NavIcon name={item.icon} />
            {item.label}
            {item.badge && <span className="nav-badge">{item.badge}</span>}
          </div>
        ))}

        <div className="nav-section-label">Fleet</div>
        {NAV_ITEMS.slice(2, 5).map(item => (
          <div key={item.label} className={`nav-item ${item.active ? "nav-item--active" : ""}`}>
            <NavIcon name={item.icon} />
            {item.label}
            {item.badge && <span className="nav-badge">{item.badge}</span>}
          </div>
        ))}

        <div className="nav-section-label">System</div>
        {NAV_ITEMS.slice(5).map(item => (
          <div key={item.label} className="nav-item">
            <NavIcon name={item.icon} />
            {item.label}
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


// ─── TOPBAR ───────────────────────────────────────────────────────────────────
// CONCEPT: Receiving and using callbacks from parent
export function Topbar({ isLive, onToggleLive }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <span className="topbar-title">Fleet Overview</span>
        <span className="topbar-sub">Friday, 15 May 2026 — IST</span>
      </div>
      <div className="topbar-right">
        {/* CONCEPT: Conditional rendering with ternary */}
        <div
          className={`live-badge ${isLive ? "live-badge--on" : "live-badge--off"}`}
          onClick={onToggleLive}
          style={{ cursor: "pointer" }}
          title="Click to toggle live updates"
        >
          <div className={`live-dot ${isLive ? "live-dot--pulse" : ""}`}></div>
          {isLive ? "LIVE" : "PAUSED"}
        </div>
      </div>
    </header>
  );
}


// ─── MAP PANEL ────────────────────────────────────────────────────────────────
// Fake map with positioned vehicle dots
// Real mein: Leaflet.js / Google Maps + SignalR se coordinates update honge

const MAP_POSITIONS = {
  "TRK-001": { left: "30%", top: "35%" },
  "TRK-007": { left: "55%", top: "60%" },
  "TRK-004": { left: "45%", top: "45%" },
  "TRK-012": { left: "70%", top: "28%" },
  "TRK-022": { left: "63%", top: "85%" },
  "TRK-011": { left: "80%", top: "72%" },
};

export function MapPanel({ vehicles }) {
  return (
    <div className="panel map-panel">
      <div className="panel-header">
        <span className="panel-title">
          <span className="dot dot--green"></span>
          Live Map
        </span>
        <span className="panel-action">Full screen →</span>
      </div>
      <div className="map-body">
        <div className="map-grid"></div>

        {/* Road lines (static decorative) */}
        <div className="road" style={{ left: 0, top: "40%", right: 0, height: 1 }}></div>
        <div className="road" style={{ left: 0, top: "70%", right: 0, height: 1 }}></div>
        <div className="road" style={{ left: "25%", top: 0, bottom: 0, width: 1 }}></div>
        <div className="road" style={{ left: "60%", top: 0, bottom: 0, width: 1 }}></div>

        {/* CONCEPT: .map() on vehicles to render dots */}
        {vehicles.map((v) => {
          const pos = MAP_POSITIONS[v.id];
          if (!pos) return null;
          return (
            <div
              key={v.id}
              className={`vehicle-dot vehicle-dot--${v.status}`}
              style={{ left: pos.left, top: pos.top }}
              title={v.id}
            ></div>
          );
        })}

        <div className="map-legend">
          <div className="legend-item"><div className="legend-dot" style={{ background: "#00E5A0" }}></div>Active</div>
          <div className="legend-item"><div className="legend-dot" style={{ background: "#F5A623" }}></div>Idle</div>
          <div className="legend-item"><div className="legend-dot" style={{ background: "#5A6370" }}></div>Offline</div>
        </div>
      </div>
    </div>
  );
}


// ─── ACTIVITY FEED ────────────────────────────────────────────────────────────
const ACTIVITY_ICONS = {
  success: { bg: "rgba(0,229,160,0.1)", color: "#00E5A0", path: <path d="M3 8l4 4 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/> },
  error:   { bg: "rgba(255,68,68,0.1)", color: "#FF4444", path: <><path d="M8 4v5M8 11v1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/><circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.3"/></> },
  warning: { bg: "rgba(245,166,35,0.1)", color: "#F5A623", path: <><circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.3"/><path d="M8 5v3l2 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></> },
  info:    { bg: "rgba(124,110,245,0.1)", color: "#7C6EF5", path: <><circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.3"/><path d="M8 6v4M8 11v.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/></> },
};

export function ActivityFeed({ activities }) {
  return (
    <div className="panel">
      <div className="panel-header">
        <span className="panel-title">
          <span className="dot" style={{ background: "#7C6EF5" }}></span>
          Recent Activity
        </span>
        <span className="panel-action">See all</span>
      </div>
      <div>
        {activities.map((item) => {
          const cfg = ACTIVITY_ICONS[item.type];
          return (
            <div key={item.id} className="activity-item">
              <div className="activity-icon" style={{ background: cfg.bg, color: cfg.color }}>
                <svg width="14" height="14" viewBox="0 0 16 16" fill="none">{cfg.path}</svg>
              </div>
              <div>
                <div className="activity-text">{item.text}</div>
                <div className="activity-time">{item.time}</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}


// ─── DELIVERY CHART ───────────────────────────────────────────────────────────
// CONCEPT: Derived values — calculate max from data for bar heights
export function DeliveryChart({ data }) {
  const max = Math.max(...data.map(d => d.count)); // spread + Math.max

  return (
    <div className="panel">
      <div className="panel-header">
        <span className="panel-title">
          <span className="dot dot--amber"></span>
          Deliveries — Last 7 Days
        </span>
      </div>
      <div className="chart-area">
        <div className="chart-today-val">{data[data.length - 1].count}</div>
        <div className="chart-today-label">today so far</div>

        <div className="chart-bars">
          {data.map((d) => (
            <div
              key={d.day}
              className={`chart-bar ${d.isToday ? "chart-bar--today" : ""}`}
              style={{ height: `${(d.count / max) * 100}%` }}
              title={`${d.day}: ${d.count}`}
            ></div>
          ))}
        </div>

        <div className="chart-labels">
          {data.map((d) => (
            <span key={d.day} className={`chart-label ${d.isToday ? "chart-label--today" : ""}`}>
              {d.day}
            </span>
          ))}
        </div>
      </div>

      <div className="chart-stats">
        <div className="chart-stat">
          <div className="chart-stat-label">AVG / DAY</div>
          <div className="chart-stat-value">{Math.round(data.reduce((s, d) => s + d.count, 0) / data.length)}</div>
        </div>
        <div className="chart-stat">
          <div className="chart-stat-label">ON-TIME %</div>
          <div className="chart-stat-value" style={{ color: "#00E5A0" }}>94%</div>
        </div>
        <div className="chart-stat">
          <div className="chart-stat-label">DELAYED</div>
          <div className="chart-stat-value" style={{ color: "#F5A623" }}>8</div>
        </div>
      </div>
    </div>
  );
}
