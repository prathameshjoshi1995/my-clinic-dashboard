// src/mainlayout/drawer/SidebarMenu.jsx

//Libraries
import { useNavigate, useLocation } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faTachometerAlt,
  faUsers,
  faChartBar,
  faGear,
} from "@fortawesome/free-solid-svg-icons";

const menuItems = [
  { label: "Dashboard", path: "/dashboard", icon: faTachometerAlt },
  { label: "Users", path: "/users", icon: faUsers },
  { label: "Reports", path: "/reports", icon: faChartBar },
  { label: "Patients", path: "/patients", icon: faUsers },
  { label: "Settings", path: "/settings", icon: faGear },
];

const SidebarMenu = ({ isCollapsed, onNavigate }) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  return (
    <nav className="flex flex-col gap-2 px-3 py-4 flex-grow">
      {menuItems.map((item, idx) => {
        const active = pathname === item.path;
        return (
          <button
            key={idx}
            onClick={() => {
              navigate(item.path);
              if (onNavigate) onNavigate(); // close mobile drawer
            }}
            className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-all 
              ${
                active
                  ? "bg-white text-[#6984EC] shadow-sm"
                  : "text-white/90 hover:bg-white/10 hover:text-white"
              }
            `}
          >
            <FontAwesomeIcon icon={item.icon} size="lg" />
            {!isCollapsed && <span>{item.label}</span>}
          </button>
        );
      })}
    </nav>
  );
};

export default SidebarMenu;
