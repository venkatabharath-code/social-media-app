import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Cpu, Database, Server, Wifi, HardDrive, Layers } from "lucide-react";
import { SYSTEM_SERVICES } from "../../../data/dashboardUiData";
import "./SystemHealthPanel.css";

const ICON_MAP = { Cpu, Database, Server, Wifi, HardDrive, Layers };

const SystemHealthPanel = () => {
  const navigate = useNavigate();
  const [services, setServices] = useState(SYSTEM_SERVICES);

  useEffect(() => {
    const interval = setInterval(() => {
      setServices((prevServices) =>
        prevServices.map((s) => {
          if (s.usage == null) return s;

          const delta = Math.floor(Math.random() * 7) - 3;
          let newUsage = Math.min(95, Math.max(15, s.usage + delta));

          let status = "Normal";
          let statusClass = "sh-normal";
          let barClass = "sh-bar-success";

          if (newUsage >= 80) {
            status = "Warning";
            statusClass = "sh-warning";
            barClass = "sh-bar-warning";
          } else if (newUsage >= 90) {
            status = "Critical";
            statusClass = "sh-error";
            barClass = "sh-bar-error";
          }

          return {
            ...s,
            usage: newUsage,
            status,
            statusClass,
            barClass,
          };
        }),
      );
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="card sh-card d-flex flex-column">
      <div className="sh-header d-flex justify-content-between align-items-center">
        <div className="d-flex align-items-center gap-2">
          <h3 className="sh-title m-0">System Health</h3>
          <span
            className="sh-live-indicator d-flex align-items-center gap-1"
            title="Real-time telemetry active"
          >
            <span className="sh-live-dot"></span>
            <span className="sh-live-text">LIVE</span>
          </span>
        </div>
        <button
          className="view-all-btn"
          onClick={() => navigate("/dashboard/system-health")}
        >
          View All
        </button>
      </div>

      <ul className="sh-list d-flex flex-column">
        {services.map((s, i) => {
          const Icon = ICON_MAP[s.iconKey];
          return (
            <li
              key={s.name}
              className={`sh-row d-flex align-items-center ${i < services.length - 1 ? "sh-row-bordered" : ""}`}
            >
              <span className="sh-icon-wrap d-flex align-items-center justify-content-center">
                {Icon && <Icon size={15} />}
              </span>
              <span className="sh-name">{s.name}</span>
              <span
                className={`sh-badge d-inline-flex align-items-center ${s.statusClass}`}
              >
                {s.status}
              </span>
              <div className="sh-right d-flex align-items-center">
                {s.usage != null ? (
                  <>
                    <span className="sh-pct">{s.usage}%</span>
                    <div className="sh-bar-track">
                      <div
                        className={`sh-bar-fill ${s.barClass}`}
                        style={{ width: `${s.usage}%` }}
                      />
                    </div>
                  </>
                ) : (
                  <span className="sh-label">{s.label}</span>
                )}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

export default SystemHealthPanel;
