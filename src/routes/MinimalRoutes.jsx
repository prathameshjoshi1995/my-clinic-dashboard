//src/routes/MinimalRoutes

//Scripts
import MinimalLayout from "../layout/MinimalLayout";

import Login from "../pages/authpages/Login";
import Register from "../pages/authpages/Register";
import ForgotPassword from "../pages/authpages/ForgotPassword";

// ==============================|| ROUTING ||============================== //

const MinimalRoutes = {
  path: "/",
  element: <MinimalLayout />,
  children: [
    {
      path: "login",
      element: <Login />,
    },
    {
      path: "register",
      element: <Register />,
    },
    {
      path: "forgot-password",
      element: <ForgotPassword />,
    }
  ],
};

export default MinimalRoutes;
