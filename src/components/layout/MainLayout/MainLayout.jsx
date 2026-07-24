import { Outlet } from "react-router-dom";
import { useSidebar } from "../../../context/SidebarContext";
import Sidebar from "../Sidebar/Sidebar";
import { ToastContainer } from "../../Dashboard/Dashboard/Dashboard";
import "./MainLayout.css";

const MainLayout = () => {
  const { collapsed, mobileOpen, isCompact } = useSidebar();

  const shellClasses = [
    "app-shell",
    "d-flex",
    isCompact && mobileOpen ? "sidebar-open" : "",
    !isCompact && collapsed ? "sidebar-collapsed" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={shellClasses}>
      <Sidebar />
      <main className="main d-flex flex-column overflow-y-auto">
        <Outlet />
      </main>
      <ToastContainer />
    </div>
  );
};

export default MainLayout;
