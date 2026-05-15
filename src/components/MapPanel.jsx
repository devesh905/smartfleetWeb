const MAP_POSITIONS = {
  "TRK-001": { left: "30%", top: "35%" },
  "TRK-007": { left: "55%", top: "60%" },
  "TRK-004": { left: "45%", top: "45%" },
  "TRK-012": { left: "70%", top: "28%" },
  "TRK-022": { left: "63%", top: "85%" },
  "TRK-011": { left: "80%", top: "72%" },
};

export default function MapPanel({ vehicles }) {
  return (
    <div className="panel map-panel">
      <div className="panel-header">
        <span className="panel-title"><span className="dot dot--green"></span>Live Map</span>
        <span className="panel-action">Full screen →</span>
      </div>
      <div className="map-body">
        <div className="map-grid"></div>
        <div className="road" style={{ left: 0, top: "40%", right: 0, height: 1 }}></div>
        <div className="road" style={{ left: 0, top: "70%", right: 0, height: 1 }}></div>
        <div className="road" style={{ left: "25%", top: 0, bottom: 0, width: 1 }}></div>
        <div className="road" style={{ left: "60%", top: 0, bottom: 0, width: 1 }}></div>
        {vehicles.map(v => {
          const pos = MAP_POSITIONS[v.id];
          if (!pos) return null;
          return (
            <div key={v.id} className={`vehicle-dot vehicle-dot--${v.status}`}
              style={{ left: pos.left, top: pos.top }} title={v.id}></div>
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
