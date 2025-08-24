// src/pages/dashboard/PatientsTable.jsx
import { useMemo, useState } from "react";
import SmartTable from "../../components/table/SmartTable";
import { Button } from "react-bootstrap";

const PatientsTable = () => {
  // Sample data
  const [rows] = useState([
    { id: 1, name: "John Doe", email: "john@abc.com", age: 32, status: "Active", createdAt: "2024-12-10" },
    { id: 2, name: "Jane Smith", email: "jane@abc.com", age: 28, status: "Inactive", createdAt: "2025-01-05" },
    // ...
  ]);

  const columns = useMemo(
    () => [
      { accessorKey: "name", header: "Name", allowFilter:true },
      { accessorKey: "email", header: "Email" },
      { accessorKey: "age", header: "Age", filterType: "number", align: "end", width: "100px" },
      {
        accessorKey: "status",
        header: "Status",
        filterType: "select",
        options: [
          { label: "Active", value: "Active" },
          { label: "Inactive", value: "Inactive" },
        ],
      },
      { accessorKey: "createdAt", header: "Created", filterType: "date", width: "140px" },
    ],
    []
  );

  return (
    <SmartTable
      toolbarTitle="Patients"
      columns={columns}
      data={rows}
      renderRowActions={(row) => (
        <>
          <Button size="sm" variant="outline-primary" className="me-1" onClick={() => alert(`View ${row.name}`)}>
            View
          </Button>
          <Button size="sm" variant="outline-danger" onClick={() => alert(`Delete ${row.name}`)}>
            Delete
          </Button>
        </>
      )}
    />
  );
};

export default PatientsTable;
