import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import PatientAddEditForm from "../../forms/PatientAddEditForm";
import PatientsTable from "./PatientsTable";
import { useOutletContext } from "react-router-dom";
import { faUserPlus } from "@fortawesome/free-solid-svg-icons";

const Patients = () => {
  const { openModal } = useOutletContext();

  // const [reloadCounter, setReloadCounter] = useState(0);

  return (
    <div>
      <h1 className="mb-3">Patients</h1>
      <button
        className="mb-3 bg-[#6984EC] text-white font-medium rounded-5 py-2 px-3"
        onClick={() => openModal(PatientAddEditForm)}
      >
        <FontAwesomeIcon icon={faUserPlus} size="lg" /> Create Patient
        
      </button>
      <PatientsTable />
    </div>
  );
};

export default Patients;
