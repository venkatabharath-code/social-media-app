import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import "./SidebarItem.css";

const SidebarItem = ({ to, icon: Icon, label, badge, collapsed = false }) => {
  const [pulsing, setPulsing] = useState(false);

  useEffect(() => {
    if (badge != null) {
      setPulsing(true);
      const timer = setTimeout(() => setPulsing(false), 600);
      return () => clearTimeout(timer);
    }
  }, [badge]);

  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `nav-item d-flex align-items-center${isActive ? " active" : ""}${collapsed ? " nav-item-collapsed" : ""}`
      }
      title={collapsed ? label : undefined}
      aria-label={collapsed ? label : undefined}
    >
      {Icon && <Icon strokeWidth={2} />}
      <span className="nav-label">{label}</span>
      {badge != null && (
        <span className={`nav-badge ${pulsing ? "nav-badge-pulse" : ""}`}>
          {badge}
        </span>
      )}
    </NavLink>
  );
};

export default SidebarItem;
