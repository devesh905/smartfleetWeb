export default function Topbar({ isLive, onToggleLive }) {
  return (
    <header className="topbar">
      <div className="topbar-left">
        <span className="topbar-title">Fleet Overview</span>
        <span className="topbar-sub">Friday, 15 May 2026 — IST</span>
      </div>
      <div className="topbar-right">
        <div
          className={`live-badge ${isLive ? "" : "live-badge--off"}`}
          onClick={onToggleLive}
          style={{ cursor: "pointer" }}
          title="Toggle live updates"
        >
          <div className={`live-dot ${isLive ? "live-dot--pulse" : ""}`}></div>
          {isLive ? "LIVE" : "PAUSED"}
        </div>
      </div>
    </header>
  );
}
