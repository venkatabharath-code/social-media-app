import { useParams, Link, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import {
  ChevronRight,
  Download,
  UserPlus,
  FileText,
  CheckSquare,
  UserMinus,
  Ticket,
  Activity,
} from "lucide-react";

const ACTION_ICON_MAP = {
  "user-plus": UserPlus,
  "file-text": FileText,
  "check-square": CheckSquare,
  "user-minus": UserMinus,
  "ticket": Ticket,
  "activity": Activity,
};
import { dashboardConfig } from "../../../config/dashboardConfig";
import {
  getKpiDetailData,
  addUser,
  addReport,
  addVerification,
  addSuspendedUser,
  addTicket,
  runDiagnostics,
} from "../../../data/dashboardData";
import { exportReport } from "../../../config/dashboardExportConfig";
import DashboardHeader from "../DashboardHeader/DashboardHeader";
import Charts from "../Charts/Charts";
import DashboardDetails from "../DashboardDetails/DashboardDetails";
import DashboardFilters from "../DashboardFilters/DashboardFilters";
import { showToast } from "../Dashboard/Dashboard";
import "./KpiDetail.css";

const AddUserModal = ({ onClose, onSave }) => (
  <>
    <div className="modal-overlay" onClick={onClose} />
    <div
      className="card modal-card shadow-lg p-4"
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      tabIndex={-1}
      ref={(el) => el && el.focus()}
    >
      <h4 className="m-0 mb-4">Add New User</h4>
      <form onSubmit={onSave}>
        <div className="mb-3">
          <label className="d-block mb-1 add-user-form-label">Name</label>
          <input
            type="text"
            name="name"
            className="w-100 p-2 rounded add-user-form-input"
            required
          />
        </div>
        <div className="mb-3">
          <label className="d-block mb-1 add-user-form-label">Status</label>
          <select
            name="status"
            className="w-100 p-2 rounded add-user-form-input"
            required
          >
            <option value="Active">Active</option>
            <option value="Suspended">Suspended</option>
            <option value="Banned">Banned</option>
            <option value="Restricted">Restricted</option>
          </select>
        </div>
        <div className="mb-3">
          <label className="d-block mb-1 add-user-form-label">Verified</label>
          <select
            name="verified"
            className="w-100 p-2 rounded add-user-form-input"
            required
          >
            <option value="true">Approved</option>
            <option value="false">Rejected</option>
          </select>
        </div>
        <div className="mb-4">
          <label className="d-block mb-1 add-user-form-label">Risk</label>
          <select
            name="risk"
            className="w-100 p-2 rounded add-user-form-input"
            required
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
        <div className="d-flex justify-content-end gap-2">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Add User
          </button>
        </div>
      </form>
    </div>
  </>
);

const CreateReportModal = ({ onClose, onSave }) => (
  <>
    <div className="modal-overlay" onClick={onClose} />
    <div
      className="card modal-card shadow-lg p-4"
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      tabIndex={-1}
      ref={(el) => el && el.focus()}
    >
      <h4 className="m-0 mb-4">Create Report</h4>
      <form onSubmit={onSave}>
        <div className="mb-3">
          <label className="d-block mb-1 add-user-form-label">Type</label>
          <select
            name="type"
            className="w-100 p-2 rounded add-user-form-input"
            required
          >
            <option value="Post">Post</option>
            <option value="Message">Message</option>
            <option value="Comment">Comment</option>
            <option value="Profile">Profile</option>
          </select>
        </div>
        <div className="mb-3">
          <label className="d-block mb-1 add-user-form-label">Reason</label>
          <input
            type="text"
            name="reason"
            className="w-100 p-2 rounded add-user-form-input"
            required
          />
        </div>
        <div className="mb-3">
          <label className="d-block mb-1 add-user-form-label">
            Target Handle
          </label>
          <input
            type="text"
            name="target"
            className="w-100 p-2 rounded add-user-form-input"
            required
          />
        </div>
        <div className="mb-4">
          <label className="d-block mb-1 add-user-form-label">Severity</label>
          <select
            name="severity"
            className="w-100 p-2 rounded add-user-form-input"
            required
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
        <div className="d-flex justify-content-end gap-2">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Create
          </button>
        </div>
      </form>
    </div>
  </>
);

const SubmitVerificationModal = ({ onClose, onSave }) => (
  <>
    <div className="modal-overlay" onClick={onClose} />
    <div
      className="card modal-card shadow-lg p-4"
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      tabIndex={-1}
      ref={(el) => el && el.focus()}
    >
      <h4 className="m-0 mb-4">Submit Verification</h4>
      <form onSubmit={onSave}>
        <div className="mb-3">
          <label className="d-block mb-1 add-user-form-label">Name</label>
          <input
            type="text"
            name="name"
            className="w-100 p-2 rounded add-user-form-input"
            required
          />
        </div>
        <div className="mb-3">
          <label className="d-block mb-1 add-user-form-label">
            Document Type
          </label>
          <select
            name="doc"
            className="w-100 p-2 rounded add-user-form-input"
            required
          >
            <option value="Passport">Passport</option>
            <option value="National ID">National ID</option>
            <option value="Driver's License">Driver&apos;s License</option>
          </select>
        </div>
        <div className="mb-3">
          <label className="d-block mb-1 add-user-form-label">
            Country Code (e.g. IN, US)
          </label>
          <input
            type="text"
            name="country"
            className="w-100 p-2 rounded add-user-form-input"
            required
          />
        </div>
        <div className="mb-4">
          <label className="d-block mb-1 add-user-form-label">Status</label>
          <select
            name="status"
            className="w-100 p-2 rounded add-user-form-input"
            required
          >
            <option value="Pending">Pending</option>
            <option value="Needs resubmission">Needs resubmission</option>
          </select>
        </div>
        <div className="d-flex justify-content-end gap-2">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Submit
          </button>
        </div>
      </form>
    </div>
  </>
);

const SuspendUserModal = ({ onClose, onSave }) => (
  <>
    <div className="modal-overlay" onClick={onClose} />
    <div
      className="card modal-card shadow-lg p-4"
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      tabIndex={-1}
      ref={(el) => el && el.focus()}
    >
      <h4 className="m-0 mb-4">Suspend User</h4>
      <form onSubmit={onSave}>
        <div className="mb-3">
          <label className="d-block mb-1 add-user-form-label">Name</label>
          <input
            type="text"
            name="name"
            className="w-100 p-2 rounded add-user-form-input"
            required
          />
        </div>
        <div className="mb-3">
          <label className="d-block mb-1 add-user-form-label">Handle</label>
          <input
            type="text"
            name="handle"
            className="w-100 p-2 rounded add-user-form-input"
            placeholder="@handle"
            required
          />
        </div>
        <div className="mb-3">
          <label className="d-block mb-1 add-user-form-label">Risk</label>
          <select
            name="risk"
            className="w-100 p-2 rounded add-user-form-input"
            required
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
        <div className="mb-3">
          <label className="d-block mb-1 add-user-form-label">Reason</label>
          <input
            type="text"
            name="reason"
            className="w-100 p-2 rounded add-user-form-input"
            required
          />
        </div>
        <div className="mb-4">
          <label className="d-block mb-1 add-user-form-label">Duration</label>
          <select
            name="duration"
            className="w-100 p-2 rounded add-user-form-input"
            required
          >
            <option value="3 days">3 days</option>
            <option value="7 days">7 days</option>
            <option value="14 days">14 days</option>
            <option value="30 days">30 days</option>
            <option value="60 days">60 days</option>
          </select>
        </div>
        <div className="d-flex justify-content-end gap-2">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Suspend
          </button>
        </div>
      </form>
    </div>
  </>
);

const CreateTicketModal = ({ onClose, onSave }) => (
  <>
    <div className="modal-overlay" onClick={onClose} />
    <div
      className="card modal-card shadow-lg p-4"
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      tabIndex={-1}
      ref={(el) => el && el.focus()}
    >
      <h4 className="m-0 mb-4">Create Ticket</h4>
      <form onSubmit={onSave}>
        <div className="mb-3">
          <label className="d-block mb-1 add-user-form-label">
            User Handle
          </label>
          <input
            type="text"
            name="user"
            className="w-100 p-2 rounded add-user-form-input"
            placeholder="@user"
            required
          />
        </div>
        <div className="mb-3">
          <label className="d-block mb-1 add-user-form-label">Subject</label>
          <input
            type="text"
            name="subject"
            className="w-100 p-2 rounded add-user-form-input"
            required
          />
        </div>
        <div className="mb-3">
          <label className="d-block mb-1 add-user-form-label">Queue</label>
          <select
            name="queue"
            className="w-100 p-2 rounded add-user-form-input"
            required
          >
            <option value="General">General</option>
            <option value="Billing">Billing</option>
            <option value="Technical">Technical</option>
            <option value="Trust & Safety">Trust &amp; Safety</option>
          </select>
        </div>
        <div className="mb-3">
          <label className="d-block mb-1 add-user-form-label">Severity</label>
          <select
            name="severity"
            className="w-100 p-2 rounded add-user-form-input"
            required
          >
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
          </select>
        </div>
        <div className="mb-4">
          <label className="d-block mb-1 add-user-form-label">Status</label>
          <select
            name="status"
            className="w-100 p-2 rounded add-user-form-input"
            required
          >
            <option value="Open">Open</option>
            <option value="In progress">In progress</option>
          </select>
        </div>
        <div className="d-flex justify-content-end gap-2">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary">
            Create
          </button>
        </div>
      </form>
    </div>
  </>
);

const MODAL_MAP = {
  user: AddUserModal,
  report: CreateReportModal,
  verification: SubmitVerificationModal,
  suspend: SuspendUserModal,
  ticket: CreateTicketModal,
};

const KpiDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const config = dashboardConfig[slug];
  const dateRanges = config?.supportedDateRanges ?? [];
  const action = config?.action ?? null;
  const [selectedRange, setSelectedRange] = useState("7d");
  const [filters, setFilters] = useState({});
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [exportOpen, setExportOpen] = useState(false);
  const [exportStatus, setExportStatus] = useState("idle");
  const [openModal, setOpenModal] = useState(null);
  const [isDiagnosing, setIsDiagnosing] = useState(false);
  const tableRef = useRef(null);

  useEffect(() => {
    setLoading(true);
    setError(null);
    setData(null);

    const timer = setTimeout(() => {
      try {
        setData(getKpiDetailData(slug, selectedRange, filters));
      } catch (err) {
        console.error(err);
        setError("Failed to load data.");
      } finally {
        setLoading(false);
      }
    }, 350);

    return () => clearTimeout(timer);
  }, [slug, selectedRange, filters]);

  const refreshData = () => {
    setData(getKpiDetailData(slug, selectedRange, filters));
    setOpenModal(null);
  };

  const handleExport = async (format) => {
    setExportOpen(false);
    setExportStatus("loading");
    await new Promise((res) => setTimeout(res, 800));

    try {
      const exportData = tableRef.current?.getExportData();
      if (!exportData?.rows.length) throw new Error("No data");
      exportReport(format, exportData, config.title, selectedRange);
      setExportStatus("success");
      showToast("Report exported successfully.");
    } catch (err) {
      console.error(err);
      setExportStatus("error");
      showToast("Unable to export report", "error");
    } finally {
      setTimeout(() => setExportStatus("idle"), 3000);
    }
  };

  const handleAddUser = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const nameStr = fd.get("name") || "User";
    showToast(`User ${nameStr} added successfully.`);
    addUser(
      {
        name: nameStr,
        status: fd.get("status") || "Active",
        verified: fd.get("verified") === "true",
        risk: fd.get("risk") || "Low",
      },
      slug,
    );
    setOpenModal(null);
    refreshData();
  };

  const handleAddReport = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    showToast("Report created successfully.");
    addReport(
      {
        type: fd.get("type") || "Post",
        reason: fd.get("reason") || "General",
        target: fd.get("target") || "@user",
        severity: fd.get("severity") || "Low",
      },
      slug,
    );
    setOpenModal(null);
    refreshData();
  };

  const handleAddVerification = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const nameStr = fd.get("name") || "User";
    showToast(`Verification for ${nameStr} submitted successfully.`);
    addVerification(
      {
        name: nameStr,
        doc: fd.get("doc") || "Passport",
        country: fd.get("country") || "US",
        status: fd.get("status") || "Pending",
      },
      slug,
    );
    setOpenModal(null);
    refreshData();
  };

  const handleAddSuspendedUser = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const nameStr = fd.get("name") || "User";
    showToast(`User ${nameStr} suspended successfully.`, "warning");
    addSuspendedUser(
      {
        name: nameStr,
        handle: fd.get("handle") || "@user",
        risk: fd.get("risk") || "Low",
        reason: fd.get("reason") || "Policy violation",
        duration: fd.get("duration") || "7 days",
      },
      slug,
    );
    setOpenModal(null);
    refreshData();
  };

  const handleAddTicket = (e) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const userVal = fd.get("user") || "@user";
    showToast(`Ticket for ${userVal} created successfully.`);
    addTicket(
      {
        user: userVal,
        subject: fd.get("subject") || "Ticket",
        queue: fd.get("queue") || "General",
        severity: fd.get("severity") || "Low",
        status: fd.get("status") || "Open",
      },
      slug,
    );
    setOpenModal(null);
    refreshData();
  };

  const handleRunDiagnostics = () => {
    setIsDiagnosing(true);
    setTimeout(() => {
      runDiagnostics();
      refreshData();
      setIsDiagnosing(false);
      showToast("System diagnostics completed successfully.");
    }, 1500);
  };

  const MODAL_SAVE_MAP = {
    user: handleAddUser,
    report: handleAddReport,
    verification: handleAddVerification,
    suspend: handleAddSuspendedUser,
    ticket: handleAddTicket,
  };

  if (!config) {
    return (
      <div className="dashboard-root d-flex flex-column h-100">
        <DashboardHeader
          title="Not Found"
          showBack
          onBack={() => navigate("/dashboard")}
        />
        <div className="kpi-detail-body">
          <div className="kpi-empty-state">
            <p className="kpi-empty-title">Unknown metric</p>
            <p className="kpi-empty-sub">
              No configuration found for <strong>/{slug}</strong>.
            </p>
            <button
              className="chip active"
              onClick={() => navigate("/dashboard")}
            >
              Back to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }

  const ActionIcon = typeof action?.icon === "string" ? ACTION_ICON_MAP[action.icon] : action?.icon;

  return (
    <div className="dashboard-root d-flex flex-column h-100">
      <DashboardHeader
        title={config.title}
        showBack
        onBack={() => navigate("/dashboard")}
      />

      <div className="kpi-detail-body">
        <div className="kpi-detail-header d-flex justify-content-between align-items-center flex-wrap">
          <nav className="kpi-breadcrumb" aria-label="Breadcrumb">
            {config.breadcrumb.map((crumb, i) => {
              const isLast = i === config.breadcrumb.length - 1;
              return (
                <span key={crumb} className="breadcrumb-item">
                  {isLast ? (
                    <span className="breadcrumb-current">{crumb}</span>
                  ) : (
                    <>
                      <Link
                        to={i === 0 ? "/dashboard" : "#"}
                        className="breadcrumb-link"
                      >
                        {crumb}
                      </Link>
                      <ChevronRight className="breadcrumb-sep" />
                    </>
                  )}
                </span>
              );
            })}
          </nav>

          <div className="header-actions">
            {action && (
              <button
                className="btn btn-secondary d-inline-flex align-items-center gap-2"
                onClick={() =>
                  action.modal === "diagnostics"
                    ? handleRunDiagnostics()
                    : setOpenModal(action.modal)
                }
                disabled={isDiagnosing}
              >
                {isDiagnosing && action.modal === "diagnostics" ? (
                  <>
                    <div className="loading-spinner loading-spinner-sm" />{" "}
                    Running...
                  </>
                ) : (
                  <>
                    {ActionIcon && <ActionIcon size={16} />} {action.label}
                  </>
                )}
              </button>
            )}

            <div className="export-widget position-relative">
              <button
                className="btn btn-secondary d-inline-flex align-items-center gap-2"
                onClick={() => setExportOpen(!exportOpen)}
                disabled={exportStatus === "loading"}
              >
                {exportStatus === "loading" ? (
                  <>
                    <div className="loading-spinner loading-spinner-sm" />{" "}
                    Exporting...
                  </>
                ) : (
                  <>
                    <Download size={16} /> Export Report
                  </>
                )}
              </button>

              {exportOpen && (
                <>
                  <div
                    className="export-backdrop"
                    onClick={() => setExportOpen(false)}
                  />
                  <div className="export-dropdown card p-1 position-absolute end-0 mt-2 shadow-sm">
                    <button
                      className="dropdown-item p-2 rounded text-start w-100 border-0 bg-transparent"
                      onClick={() => handleExport("csv")}
                    >
                      Export as CSV
                    </button>
                    <button
                      className="dropdown-item p-2 rounded text-start w-100 border-0 bg-transparent"
                      onClick={() => handleExport("excel")}
                    >
                      Export as Excel (.xlsx)
                    </button>
                    <button
                      className="dropdown-item p-2 rounded text-start w-100 border-0 bg-transparent"
                      onClick={() => handleExport("pdf")}
                    >
                      Export as PDF
                    </button>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        {loading && (
          <div className="kpi-loading-state">
            <div className="loading-spinner" />
            <p>Loading data…</p>
          </div>
        )}

        {error && (
          <div className="kpi-empty-state">
            <p className="kpi-empty-title">Something went wrong</p>
            <p className="kpi-empty-sub">{error}</p>
          </div>
        )}

        {!loading && !error && data && (
          <>
            {data.stats && (
              <div className="stat-strip">
                {data.stats.map(([label, value]) => (
                  <div key={label} className="stat-mini">
                    <div className="stat-mini-label">{label}</div>
                    <div className="stat-mini-val">{value}</div>
                  </div>
                ))}
              </div>
            )}

            <div className="card detail-card">
              <div className="card-head d-flex justify-content-between align-items-center flex-wrap">
                <div>
                  <div className="card-title">{config.chartTitle}</div>
                  <div className="card-sub">
                    {config.title} —{" "}
                    {selectedRange === "today" ? "Today" : selectedRange}
                  </div>
                </div>
              </div>

              <div className="chip-row d-flex flex-wrap">
                {dateRanges.map((r) => (
                  <button
                    key={r}
                    className={`chip${r === selectedRange ? " active" : ""}`}
                    onClick={() => setSelectedRange(r)}
                  >
                    {r === "today" ? "Today" : r}
                  </button>
                ))}
              </div>

              {config.filters.length > 0 && (
                <DashboardFilters
                  filters={config.filters}
                  values={filters}
                  onChange={setFilters}
                />
              )}

              {data.chartData && (
                <div className="chart-wrap">
                  <Charts
                    data={data.chartData}
                    label={config.chartTitle}
                    chartType={config.chartType}
                    chartSeries={config.chartSeries}
                  />
                </div>
              )}
            </div>

            <DashboardDetails ref={tableRef} detailData={data} />
          </>
        )}

        {!loading && !error && !data && (
          <div className="kpi-empty-state">
            <p className="kpi-empty-title">No data available</p>
            <p className="kpi-empty-sub">
              No mock data is configured for this metric yet.
            </p>
          </div>
        )}
      </div>

      {(() => {
        const ModalComponent = openModal ? MODAL_MAP[openModal] : null;
        if (!ModalComponent) return null;
        return (
          <ModalComponent
            onClose={() => setOpenModal(null)}
            onSave={MODAL_SAVE_MAP[openModal]}
          />
        );
      })()}
    </div>
  );
};

export default KpiDetail;
