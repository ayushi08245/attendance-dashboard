import { useState } from "react";
import { Outlet, useNavigate, useLocation } from "react-router-dom";
import Sidebar from "../Sidebar/Sidebar";
import Navbar from "../Navbar/Navbar";
import "./Layout.css";

function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); // open by default
  const navigate = useNavigate();
  const location = useLocation();

  // derive activeMenu from current path, e.g. "/attendance" -> "attendance"
  const activeMenu = location.pathname.replace("/", "") || "attendance";

  const handleSelectMenu = (key) => {
    navigate(`/${key}`);
  };

  return (
    <div className="app-layout">
      <Sidebar
        isOpen={isSidebarOpen}
        activeMenu={activeMenu}
        onSelectMenu={handleSelectMenu}
      />
      <div className="main-content">
        <Navbar onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)} />
        <div className="page-content">
          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default Layout;