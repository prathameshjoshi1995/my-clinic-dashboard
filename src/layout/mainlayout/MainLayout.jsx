// src/mainlayout/MainLayout.jsx

//React
import { useEffect, useState } from "react";

//Libraries
import { Outlet, useLocation } from "react-router-dom";

//Scripts
import GlobalModal from "./modals/GlobalModal";
import Header from "./header/Header";
import SidebarDrawer from "./drawer/SidebarDrawer";
import { getUserDetails } from "../../services/Api";

const MainLayout = () => {
  const { pathname } = useLocation();

  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const [formData, setFormData] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [clinicName, setClinicName] = useState("");
  const [doctorName, setDoctorName] = useState("");

  const _getUserDetails = async () => {
    try {
      var response = await getUserDetails();

      if (response.data.status) {
        setClinicName(response.data.clinicName);
        setDoctorName(response.data.doctorName);
      } else {
        throw new Error(response.data.message);
      }
    } catch (err) {
      console.error(err);
      window.location.href = "/login";
    }
  };

  // Toggle function
  const toggleSidebar = () => {
    if (window.innerWidth < 768) {
      // Mobile: toggle overlay with fully expanded sidebar
      setIsMobileOpen((prev) => !prev);
      setIsCollapsed(false); // Ensure mobile sidebar is always expanded when open
    } else {
      // Tablet/Desktop: toggle collapse
      setIsCollapsed((prev) => !prev);
    }
  };

  const closeModal = () => {
    setFormData(null);
    setIsModalOpen(false);
  };

  const openModal = (form, props = {}) => {
    setFormData({ form, props });
    setIsModalOpen(true);
  };

  // Redirect `/` → `/dashboard`
  useEffect(() => {
    if (pathname === "/") {
      window.location.href = "/dashboard";
    }
  }, [pathname]);

  // useEffect(() => {
  //   _getUserDetails();
  // }, []);

  // Detect screen size and adjust sidebar default state
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        // Large screens: always open
        setIsCollapsed(false);
        setIsMobileOpen(false);
      } else if (window.innerWidth >= 768) {
        // Medium screens: collapsed by default, but visible
        setIsCollapsed(true);
        setIsMobileOpen(false);
      } else {
        // Mobile screens: off-canvas
        setIsCollapsed(false); // Mobile sidebar should be fully expanded when open
        setIsMobileOpen(false);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="bg-slate-50 flex min-h-screen">
      {/* Mobile Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div
        className={`
          fixed md:static lg:static top-0 left-0 h-screen bg-white shadow-lg z-50
          transition-all duration-300
          ${
            isMobileOpen
              ? "translate-x-0"
              : "-translate-x-full md:translate-x-0 lg:translate-x-0"
          }
          ${isCollapsed ? "w-20" : "w-64"}
        `}
      >
        <SidebarDrawer
          isCollapsed={isCollapsed}
          onNavigate={() => setIsMobileOpen(false)}
        />
      </div>

      {/* Main Content */}
      <div className="flex-grow flex flex-col bg-slate-50 min-h-screen">
        <Header
          toggleSidebar={toggleSidebar}
          isCollapsed={isCollapsed}
          isMobileOpen={isMobileOpen}
          clinicName={clinicName}
          doctorName={doctorName}
        />
        <div className="flex-grow flex flex-col w-full p-4 sm:p-6">
          <Outlet context={{ openModal }} />
          {isModalOpen && (
            <GlobalModal closeModal={closeModal}>
              {(() => {
                const FormComponent = formData.form;
                return (
                  <FormComponent {...formData.props} closeModal={closeModal} />
                );
              })()}
            </GlobalModal>
          )}
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
