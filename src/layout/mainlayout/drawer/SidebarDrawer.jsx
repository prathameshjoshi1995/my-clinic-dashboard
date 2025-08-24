// src/mainlayout/drawer/SidebarDrawer.jsx

//Scripts
import SidebarHeader from "./SidebarHeader";
import SidebarMenu from "./SidebarMenu";

const SidebarDrawer = ({ isCollapsed, onNavigate }) => {
  return (
    <aside className="bg-[#6984ec] text-white h-full flex flex-col shadow-2xl">
      <SidebarHeader isCollapsed={isCollapsed} />
      <SidebarMenu isCollapsed={isCollapsed} onNavigate={onNavigate} />
    </aside>
  );
};

export default SidebarDrawer;
