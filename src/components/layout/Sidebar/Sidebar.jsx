import {
  LayoutDashboard,
  Flag,
  AlertTriangle,
  ShieldCheck,
  MessageSquareWarning,
  LifeBuoy,
  KeyRound,
  ScrollText,
  Settings,
  Moon,
  Sun,
  ChevronLeft,
  ChevronRight,
  X,
} from "lucide-react";
import { useState, useEffect } from "react";
import { useTheme } from "../../../context/ThemeContext";
import { useSidebar } from "../../../context/SidebarContext";
import { getKpiBadgeCounts } from "../../../data/dashboardData";
import SidebarItem from "../SidebarItem/SidebarItem";
import "./Sidebar.css";

const NAV_SECTIONS = [
  {
    items: [{ to: "/dashboard", icon: LayoutDashboard, label: "Dashboard" }],
  },
  {
    label: "Trust & Safety",
    items: [
      {
        to: "/moderation",
        icon: Flag,
        label: "Content Moderation",
        badgeKey: "moderation",
      },
      {
        to: "/reports",
        icon: AlertTriangle,
        label: "Reports",
        badgeKey: "reports",
      },
      {
        to: "/verification",
        icon: ShieldCheck,
        label: "Verification",
        badgeKey: "verification",
      },
      {
        to: "/message-safety",
        icon: MessageSquareWarning,
        label: "Message Safety",
      },
    ],
  },
  {
    label: "Support",
    items: [
      {
        to: "/support",
        icon: LifeBuoy,
        label: "Support Agent Desk",
        badgeKey: "tickets",
      },
    ],
  },
  {
    label: "Administration",
    items: [
      {
        to: "/roles-permissions",
        icon: KeyRound,
        label: "Roles & Permissions",
      },
      { to: "/audit-logs", icon: ScrollText, label: "Audit Logs" },
      { to: "/settings", icon: Settings, label: "Settings" },
    ],
  },
];

const Sidebar = () => {
  const { theme, toggleTheme } = useTheme();
  const { collapsed, mobileOpen, isCompact, toggle, closeMobile } =
    useSidebar();
  const [badgeCounts, setBadgeCounts] = useState(() => getKpiBadgeCounts());

  useEffect(() => {
    const handleUpdate = () => {
      setBadgeCounts(getKpiBadgeCounts());
    };
    window.addEventListener("dashboard-data-updated", handleUpdate);
    return () =>
      window.removeEventListener("dashboard-data-updated", handleUpdate);
  }, []);

  const getBadgeValue = (item) => {
    if (item.badgeKey && badgeCounts[item.badgeKey] !== undefined) {
      return badgeCounts[item.badgeKey];
    }
    return item.badge;
  };

  const sidebarClasses = [
    "sidebar",
    "d-flex",
    "flex-column",
    collapsed && !isCompact ? "collapsed" : "",
    isCompact && mobileOpen ? "mobile-open" : "",
    isCompact && !mobileOpen ? "mobile-hidden" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <>
      {isCompact && mobileOpen && (
        <div
          className="sidebar-overlay"
          onClick={closeMobile}
          onKeyDown={(e) => e.key === "Escape" && closeMobile()}
        />
      )}
      <aside className={sidebarClasses} aria-label="Sidebar navigation">
        <header className="sidebar-header">
          <svg
            className="logo"
            viewBox="0 0 32 32"
            fill="none"
            aria-hidden="true"
          >
            <rect
              x="2"
              y="2"
              width="28"
              height="28"
              rx="8"
              stroke="currentColor"
              strokeWidth="2"
            />
            <path
              d="M10 20L14 12L18 18L22 10"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          <span className="brand">Sentinel Admin</span>

          {isCompact && (
            <button
              className="sidebar-close-btn"
              onClick={closeMobile}
              aria-label="Close sidebar"
            >
              <X />
            </button>
          )}
          {!isCompact && (
            <button
              className="sidebar-collapse-btn"
              onClick={toggle}
              aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              {collapsed ? <ChevronRight /> : <ChevronLeft />}
            </button>
          )}
        </header>

        <nav className="sidebar-nav">
          {NAV_SECTIONS.map((section) => (
            <div key={section.label ?? "home"} className="nav-group">
              {section.label && (
                <div className="nav-label">{section.label}</div>
              )}
              <ul>
                {section.items.map((item) => (
                  <li key={item.to}>
                    <SidebarItem
                      {...item}
                      badge={getBadgeValue(item)}
                      collapsed={collapsed}
                    />
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </nav>

        <footer className="sidebar-footer">
          <div className="avatar">RK</div>
          <div className="admin-meta">
            <div className="admin-name">Riya Kapoor</div>
            <div className="admin-role">Super Admin</div>
          </div>
          <button
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
            className="theme-toggle"
          >
            {theme === "dark" ? (
              <Sun className="theme-icon" />
            ) : (
              <Moon className="theme-icon" />
            )}
          </button>
        </footer>
      </aside>
    </>
  );
};

export default Sidebar;
