import { useNavigate } from "react-router-dom";
import {
  TrendingUp,
  TrendingDown,
  Ticket,
  ShieldCheck,
  BarChart2,
  ArrowLeft,
  AlertCircle,
  Info,
  CheckCircle,
} from "lucide-react";
import { getKpis } from "../../../data/dashboardData";
import { REPORTS_DATA, ACTIVITIES } from "../../../data/dashboardUiData";
import "./SmartInsightsPanel.css";

function buildInsights() {
  const kpis = getKpis();
  const kpi = (key) => kpis.find((k) => k.key === key) || {};
  const signups = kpi("new-signups");
  const reports = kpi("reports-pending");
  const tickets = kpi("open-tickets");
  const health = kpi("system-health");
  const reportsPct = Math.abs(parseFloat(reports.delta)) || 6;
  const signupsPct = Math.abs(parseFloat(signups.delta)) || 11;

  return [
    {
      id: 1,
      icon: TrendingUp,
      type: "success",
      primary: `User registrations ${signups.dir === "up" ? "increased" : "decreased"} by ${signupsPct}%`,
      secondary: "Compared to last week.",
    },
    {
      id: 2,
      icon: reports.dir === "down" ? TrendingDown : TrendingUp,
      type: reports.dir === "down" ? "success" : "warning",
      primary: `Pending reports ${reports.dir === "down" ? "decreased" : "increased"} by ${reportsPct}%`,
      secondary: "Moderation efficiency improved.",
    },
    {
      id: 3,
      icon: Ticket,
      type: "warning",
      primary: `Support tickets increased to ${tickets.value || "94"}`,
      secondary: "High support activity today.",
    },
    {
      id: 4,
      icon: ShieldCheck,
      type: "info",
      primary: "System health remains stable",
      secondary: `${health.value || "99.4%"} uptime.`,
    },
  ];
}

const SmartInsightsPanel = () => {
  const navigate = useNavigate();
  const insights = buildInsights();

  return (
    <div className="card si-card d-flex flex-column position-relative overflow-hidden">
      <div className="si-header d-flex justify-content-between align-items-center">
        <h3 className="si-title">Smart Insights</h3>
        <button
          className="view-all-btn"
          onClick={() => navigate("/dashboard/smart-insights")}
        >
          View All
        </button>
      </div>

      <ul className="si-list d-flex flex-column">
        {insights.map((insight) => {
          const Icon = insight.icon;
          return (
            <li key={insight.id} className="si-item d-flex align-items-start">
              <span
                className={`si-icon si-icon--${insight.type} d-flex align-items-center justify-content-center flex-shrink-0`}
              >
                <Icon size={15} />
              </span>
              <div className="si-content d-flex flex-column">
                <span className="si-primary">{insight.primary}</span>
                <span className="si-secondary">{insight.secondary}</span>
              </div>
            </li>
          );
        })}
      </ul>

      <div className="si-illustration position-absolute">
        <BarChart2 size={90} strokeWidth={1} className="si-illus-bar" />
      </div>
    </div>
  );
};

