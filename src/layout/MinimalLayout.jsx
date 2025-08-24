// src/layout/MinimalLayout.jsx
import { Outlet } from "react-router-dom";
import Lottie from "lottie-react";
import FormImage from "../assets/animations/FormImage.json";

const MinimalLayout = () => {
  return (
    <div className="container-fluid min-vh-100 bg-light d-flex align-items-center py-4 py-lg-0">
      <div className="container">
        <div className="row align-items-center justify-content-center">
          {/* Lottie Section */}
          <div className="col-lg-6 d-none d-lg-block text-start">
            <Lottie
              animationData={FormImage}
              loop
              autoplay
              style={{ width: "100%", maxWidth: "580px" }}
            />
          </div>

          {/* Form Section */}
          <div className="col-12 col-lg-6 d-flex justify-content-center">
            <div className="w-100" style={{ maxWidth: "500px" }}>
              <Outlet />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MinimalLayout;
