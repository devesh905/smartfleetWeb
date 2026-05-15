// ─── STATCARD COMPONENT ───────────────────────────────────────────────────────
// CONCEPT: Props destructuring — parent se aane wale values seedha naam se lo
// CONCEPT: Conditional rendering — trend ke basis pe alag style

const ICONS = {
  vehicle: (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <rect x="1" y="6" width="10" height="6" rx="1" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M11 8h2l2 2v2h-4V8z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
      <circle cx="4" cy="13" r="1.2" stroke="currentColor" strokeWidth="1.2"/>
      <circle cx="11" cy="13" r="1.2" stroke="currentColor" strokeWidth="1.2"/>
    </svg>
  ),
  clock: (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4"/>
      <path d="M8 5v3l2 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round"/>
    </svg>
  ),
  chart: (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path d="M2 12l4-4 3 3 5-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  ),
  alert: (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
      <path d="M8 3v6M8 11v1.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeWidth="1.4"/>
    </svg>
  ),
};

// Props: label, value, sub, trend ("up"/"down"), accent (hex color), icon
export default function StatCard({ label, value, sub, trend, accent, icon }) {
  return (
    <div className="stat-card" style={{ "--card-accent": accent }}>
      {/* Accent top bar is via CSS ::before using --card-accent variable */}
      <div className="stat-label" style={{ color: accent }}>
        <span style={{ color: accent }}>{ICONS[icon]}</span>
        {label}
      </div>

      {/* CONCEPT: value can be number or string — JS handles both */}
      <div className="stat-value" style={{ color: trend === "down" ? accent : "white" }}>
        {value}
      </div>

      {/* CONCEPT: Conditional class name based on prop */}
      <div className="stat-sub">
        <span className={`stat-change ${trend}`}>
          {trend === "up" ? "↑" : "↓"} {sub.split(" ")[0]}
        </span>
        {/* Rest of the sub text after first word */}
        {" " + sub.split(" ").slice(1).join(" ")}
      </div>
    </div>
  );
}