export const SmartInsightsDetail = () => {
  const navigate = useNavigate();
  const kpis = getKpis();
  const kpi = (key) => kpis.find((k) => k.key === key) || {};
  const insights = buildInsights();

  const resolved = REPORTS_DATA.find((r) => r.name === "Resolved");
  const pending = REPORTS_DATA.find((r) => r.name === "Pending");
  const recentActivity = ACTIVITIES.slice(0, 3);

  const actions = [
    {
      id: 1,
      icon: AlertCircle,
      type: "warning",
      label: `${kpi("reports-pending").value || "27"} reports are pending review.`,
      action: "Go to Reports",
      target: "/dashboard/reports-pending",
    },
    {
      id: 2,
      icon: CheckCircle,
      type: "success",
      label: `${kpi("verifications-pending").value || "18"} verifications require approval.`,
      action: "Go to Verification",
      target: "/dashboard/verifications-pending",
    },
    {
      id: 3,
      icon: Info,
      type: "info",
      label: `${kpi("open-tickets").value || "94"} support tickets are open.`,
      action: "Go to Support",
      target: "/dashboard/open-tickets",
    },
  ];

  const today = new Date().toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  return (
    <div className="dashboard-root d-flex flex-column h-100">
      <div className="topbar d-flex align-items-center">
        <button
          className="back-btn show"
          onClick={() => navigate(-1)}
          aria-label="Go back"
        >
          <ArrowLeft />
        </button>
        <div className="page-title">Smart Insights</div>
        <span className="si-detail-updated">Last Updated: {today}</span>
      </div>

      <div className="dashboard-body d-flex flex-column gap-4 overflow-y-auto">
        <section className="si-detail-section">
          <h2 className="si-detail-section-title">Today&rsquo;s Insights</h2>
          <div className="si-detail-grid">
            {insights.map((insight) => {
              const Icon = insight.icon;
              return (
                <div
                  key={insight.id}
                  className="card si-detail-card d-flex align-items-start"
                >
                  <span
                    className={`si-icon si-icon--${insight.type} d-flex align-items-center justify-content-center flex-shrink-0`}
                  >
                    <Icon size={16} />
                  </span>
                  <div className="si-content d-flex flex-column">
                    <span className="si-primary">{insight.primary}</span>
                    <span className="si-secondary">{insight.secondary}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="si-detail-section">
          <h2 className="si-detail-section-title">Recommended Actions</h2>
          <div className="si-detail-actions d-flex flex-column">
            {actions.map((a) => {
              const Icon = a.icon;
              return (
                <div
                  key={a.id}
                  className="card si-action-item d-flex align-items-center"
                >
                  <span
                    className={`si-icon si-icon--${a.type} d-flex align-items-center justify-content-center flex-shrink-0`}
                  >
                    <Icon size={15} />
                  </span>
                  <span className="si-action-label">{a.label}</span>
                  <button
                    className="si-action-btn"
                    onClick={() => navigate(a.target)}
                  >
                    {a.action}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        <div className="si-detail-bottom-row">
          <section className="si-detail-section card">
            <h2 className="si-detail-section-title">Platform Summary</h2>
            <div className="si-summary-grid">
              {kpis.slice(0, 6).map((k) => (
                <div
                  key={k.key}
                  className="si-summary-item d-flex flex-column"
                  onClick={() => navigate(`/dashboard/${k.key}`)}
                  style={{ cursor: "pointer" }}
                >
                  <span className="si-summary-label">{k.label}</span>
                  <span className="si-summary-value">{k.value}</span>
                  <span
                    className={`si-summary-delta ${k.dir === "up" ? "si-delta-up" : "si-delta-down"}`}
                  >
                    {k.delta}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="si-detail-section card">
            <h2 className="si-detail-section-title">Recent Trend Overview</h2>
            <div className="si-trend-list d-flex flex-column">
              <div className="si-trend-item d-flex justify-content-between align-items-center">
                <span className="si-trend-label">Reports Resolved</span>
                <div className="si-trend-bar-wrap">
                  <div
                    className="si-trend-bar si-trend-bar--success"
                    style={{ "--pct": `${resolved?.pct || "92%"}` }}
                  ></div>
                </div>
                <span className="si-trend-pct">{resolved?.pct || "92%"}</span>
              </div>
              <div className="si-trend-item d-flex justify-content-between align-items-center">
                <span className="si-trend-label">Reports Pending</span>
                <div className="si-trend-bar-wrap">
                  <div
                    className="si-trend-bar si-trend-bar--warning"
                    style={{ "--pct": `${pending?.pct || "8%"}` }}
                  ></div>
                </div>
                <span className="si-trend-pct">{pending?.pct || "8%"}</span>
              </div>
              <div className="si-trend-item d-flex justify-content-between align-items-center">
                <span className="si-trend-label">System Uptime</span>
                <div className="si-trend-bar-wrap">
                  <div
                    className="si-trend-bar si-trend-bar--success"
                    style={{ "--pct": "99.4%" }}
                  ></div>
                </div>
                <span className="si-trend-pct">99.4%</span>
              </div>
            </div>
            <h3 className="si-detail-subsection-title">Live Activity</h3>
            <ul className="si-trend-activity d-flex flex-column">
              {recentActivity.map((a) => (
                <li
                  key={a.id}
                  className="si-trend-act-item d-flex align-items-center"
                >
                  <span
                    className={`laf-icon d-flex align-items-center justify-content-center ${a.iconClass}`}
                  >
                    {a.icon}
                  </span>
                  <div className="d-flex flex-column">
                    <span className="si-primary">{a.title}</span>
                    <span className="si-secondary">{a.desc}</span>
                  </div>
                  <span className="laf-time">{a.time}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>
      </div>
    </div>
  );
};

export default SmartInsightsPanel;
