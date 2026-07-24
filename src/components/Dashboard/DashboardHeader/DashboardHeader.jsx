import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu,
  ArrowLeft,
  Search,
  Bell,
  CircleHelp,
  X,
  Check,
} from "lucide-react";
import { useSidebar } from "../../../context/SidebarContext";
import { NOTIFICATIONS } from "../../../data/dashboardUiData";
import "./DashboardHeader.css";

const DashboardHeader = ({
  title = "Dashboard Overview",
  showBack = false,
  onBack,
  rightContent = null,
  searchQuery = "",
  onSearch,
}) => {
  const { toggle } = useSidebar();
  const navigate = useNavigate();
  const [notifications, setNotifications] = useState(
    NOTIFICATIONS.map((n) => ({ ...n, read: false })),
  );
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const markAsRead = (id) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
    );
  };

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const dismissNotification = (id) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  return (
    <div className="topbar d-flex align-items-center">
      <button
        className="menu-toggle"
        onClick={toggle}
        aria-label="Toggle sidebar"
      >
        <Menu />
      </button>
      <button
        className={`back-btn ${showBack ? "show" : ""}`}
        id="back-btn"
        aria-label="Go back"
        onClick={onBack}
      >
        <ArrowLeft />
      </button>
      <div className="page-title" id="page-title">
        {title}
      </div>
      {rightContent && (
        <div className="header-right-content ms-auto me-3">{rightContent}</div>
      )}

      <div className="topbar-actions d-flex align-items-center">
        <div className="search-box d-flex align-items-center">
          <Search />
          <input
            type="text"
            placeholder="Search users, posts, reports..."
            value={searchQuery}
            onChange={(e) => onSearch && onSearch(e.target.value)}
          />
        </div>

        <div className="position-relative" ref={dropdownRef}>
          <button
            className="icon-btn d-flex align-items-center justify-content-center position-relative"
            aria-label="Notifications"
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
          >
            <Bell />
            {unreadCount > 0 && (
              <span className="notif-badge-indicator position-absolute translate-middle p-1 bg-danger rounded-circle">
                <span className="visually-hidden">New alerts</span>
              </span>
            )}
          </button>

          {isDropdownOpen && (
            <div className="notif-dropdown shadow-lg rounded">
              <div className="notif-dd-header d-flex justify-content-between align-items-center">
                <h4 className="notif-dd-heading m-0">Notifications</h4>
                {unreadCount > 0 && (
                  <button
                    className="btn btn-link p-0 text-decoration-none notif-mark-all"
                    onClick={markAllAsRead}
                  >
                    Mark all as read
                  </button>
                )}
              </div>

              <div className="notif-dd-body">
                {notifications.length === 0 ? (
                  <div className="notif-empty p-4 text-center text-muted">
                    No notifications
                  </div>
                ) : (
                  notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`notif-dd-item d-flex ${n.read ? "notif-read" : "notif-unread"}`}
                    >
                      <div className="d-flex flex-column w-100">
                        <div className="d-flex justify-content-between align-items-start mb-1">
                          <span
                            className={`notif-badge d-inline-flex align-items-center ${n.priorityClass}`}
                          >
                            {n.priority}
                          </span>
                          <span className="notif-dd-time text-muted">
                            {n.time}
                          </span>
                        </div>
                        <h5 className="notif-dd-title m-0 mb-1">{n.title}</h5>
                        <p className="notif-dd-desc m-0 text-muted">{n.desc}</p>

                        <div className="notif-dd-actions d-flex gap-2 mt-2">
                          {!n.read && (
                            <button
                              className="notif-action-btn btn btn-sm btn-light d-flex align-items-center gap-1"
                              onClick={() => markAsRead(n.id)}
                            >
                              <Check size={12} /> Mark as read
                            </button>
                          )}
                          <button
                            className="notif-action-btn btn btn-sm btn-light d-flex align-items-center gap-1 text-danger"
                            onClick={() => dismissNotification(n.id)}
                          >
                            <X size={12} /> Clear
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="notif-dd-footer p-2 border-top text-center">
                <button
                  className="btn btn-link w-100 text-decoration-none notif-view-all-btn"
                  onClick={() => {
                    setIsDropdownOpen(false);
                    navigate("/reports");
                  }}
                >
                  View All Notifications
                </button>
              </div>
            </div>
          )}
        </div>

        <button
          className="icon-btn d-flex align-items-center justify-content-center"
          aria-label="Help"
        >
          <CircleHelp />
        </button>
      </div>
    </div>
  );
};

export default DashboardHeader;
