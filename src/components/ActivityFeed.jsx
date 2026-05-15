const CFG = {
  success: { bg: "rgba(0,229,160,0.1)", color: "#00E5A0", d: "M3 8l4 4 7-7" },
  error:   { bg: "rgba(255,68,68,0.1)", color: "#FF4444", d: "M5 5l6 6M11 5l-6 6" },
  warning: { bg: "rgba(245,166,35,0.1)", color: "#F5A623", d: "M8 5v4M8 10.5v.5" },
  info:    { bg: "rgba(124,110,245,0.1)", color: "#7C6EF5", d: "M8 7v4M8 5.5v.5" },
};

export default function ActivityFeed({ activities }) {
  return (
    <div className="panel">
      <div className="panel-header">
        <span className="panel-title"><span className="dot" style={{ background: "#7C6EF5" }}></span>Recent Activity</span>
        <span className="panel-action">See all</span>
      </div>
      {activities.map(item => {
        const cfg = CFG[item.type];
        return (
          <div key={item.id} className="activity-item">
            <div className="activity-icon" style={{ background: cfg.bg, color: cfg.color }}>
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path d={cfg.d} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <div className="activity-text">{item.text}</div>
              <div className="activity-time">{item.time}</div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
