//src/layout/mainlayout/drawer/SidebarHeader

//Libraries
import { FaHospitalSymbol } from "react-icons/fa";

const SidebarHeader = ({ isCollapsed }) => {
  return (
    <div className="flex items-center justify-center py-6 px-4 bg-[#6984EC] text-white">
      {!isCollapsed ? (
        <div className="flex items-center gap-2">
          <div className="flex items-center justify-center w-10 h-10 mb-4 rounded-lg bg-white text-[#6984EC]">
            <FaHospitalSymbol size={22} />
          </div>
          <div className="mt-1">
            <span className="text-5xl font-extralight">CLINIC</span>
            <p className="text-xs opacity-80">Patient Care</p>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-white  text-[#6984EC]">
          <FaHospitalSymbol size={22} />
        </div>
      )}
    </div>
  );
};

export default SidebarHeader;
