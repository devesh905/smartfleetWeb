export default function DeliveryChart({ data }) {
  const max = Math.max(...data.map(d => d.count));
  const today = data[data.length - 1];
  const avg = Math.round(data.reduce((s, d) => s + d.count, 0) / data.length);

  return (
    <div className="panel">
      <div className="panel-header">
        <span className="panel-title"><span className="dot dot--amber"></span>Deliveries — Last 7 Days</span>
      </div>
      <div className="chart-area">
        <div className="chart-today-val">{today.count}</div>
        <div className="chart-today-label">today so far</div>
        <div className="chart-bars">
          {data.map(d => (
            <div key={d.day}
              className={`chart-bar ${d.isToday ? "chart-bar--today" : ""}`}
              style={{ height: `${(d.count / max) * 100}%` }}
              title={`${d.day}: ${d.count}`}>
            </div>
          ))}
        </div>
        <div className="chart-labels">
          {data.map(d => (
            <span key={d.day} className={`chart-label ${d.isToday ? "chart-label--today" : ""}`}>{d.day}</span>
          ))}
        </div>
      </div>
      <div className="chart-stats">
        <div className="chart-stat">
          <div className="chart-stat-label">AVG / DAY</div>
          <div className="chart-stat-value">{avg}</div>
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
