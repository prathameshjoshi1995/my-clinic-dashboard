// src/mainlayout/header/Header.jsx

//Libraries
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars } from "@fortawesome/free-solid-svg-icons";

//Assets
import profileImage from "../../../assets/profileImage.png";

const Header = ({ toggleSidebar, isCollapsed, isMobileOpen, clinicName, doctorName }) => {
  return (
    <header className="bg-[#f2f5fc] shadow-md px-4 py-2">
      <div className="flex items-center justify-between w-full">
        {/* Left: Toggle + Heading */}
        <div className="flex items-center w-75 w-sm-auto " >
          {/* Toggle button visible < lg, hidden when mobile sidebar is open */}
          <button
            className={`btn bg-[#f2f5f6] border-0 me-2 block lg:hidden  ${
              isMobileOpen ? 'hidden' : ''
            }`}
            onClick={toggleSidebar}
          >
            <FontAwesomeIcon icon={faBars} />
          </button>

          {/* Responsive heading - centered on mobile */}
          <h3 className="font-bold text-gray-800 mb-0 text-sm sm:text-base md:text-lg lg:text-xl md:ml-0 ml-0 mr-auto">
            {clinicName}
          </h3>
        </div>

        {/* Right: Profile - hidden on mobile, visible on md and up */}
        <div className="hidden md:flex items-center gap-2 sm:gap-3">
          <img
            src={profileImage}
            alt="Profile"
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full"
          />
          <span className="text-gray-700 font-medium text-xs sm:text-sm md:text-base lg:text-lg truncate max-w-[150px] sm:max-w-none">
            {doctorName}
          </span>
        </div>
      </div>
    </header>
  );
};

export default Header;
