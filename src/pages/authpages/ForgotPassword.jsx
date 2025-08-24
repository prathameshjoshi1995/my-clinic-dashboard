// src/pages/authpages/ForgotPassword.jsx

//React
import { useState, useEffect } from "react";

//Libraries
import { useNavigate } from "react-router-dom";

//Scripts
import Card from "../../components/Card";
import ReusableForm from "../../components/form/ReusableForm";
import { notify } from "../../utils/Notify";

// Example service calls (replace with your actual API services)
import { generateOtp, verifyOtp, updateUserPassword } from "../../services/Api";

// Example form field configs (create these in utils/FormFields.js)
import {
  ForgotUsernameFields,
  OtpFields,
  ResetPasswordFields,
} from "../../utils/FormFields";

const ForgotPassword = () => {
  const navigate = useNavigate();
  const [stage, setStage] = useState(1); // 1 = username, 2 = otp, 3 = reset password
  const [formData, setFormData] = useState({
    username: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });

  // ---------- Stage 1: Submit Username ----------
  const handleUsernameSubmit = async (data) => {
    try {
      setFormData((prev) => ({ ...prev, username: data.username }));
      const response = await generateOtp(data.username);

      if (response.data.status) {
        notify("OTP sent successfully", "success");
        setStage(2);
      } else {
        throw new Error(response.data.message);
      }
    } catch (error) {
      notify(error.message, "error");
    }
  };

  // ---------- Stage 2: Verify OTP ----------
  const handleOtpSubmit = async (data) => {
    try {
      setFormData((prev) => ({ ...prev, otp: data.otp }));
      const response = await verifyOtp(formData.username, data.otp);

      if (response.data.status) {
        localStorage.setItem("dh_token", response.data.token);
        notify("OTP verified successfully", "success");
        setStage(3);
      } else {
        throw new Error(response.data.message);
      }
    } catch (error) {
      notify(error.message, "error");
    }
  };

  // ---------- Stage 3: Reset Password ----------
  const handlePasswordSubmit = async (data) => {
    try {
      if (data.newPassword !== data.confirmPassword) {
        throw new Error("Passwords do not match");
      }

      const response = await updateUserPassword(data.newPassword);

      if (response.data.status) {
        notify("Password reset successful", "success");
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

  // ---------- Render Form by Stage ----------
  const renderForm = () => {
    if (stage === 1) {
      return (
        <>
          <ReusableForm
            fields={ForgotUsernameFields}
            onSubmit={handleUsernameSubmit}
            submitButtonText="Next"
            submitButtonClass="btn btn-primary w-100 py-2 mt-3 fw-semibold"
          />

          <p className="text-center mt-4">
            <a href="/login" className="fw-semibold ">
              Back to Login
            </a>
          </p>
        </>
      );
    }

    if (stage === 2) {
      return (
        <>
          <ReusableForm
            fields={OtpFields}
            onSubmit={handleOtpSubmit}
            submitButtonText="Verify OTP"
            submitButtonClass="btn btn-primary w-100 mt-3 py-2 fw-semibold"
          />
          <button
            className="btn border-2 rounded-2xl w-100 border-primary text-primary mt-3"
            onClick={() => setStage(1)}
          >
            ← Back
          </button>
        </>
      );
    }

    if (stage === 3) {
      return (
        <ReusableForm
          fields={ResetPasswordFields}
          onSubmit={handlePasswordSubmit}
          submitButtonText="Reset Password"
          submitButtonClass="btn btn-primary w-100 py-2 mt-3 fw-semibold"
        />
      );
    }
  };

  return (
    <Card className="shadow-lg p-4 p-md-5 pb-md-3 rounded-4 border-0">
      <div className="text-center mb-4">
        <h2 className="text-primary fw-bold">Forgot Password</h2>
        <p className="text-muted">
          {stage === 1 && "Enter your registered username"}
          {stage === 2 && "Enter the OTP sent to your email/phone"}
          {stage === 3 && "Enter your new password"}
        </p>
      </div>
      {renderForm()}
    </Card>
  );
};

export default ForgotPassword;
