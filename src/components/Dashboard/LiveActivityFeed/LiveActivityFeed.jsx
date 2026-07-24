import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ACTIVITIES } from "../../../data/dashboardUiData";
import "./LiveActivityFeed.css";

function LiveActivityFeed({ activities = ACTIVITIES }) {
  const navigate = useNavigate();
  const [selectedActivity, setSelectedActivity] = useState(null);

  const openActivity = (activity) => setSelectedActivity(activity);
  const closeActivity = () => setSelectedActivity(null);

  return (
    <div className="card laf-card d-flex flex-column position-relative">
      <div className="laf-header d-flex justify-content-between align-items-center">
        <h3 className="laf-title">Live Activity Feed</h3>
        <button
          className="view-all-btn"
          onClick={() => navigate("/audit-logs")}
        >
          View All
        </button>
      </div>

      <ul className="laf-list d-flex flex-column">
        {activities.map((a, i) => (
          <li
            key={a.id}
            className={`laf-item ${i < activities.length - 1 ? "laf-item-bordered" : ""}`}
            onClick={() => openActivity(a)}
            tabIndex={0}
            onKeyDown={(e) => e.key === "Enter" && openActivity(a)}
          >
            <span className={`laf-icon ${a.iconClass}`}>{a.icon}</span>
            <div className="laf-content">
              <span className="laf-item-title">{a.title}</span>
              <span className="laf-item-desc">{a.desc}</span>
            </div>
            <span className="laf-time">{a.time}</span>
          </li>
        ))}
      </ul>

      {selectedActivity && (
        <>
          <div className="laf-modal-backdrop" onClick={closeActivity} />
          <div
            className="card laf-modal shadow-lg p-4"
            role="dialog"
            aria-modal="true"
            onKeyDown={(e) => e.key === "Escape" && closeActivity()}
            tabIndex={-1}
            ref={(el) => el && el.focus()}
          >
            <div className="d-flex align-items-center mb-3">
              <span className={`laf-icon ${selectedActivity.iconClass} me-3`}>
                {selectedActivity.icon}
              </span>
              <div>
                <h4 className="laf-modal-title m-0 mb-1">
                  {selectedActivity.title}
                </h4>
                <div className="laf-modal-time">{selectedActivity.time}</div>
              </div>
            </div>
            <div className="laf-modal-body mb-4">
              <p className="mb-2">
                <strong>Description:</strong> {selectedActivity.desc}
              </p>
              <p className="mb-0">
                <strong>Status:</strong> Logged
              </p>
            </div>
            <div className="d-flex justify-content-end">
              <button className="btn btn-secondary" onClick={closeActivity}>
                Close
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default LiveActivityFeed;
