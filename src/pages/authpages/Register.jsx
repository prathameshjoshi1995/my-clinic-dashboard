// src/pages/authpages/Register.jsx

//React
import { useEffect } from "react";

//Libraries
import { useNavigate } from "react-router-dom";

//Scripts
import Card from "../../components/Card";
import ReusableForm from "../../components/form/ReusableForm";

import { signUpUser } from "../../services/Api";
import { notify } from "../../utils/Notify";
import { RegisterFields } from "../../utils/FormFields";

const Register = () => {
  const navigate = useNavigate();

  const handleRegister = async (data) => {
    try {
      const response = await signUpUser(
        data.clinicName,
        data.doctorName,
        data.email,
        data.phone,
        data.password,
      );

      if (response.data.status) {
        notify("Registration successful", "success");
        navigate("/login");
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
        <h2 className="text-primary fw-bold">Clinic Registration</h2>
        <p className="text-muted">Create your account to get started</p>
      </div>

      <ReusableForm
        fields={RegisterFields}
        onSubmit={handleRegister}
        submitButtonText="Create Account"
        submitButtonClass="btn btn-primary w-100 py-2 mt-3 fw-semibold"
      />

      <div className="text-center mt-4 pt-3 border-top">
        <p className="text-muted mb-0">
          Already have an account?{" "}
          <a
            href="/login"
            className="text-primary fw-semibold text-decoration-none"
          >
            Sign In
          </a>
        </p>
      </div>
    </Card>
  );
};

export default Register;
