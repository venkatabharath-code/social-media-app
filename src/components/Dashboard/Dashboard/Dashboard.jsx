import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Calendar,
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  AlertCircle,
  Info,
} from "lucide-react";
import DashboardHeader from "../DashboardHeader/DashboardHeader";
import KPISection from "../KPISection/KPISection";
import UserGrowthCard from "../UserGrowthCard/UserGrowthCard";
import ReportsOverviewCard from "../ReportsOverviewCard/ReportsOverviewCard";
import LiveActivityFeed from "../LiveActivityFeed/LiveActivityFeed";
import RecentUsersTable from "../RecentUsersTable/RecentUsersTable";
import SystemHealthPanel from "../SystemHealthPanel/SystemHealthPanel";
import SmartInsightsPanel from "../SmartInsightsPanel/SmartInsightsPanel";
import { getKpis } from "../../../data/dashboardData";
import { RECENT_USERS, ACTIVITIES } from "../../../data/dashboardUiData";
import "./Dashboard.css";

export const showToast = (message, type = "success") => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("app-show-toast", { detail: { message, type } }),
    );
  }
};

export const ToastContainer = () => {
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const handleToast = (e) => {
      const { message, type = "success" } = e.detail;
      const id = Date.now() + Math.random();
      setToasts((prev) => [...prev, { id, message, type }]);

      setTimeout(() => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
      }, 3500);
    };

    window.addEventListener("app-show-toast", handleToast);
    return () => window.removeEventListener("app-show-toast", handleToast);
  }, []);

  if (toasts.length === 0) return null;

  const renderIcon = (type) => {
    switch (type) {
      case "warning":
        return (
          <AlertTriangle
            size={18}
            className="app-toast-icon app-toast-icon-warning"
          />
        );
      case "error":
      case "danger":
        return (
          <AlertCircle
            size={18}
            className="app-toast-icon app-toast-icon-danger"
          />
        );
      case "info":
        return (
          <Info size={18} className="app-toast-icon app-toast-icon-info" />
        );
      case "success":
      default:
        return (
          <CheckCircle
            size={18}
            className="app-toast-icon app-toast-icon-success"
          />
        );
    }
  };

  return (
    <div className="app-toast-container">
      {toasts.map((t) => (
        <div key={t.id} className={`app-toast toast-${t.type}`}>
          {renderIcon(t.type)}
          <span className="app-toast-message">{t.message}</span>
        </div>
      ))}
    </div>
  );
};

const Dashboard = () => {
  const navigate = useNavigate();
  const kpis = getKpis();
  const [refreshCount, setRefreshCount] = useState(0);
  const [currentDate, setCurrentDate] = useState(new Date());
  const [searchQuery, setSearchQuery] = useState("");
  const [users, setUsers] = useState(RECENT_USERS);
  const activities = ACTIVITIES;

  const visibleUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      u.email.toLowerCase().includes(searchQuery.toLowerCase()),
  );
  const activityItems = activities.filter(
    (a) =>
      a.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      a.desc.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const hasResults =
    visibleUsers.length > 0 || activityItems.length > 0 || searchQuery === "";

  const suspendUser = (user) => {
    setUsers(
      users.map((u) =>
        u.email === user.email ? { ...u, status: "Banned" } : u,
      ),
    );
    showToast(`User ${user.name} suspended successfully.`, "warning");
  };

  const deleteUser = (user) => {
    setUsers(users.filter((u) => u.email !== user.email));
    showToast(`User ${user.name} deleted successfully.`, "danger");
  };

  const editUser = (user, newName) => {
    setUsers(
      users.map((u) => (u.email === user.email ? { ...u, name: newName } : u)),
    );
    showToast(`Profile for ${newName} updated successfully.`, "info");
  };

  useEffect(() => {
    const timer = setInterval(() => setCurrentDate(new Date()), 60000);
    return () => clearInterval(timer);
  }, []);

  const formattedDate = currentDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="dashboard-root d-flex flex-column h-100 position-relative">
      <DashboardHeader
        title="Dashboard Overview"
        searchQuery={searchQuery}
        onSearch={setSearchQuery}
      />

      <div
        className="dashboard-body d-flex flex-column gap-4 overflow-y-auto"
        key={refreshCount}
      >
        <section className="welcome-section d-flex justify-content-between align-items-center flex-wrap">
          <div className="welcome-text d-flex flex-column gap-1">
            <h1 className="welcome-title">Welcome Back, Admin 👋</h1>
            <p className="welcome-sub">
              Here&rsquo;s what&rsquo;s happening with your platform today.
            </p>
          </div>
          <div className="welcome-controls d-flex align-items-center flex-wrap">
            <button className="welcome-date-btn d-flex align-items-center">
              <Calendar size={14} />
              Today: {formattedDate}
            </button>
            <button
              className="welcome-refresh-btn d-flex align-items-center"
              aria-label="Refresh"
              onClick={() => setRefreshCount((k) => k + 1)}
            >
              <RefreshCw size={14} />
              Refresh
            </button>
          </div>
        </section>

        <section className="db-section d-flex flex-column">
          <KPISection
            kpis={kpis}
            onKpiClick={(key) => navigate(`/dashboard/${key}`)}
          />
        </section>

        {searchQuery && !hasResults ? (
          <div className="empty-search-state d-flex flex-column align-items-center justify-content-center p-5">
            <h3 className="mb-2">No matching results found.</h3>
            <button
              className="btn btn-secondary"
              onClick={() => setSearchQuery("")}
            >
              Clear Search
            </button>
          </div>
        ) : (
          <>
            <section className="db-section db-charts-row">
              <UserGrowthCard />
              <ReportsOverviewCard />
              <LiveActivityFeed activities={activityItems} />
            </section>

            <section className="db-section db-bottom-row">
              <RecentUsersTable
                users={visibleUsers}
                onSuspend={suspendUser}
                onDelete={deleteUser}
                onEdit={editUser}
              />
              <SystemHealthPanel />
              <SmartInsightsPanel />
            </section>
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
