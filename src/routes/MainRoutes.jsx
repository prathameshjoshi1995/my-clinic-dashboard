//src/routes/MainRoutes.js

//Layout
import MainLayout from "../layout/mainlayout/MainLayout";

//Scripts
import Dashboard from "../pages/Dashboard/Dashboard";
import Users from "../pages/dashboardpages/Users";
import Reports from "../pages/dashboardpages/Reports"
// import PatientsTable from "../pages/dashboardpages/PatientsTable";
import Patients from "../pages/patients/Patients";
// import PatientAddEditForm from "../forms/PatientAddEditForm";

const MainRoutes = {
  path: "/",
  element: <MainLayout />, // This contains Header + Sidebar Drawer
  children: [
    {
      path: "dashboard",
      element: <Dashboard />,
    },
    {
      path: "users",
      element: <Users />,
    },
    {
      path: "reports",
      element: <Reports />,
    },
    {
      path: "patients",
      element: <Patients />,
    },
    
  ],
};

export default MainRoutes;
