import { useState, useEffect } from "react";
import { Sidebar, Topbar, MapPanel, ActivityFeed, DeliveryChart } from "./components/index";
import StatCard from "./components/StatCard";
import VehicleList from "./components/VehicleList";
import "./App.css";

const VEHICLES = [
  { id: "TRK-001", route: "Meerut → Delhi NCR", speed: "68 km/h", status: "active" },
  { id: "TRK-007", route: "Agra → Mathura",    speed: "52 km/h", status: "active" },
  { id: "TRK-004", route: "NH-58, Hapur",       speed: "Stopped", status: "idle" },
  { id: "TRK-012", route: "Ghaziabad depot",    speed: "44 km/h", status: "active" },
  { id: "TRK-022", route: "Last seen: 2h 14m ago", speed: "—",   status: "offline" },
  { id: "TRK-011", route: "Noida depot · Fueling", speed: "—",  status: "idle" },
];

const ACTIVITY = [
  { id: 1, type: "success", text: "TRK-001 completed delivery #ORD-4821 in Delhi",  time: "2 minutes ago" },
  { id: 2, type: "error",   text: "TRK-022 GPS signal lost — last seen NH-58",       time: "14 minutes ago" },
  { id: 3, type: "warning", text: "TRK-004 idle for 28 min — driver Ramesh Kumar",  time: "28 minutes ago" },
  { id: 4, type: "info",    text: "New order #ORD-4822 assigned to TRK-007",         time: "41 minutes ago" },
];

const CHART_DATA = [
  { day: "Sat", count: 98  },
  { day: "Sun", count: 112 },
  { day: "Mon", count: 134 },
  { day: "Tue", count: 156 },
  { day: "Wed", count: 128 },
  { day: "Thu", count: 168 },
  { day: "Fri", count: 147, isToday: true },
];

export default function App() {
  const [deliveries, setDeliveries] = useState(147);
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [isLive, setIsLive] = useState(true);

  useEffect(() => {
    if (!isLive) return;
    const interval = setInterval(() => {
      setDeliveries(prev => prev + Math.round(Math.random()));
    }, 4000);
    return () => clearInterval(interval);
  }, [isLive]);

  return (
    <div className="app-shell">
      <Sidebar />
      <div className="main-area">
        <Topbar isLive={isLive} onToggleLive={() => setIsLive(v => !v)} />
        <div className="content">
          <div className="stats-grid">
            <StatCard label="Active Vehicles"  value={24}         sub="from yesterday"   trend="up"   accent="#00E5A0" icon="vehicle" />
            <StatCard label="Deliveries Today" value={deliveries} sub="94% on-time rate" trend="up"   accent="#F5A623" icon="clock"   />
            <StatCard label="Distance Covered" value="3.2k km"    sub="vs last week"     trend="up"   accent="#7C6EF5" icon="chart"   />
            <StatCard label="Alerts"           value={3}          sub="2 critical"        trend="down" accent="#FF4444" icon="alert"   />
          </div>
          <div className="two-col">
            <MapPanel vehicles={VEHICLES} />
            <VehicleList vehicles={VEHICLES} onSelect={setSelectedVehicle} selected={selectedVehicle} />
          </div>
          <div className="bottom-row">
            <ActivityFeed activities={ACTIVITY} />
            <DeliveryChart data={CHART_DATA} />
          </div>
        </div>
      </div>
    </div>
  );
}
