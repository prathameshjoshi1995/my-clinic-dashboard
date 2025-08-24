import { useEffect, useState } from "react";

// project import
import DataTable from "../../components/table/DataTable";

import { getPatients } from '../../services/Api';

import { toast } from "react-toastify";

// ==============================|| Patients Table ||============================== //

const PatientsTable = ({ reloadCounter }) => {
  const columns = [
    { id: "index", label: "Sr. No.", minWidth: 50, align: "center", filter: false },
    { id: "name", label: "Name", minWidth: 100, align: "center" },
    { id: "gender", label: "Gender", minWidth: 100, align: "center" },
    { id: "height", label: "Height", minWidth: 100, align: "center" },
    { id: "weight", label: "Weight", minWidth: 100, align: "center" },
    { id: "age", label: "Age", minWidth: 100, align: "center" },
    { id: "email", label: "Email", minWidth: 100, align: "center" },
    { id: "mobile", label: "Mobile", minWidth: 100, align: "center" },
    { id: "city", label: "City", minWidth: 100, align: "center" },
    { id: "pending", label: "Pending", minWidth: 100, align: "center" },
  ];
  const [rows, setRows] = useState([]);

  const [firstRender, setFirstRender] = useState(false);

  const [idCap, setIdCap] = useState(0);
  const [rowCount, setRowCount] = useState(0);
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 10,
  });

  const [isLoading, setIsLoading] = useState(false);
  const [isRefetching, setIsRefetching] = useState(false);

  const [columnFilters, setColumnFilters] = useState([]);
  const [globalFilter, setGlobalFilter] = useState("");

  const handleReload = async () => {
    if (idCap === 0) {
      if (pagination.pageIndex === 0) {
        fetchData();
      } else {
        setPagination({ pageIndex: 0, pageSize: pagination.pageSize });
      }
    } else {
      setIdCap(0);
    }
  };

  const getSearchParameters = () => {
    const _columnFilters = [];

    if (columnFilters && columnFilters.length > 0)
      columnFilters.forEach((column) => _columnFilters.push(column));

    _columnFilters.push({ id: "", value: globalFilter });

    return _columnFilters;
  };

  const fetchData = async () => {
    try {
      if (!rows.length) {
        setIsLoading(true);
      } else {
        setIsRefetching(true);
      }

      var response = await getPatients(
        pagination.pageIndex + 1,
        idCap,
        pagination.pageSize,
        getSearchParameters()
      );

      if (response.data.status) {
        const _rows = [];

        response.data.data.forEach((row, index) => {
          _rows.push({
            index: pagination.pageIndex * pagination.pageSize + (index + 1),
            data: row,
            name: row.name,
            gender: row.gender,
            height: row.height,
            weight: row.weight,
            age: row.age,
            email: row.emailId,
            mobile: row.mobile,
            city: row.city,
            pending: row.pending,
            actions: [],
          });
        });

        setRows(_rows);
        setRowCount(response.data.count);

        // const table = document.querySelector("table");
        // table?.scrollIntoView(true);
      } else {
        throw new Error(response.data.message);
      }
    } catch (err) {
      //   showError(err.message);
      toast.error("Something went wrong");
    }

    setIsLoading(false);
    setIsRefetching(false);

    setFirstRender(true);
  };

  useEffect(() => {
    fetchData();

    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    if (firstRender) {
      fetchData();
    }

    // eslint-disable-next-line
  }, [
    pagination.pageSize,
    pagination.pageIndex,
    columnFilters,
    globalFilter,
    reloadCounter,
  ]);

  useEffect(() => {
    if (firstRender) {
      if (idCap === 0) handleReload();
    }

    // eslint-disable-next-line
  }, [idCap]);

  return (
    <DataTable
      rows={rows}
      columns={columns}
      rowCount={rowCount}
      pagination={pagination}
      setPagination={setPagination}
      isPaginationEnabled={true}
      columnFilters={columnFilters}
      setColumnFilters={setColumnFilters}
      globalFilter={globalFilter}
      setGlobalFilter={setGlobalFilter}
      isLoading={isLoading}
      isRefetching={isRefetching}
      handleReload={handleReload}
    />
  );
};

export default PatientsTable;
