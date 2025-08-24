// src/forms/PatientAddEditForm.jsx

//React
import { useEffect } from "react";

//Libraries
import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faXmark } from "@fortawesome/free-solid-svg-icons";

//Scripts

import ReusableForm from "../components/form/ReusableForm";
import { createPatient } from "../services/Api";
import { notify } from "../utils/Notify";
import { PatientAddEditFields } from "../utils/FormFields";

const PatientAddEditForm = ({closeModal}) => {
  const navigate = useNavigate();

  const handlePatientAddEdit = async (data) => {
    try {
      const response = await createPatient(
        data.name,
        data.email,
        data.phone,
        data.gender,
        data.dob,
        data.height,
        data.weight,
        data.bloodGroup,
        data.occupation,
        data.allergies,
        data.city
      );

      if (response.data.status) {
        notify("Info Added successfully", "success");
        navigate("/patients");
      } else {
        throw new Error(response.data.message);
      }
    } catch (error) {
      notify(error.message, "error");
    }
  };

  useEffect(() => {}, []);

  return (
    <>
      <div className="text-center mb-4 d-flex ">
        <h2 className="text-primary fw-bold flex-1">Patient Details</h2>
        <button className="mb-2" onClick={() => closeModal()}><FontAwesomeIcon icon={faXmark} size="lg" /></button>
      </div>

      <ReusableForm 
        fields={PatientAddEditFields}
        onSubmit={handlePatientAddEdit}
        submitButtonText="Create Submit"
        submitButtonClass="btn btn-primary w-50 d-block m-auto py-2 mt-3 fw-semibold"
      />
    </>
  );
};

export default PatientAddEditForm;
