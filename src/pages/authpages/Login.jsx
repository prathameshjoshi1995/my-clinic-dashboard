// src/pages/authpages/Login.jsx

//React
import { useEffect } from "react";

//Libraries
import { useNavigate } from "react-router-dom";

//Scripts
import Card from "../../components/Card";
import ReusableForm from "../../components/form/ReusableForm";

import { verifyUser, getUserDetails } from "../../services/Api";
import { notify } from "../../utils/Notify";
import { LoginFields } from "../../utils/FormFields";

const Login = () => {
  const navigate = useNavigate();

  const handleLogin = async (data) => {
    try {
      const response = await verifyUser(data.username, data.password);

      if (response.data.status) {
        localStorage.setItem("dh_token", response.data.token);

        notify("Login successful", "success");
        navigate("/dashboard");
      } else {
        throw new Error(response.data.message);
      }
    } catch (error) {
      notify(error.message, "error");
    }
  };

  useEffect(() => {
    localStorage.clear();
  }, []);

  return (
    <Card className="shadow-lg p-4 p-md-3 rounded-4 border-0">
      <div className="text-center mb-4">
        <h2 className="text-primary fw-bold">Login</h2>
        <p className="text-muted">Sign in to your account</p>
      </div>

      <ReusableForm
        fields={LoginFields}
        onSubmit={handleLogin}
        submitButtonText="Login"
        submitButtonClass="btn btn-primary w-100 py-2  fw-semibold"
      />

      <div className="text-center mt-4 pt-3 border-top">
        <p className="text-muted mb-0">
          Don't have an account?{" "}
          <a
            href="/register"
            className="text-primary fw-semibold text-decoration-none"
          >
            Register
          </a>
        </p>
      </div>
    </Card>
  );
};

export default Login;
