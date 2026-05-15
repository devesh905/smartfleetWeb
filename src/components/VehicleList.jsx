// ─── VEHICLE LIST COMPONENT ───────────────────────────────────────────────────
// CONCEPT: .map() — array ko JSX elements mein convert karna
// CONCEPT: key prop — React ko batao ki har item unique hai (for performance)
// CONCEPT: onClick callback — parent ko selected vehicle batana

const TruckIcon = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
    <rect x="1" y="6" width="10" height="6" rx="1" stroke="currentColor" strokeWidth="1.4"/>
    <path d="M11 8h2l2 2v2h-4V8z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round"/>
    <circle cx="4" cy="13" r="1.2" stroke="currentColor" strokeWidth="1.2"/>
    <circle cx="11" cy="13" r="1.2" stroke="currentColor" strokeWidth="1.2"/>
  </svg>
);

// Status badge config — object lookup is cleaner than multiple if/else
const STATUS_CONFIG = {
  active:  { label: "En Route", className: "badge-active" },
  idle:    { label: "Idle",     className: "badge-idle" },
  offline: { label: "Offline",  className: "badge-offline" },
};

// Single row — separate karna makes code readable
function VehicleRow({ vehicle, isSelected, onSelect }) {
  const { label, className } = STATUS_CONFIG[vehicle.status];

  return (
    // CONCEPT: Dynamic className — selected pe extra class
    <div
      className={`vehicle-row ${isSelected ? "vehicle-row--selected" : ""}`}
      onClick={() => onSelect(vehicle)} // CONCEPT: pass whole object to parent
    >
      <div className={`vehicle-icon-wrap icon-${vehicle.status}`}>
        <TruckIcon />
      </div>
      <div className="vehicle-info">
        <div className="vehicle-name">{vehicle.id}</div>
        <div className="vehicle-meta">{vehicle.route} · {vehicle.speed}</div>
      </div>
      <span className={`vehicle-badge ${className}`}>{label}</span>
    </div>
  );
}

// Main VehicleList — receives vehicles array as prop
export default function VehicleList({ vehicles, onSelect, selected }) {
  return (
    <div className="panel">
      <div className="panel-header">
        <span className="panel-title">
          <span className="dot dot--amber"></span>
          Fleet Status
        </span>
        <span className="panel-action">View all</span>
      </div>

      <div className="vehicle-list">
        {/* CONCEPT: .map() — iterate over array, return JSX */}
        {vehicles.map((vehicle) => (
          // CONCEPT: key — dena ZAROORI hai, React diffing ke liye
          <VehicleRow
            key={vehicle.id}
            vehicle={vehicle}
            isSelected={selected?.id === vehicle.id}
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  );
}
