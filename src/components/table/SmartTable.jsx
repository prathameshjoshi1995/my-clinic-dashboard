// // Libraries
import { useMemo, useState, useEffect } from "react";
import PropTypes from "prop-types";
import {
  Table,
  Form,
  Button,
  Dropdown,
  ButtonGroup,
  Spinner,
  Pagination,
  InputGroup,
  OverlayTrigger,
  Tooltip,
} from "react-bootstrap";

/**
 * Column definition:
 * {
 *   accessorKey: "email",               // required: path in row object (supports dot path)
 *   header: "Email",                    // required
 *   enableSorting?: true,               // default true
 *   filterType?: "text" | "select" | "date" | "number", // default "text"
 *   options?: [{label, value}],         // for select filter
 *   width?: string,                     // e.g., "180px"
 *   Cell?: ({ value, row }) => JSX,     // custom cell renderer
 *   align?: "start" | "center" | "end", // cell text alignment
 *   visible?: boolean,                  // default true
 * }
 */

function get(obj, path) {
  return path.split(".").reduce((acc, k) => (acc ? acc[k] : undefined), obj);
}

function downloadCSV(filename, rows) {
  const escapeCSV = (val) => {
    if (val == null) return "";
    const str = String(val);
    if (str.includes('"') || str.includes(",") || str.includes("\n")) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };
  const csv = rows.map((r) => r.map(escapeCSV).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.setAttribute("download", filename);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

const densityHeights = {
  compact: "py-1",
  comfy: "py-2",
  spacious: "py-3",
};

const SmartTable = ({
  columns: inputColumns,
  data,
  loading = false,
  pageSizeOptions = [10, 20, 50],
  initialPageSize = 10,
  initialDensity = "comfy",
  serverMode = false, // if true => onQueryChange drives external fetch
  totalRows = undefined, // required in serverMode
  onQueryChange = undefined, // ({page,pageSize,sortBy,sortDir,filters,globalSearch})
  rowKey = (row, idx) => row.id ?? idx,
  onRowClick = undefined,
  renderRowActions = undefined, // (row) => JSX
  className = "",
  toolbarTitle = "Data",
}) => {
  const normalizedCols = useMemo(
    () =>
      inputColumns.map((c) => ({
        enableSorting: true,
        filterType: "text",
        visible: true,
        align: "start",
        ...c,
      })),
    [inputColumns]
  );

  // Visibility
  const [visibleCols, setVisibleCols] = useState(() =>
    normalizedCols.reduce((acc, c) => {
      acc[c.accessorKey] = c.visible !== false;
      return acc;
    }, {})
  );

  // Sorting
  const [sortBy, setSortBy] = useState(null); // accessorKey
  const [sortDir, setSortDir] = useState("asc"); // "asc" | "desc"

  // Filters
  const [globalSearch, setGlobalSearch] = useState("");
  const [filters, setFilters] = useState({}); // { accessorKey: value }

  // Pagination
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(initialPageSize);

  // Density
  const [density, setDensity] = useState(initialDensity);

  // Whenever filters/sort/page change in serverMode – notify parent
  useEffect(() => {
    if (!serverMode || !onQueryChange) return;
    onQueryChange({
      page,
      pageSize,
      sortBy,
      sortDir,
      filters,
      globalSearch,
    });
  }, [
    serverMode,
    page,
    pageSize,
    sortBy,
    sortDir,
    filters,
    globalSearch,
    onQueryChange,
  ]);

  // Client-side processing
  const processed = useMemo(() => {
    if (serverMode)
      return { rows: data ?? [], total: totalRows ?? data?.length ?? 0 };

    let rows = [...(data ?? [])];

    // Global search
    const visibleColumnDefs = normalizedCols.filter(
      (c) => visibleCols[c.accessorKey]
    );
    if (globalSearch.trim()) {
      const q = globalSearch.toLowerCase();
      rows = rows.filter((row) =>
        visibleColumnDefs.some((col) => {
          const v = get(row, col.accessorKey);
          return v != null && String(v).toLowerCase().includes(q);
        })
      );
    }

    // Column filters
    Object.entries(filters).forEach(([key, val]) => {
      const col = normalizedCols.find((c) => c.accessorKey === key);
      if (!col || val == null || val === "") return;

      rows = rows.filter((row) => {
        const v = get(row, key);
        if (col.filterType === "select") {
          return String(v) === String(val);
        }
        if (col.filterType === "number") {
          return String(v).includes(String(val));
        }
        if (col.filterType === "date") {
          // very simple date match (YYYY-MM-DD)
          return String(v).slice(0, 10) === String(val);
        }
        // text
        return String(v ?? "")
          .toLowerCase()
          .includes(String(val).toLowerCase());
      });
    });

    // Sorting
    if (sortBy) {
      rows.sort((a, b) => {
        const va = get(a, sortBy);
        const vb = get(b, sortBy);
        if (va == null && vb == null) return 0;
        if (va == null) return sortDir === "asc" ? -1 : 1;
        if (vb == null) return sortDir === "asc" ? 1 : -1;
        if (typeof va === "number" && typeof vb === "number") {
          return sortDir === "asc" ? va - vb : vb - va;
        }
        return sortDir === "asc"
          ? String(va).localeCompare(String(vb))
          : String(vb).localeCompare(String(va));
      });
    }

    const total = rows.length;

    // Pagination
    const start = (page - 1) * pageSize;
    const paged = rows.slice(start, start + pageSize);
    return { rows: paged, total };
  }, [
    data,
    serverMode,
    totalRows,
    normalizedCols,
    visibleCols,
    globalSearch,
    filters,
    sortBy,
    sortDir,
    page,
    pageSize,
  ]);

  const totalPages = Math.max(1, Math.ceil((processed.total || 0) / pageSize));

  // Handlers
  const toggleSort = (key, enabled) => {
    if (!enabled) return;
    if (sortBy !== key) {
      setSortBy(key);
      setSortDir("asc");
    } else {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    }
    setPage(1);
  };

  const toggleColumn = (key) => {
    setVisibleCols((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetFilters = () => {
    setGlobalSearch("");
    setFilters({});
    setPage(1);
  };

  const currentVisibleColumns = normalizedCols.filter(
    (c) => visibleCols[c.accessorKey]
  );

  const exportData = () => {
    const headers = currentVisibleColumns.map((c) => c.header);
    const rawRows = serverMode ? data ?? [] : processed?.rows ?? [];
    const rows = rawRows.map((row) =>
      currentVisibleColumns.map((c) => {
        const v = get(row, c.accessorKey);
        return v == null ? "" : v;
      })
    );
    downloadCSV("export.csv", [headers, ...rows]);
  };

  return (
    <div className={`bg-white border rounded-3 shadow-sm p-3 ${className}`}>
      {/* Toolbar */}
      <div className="d-flex align-items-center justify-content-between mb-3">
        <div className="d-flex align-items-center gap-2">
          <h5 className="m-0 text-primary fw-bold">{toolbarTitle}</h5>
          {loading && <Spinner animation="border" size="sm" />}
        </div>

        <div className="d-flex align-items-center gap-2">
          {/* Density */}
          <Dropdown as={ButtonGroup}>
            <Button variant="outline-secondary">Density</Button>
            <Dropdown.Toggle split variant="outline-secondary" />
            <Dropdown.Menu>
              {Object.keys(densityHeights).map((d) => (
                <Dropdown.Item
                  key={d}
                  active={density === d}
                  onClick={() => setDensity(d)}
                >
                  {d}
                </Dropdown.Item>
              ))}
            </Dropdown.Menu>
          </Dropdown>

          {/* Columns */}
          <Dropdown align="end">
            <Dropdown.Toggle variant="outline-secondary">
              Columns
            </Dropdown.Toggle>
            <Dropdown.Menu style={{ maxHeight: 300, overflowY: "auto" }}>
              {normalizedCols.map((c) => (
                <Dropdown.Item as="div" key={c.accessorKey}>
                  <Form.Check
                    type="checkbox"
                    id={`col-${c.accessorKey}`}
                    label={c.header}
                    checked={!!visibleCols[c.accessorKey]}
                    onChange={() => toggleColumn(c.accessorKey)}
                  />
                </Dropdown.Item>
              ))}
            </Dropdown.Menu>
          </Dropdown>

          {/* Export */}
          <Button variant="outline-primary" onClick={exportData}>
            Export CSV
          </Button>
        </div>
      </div>

      {/* Filters Row */}
      <div className="d-flex flex-wrap gap-2 mb-3">
        {/* Global search */}
        <InputGroup style={{ maxWidth: 360 }}>
          <InputGroup.Text>Search</InputGroup.Text>
          <Form.Control
            placeholder="Type to search..."
            value={globalSearch}
            onChange={(e) => {
              setGlobalSearch(e.target.value);
              setPage(1);
            }}
          />
          {globalSearch && (
            <Button
              variant="outline-secondary"
              onClick={() => setGlobalSearch("")}
            >
              ×
            </Button>
          )}
        </InputGroup>

        {/* Per-column filters (visible only) */}
        {currentVisibleColumns.map((col) => (
          <div key={col.accessorKey} style={{ minWidth: 160, visibility: col.allowFilter ? "visible" : "hidden" }}>
            {col.filterType === "select" ? (
              <Form.Select
                value={filters[col.accessorKey] ?? ""}
                onChange={(e) => {
                  setFilters((f) => ({
                    ...f,
                    [col.accessorKey]: e.target.value,
                  }));
                  setPage(1);
                }}
              >
                <option value="">{col.header} — All</option>
                {(col.options ?? []).map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </Form.Select>
            ) : (
              <Form.Control
                type={
                  col.filterType === "date"
                    ? "date"
                    : col.filterType === "number"
                    ? "number"
                    : "text"
                }
                placeholder={`${col.header}`}
                value={filters[col.accessorKey] ?? ""}
                onChange={(e) => {
                  setFilters((f) => ({
                    ...f,
                    [col.accessorKey]: e.target.value,
                  }));
                  setPage(1);
                }}
              />
            )}
          </div>
        ))}

        <Button variant="outline-secondary" onClick={resetFilters}>
          Clear Filters
        </Button>
      </div>

      {/* Table */}
      <div className="table-responsive">
        <Table hover bordered size="sm" className="align-middle">
          <thead className="table-light">
            <tr>
              {/* Selection column could be added here if you like */}
              {currentVisibleColumns.map((col) => {
                const sortable = col.enableSorting !== false;
                const thContent = (
                  <div className="d-flex align-items-center gap-1">
                    <span>{col.header}</span>
                    {sortable && sortBy === col.accessorKey && (
                      <small className="text-muted">
                        {sortDir === "asc" ? "▲" : "▼"}
                      </small>
                    )}
                  </div>
                );
                return (
                  <th
                    key={col.accessorKey}
                    style={{
                      cursor: sortable ? "pointer" : "default",
                      width: col.width,
                    }}
                    onClick={() => toggleSort(col.accessorKey, sortable)}
                    className="user-select-none"
                  >
                    {sortable ? (
                      <OverlayTrigger overlay={<Tooltip>Sort</Tooltip>}>
                        {thContent}
                      </OverlayTrigger>
                    ) : (
                      thContent
                    )}
                  </th>
                );
              })}
              {renderRowActions && <th style={{ width: 1 }}>Actions</th>}
            </tr>
          </thead>

          <tbody className={densityHeights[density]}>
            {!loading && processed.rows?.length === 0 && (
              <tr>
                <td
                  colSpan={
                    currentVisibleColumns.length + (renderRowActions ? 1 : 0)
                  }
                  className="text-center"
                >
                  No data found
                </td>
              </tr>
            )}

            {processed.rows?.map((row, rowIdx) => (
              <tr
                key={rowKey(row, rowIdx)}
                role={onRowClick ? "button" : undefined}
                onClick={onRowClick ? () => onRowClick(row) : undefined}
                className={onRowClick ? "table-row-clickable" : ""}
              >
                {currentVisibleColumns.map((col) => {
                  const value = get(row, col.accessorKey);
                  const content = col.Cell
                    ? col.Cell({ value, row })
                    : value ?? "";
                  const textAlign =
                    col.align === "center"
                      ? "text-center"
                      : col.align === "end"
                      ? "text-end"
                      : "text-start";
                  return (
                    <td
                      key={col.accessorKey}
                      className={textAlign}
                      style={{ width: col.width }}
                    >
                      {content}
                    </td>
                  );
                })}
                {renderRowActions && (
                  <td className="text-nowrap">{renderRowActions(row)}</td>
                )}
              </tr>
            ))}
          </tbody>
        </Table>
      </div>

      {/* Footer: pagination + page size */}
      <div className="d-flex flex-wrap align-items-center justify-content-between gap-2">
        <div className="d-flex align-items-center gap-2">
          <Form.Select
            value={pageSize}
            onChange={(e) => {
              setPageSize(Number(e.target.value));
              setPage(1);
            }}
            style={{ width: 100 }}
          >
            {pageSizeOptions.map((n) => (
              <option key={n} value={n}>
                {n} / page
              </option>
            ))}
          </Form.Select>
          <div className="text-muted small">
            {processed.total ?? 0} total item
            {(processed.total ?? 0) !== 1 ? "s" : ""}
          </div>
        </div>

        <Pagination className="mb-0">
          <Pagination.First disabled={page === 1} onClick={() => setPage(1)} />
          <Pagination.Prev
            disabled={page === 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          />
          <Pagination.Item active>{page}</Pagination.Item>
          <Pagination.Next
            disabled={page === totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          />
          <Pagination.Last
            disabled={page === totalPages}
            onClick={() => setPage(totalPages)}
          />
        </Pagination>
      </div>
    </div>
  );
};

SmartTable.propTypes = {
  columns: PropTypes.array.isRequired,
  data: PropTypes.array,
  loading: PropTypes.bool,
  pageSizeOptions: PropTypes.array,
  initialPageSize: PropTypes.number,
  initialDensity: PropTypes.oneOf(["compact", "comfy", "spacious"]),
  serverMode: PropTypes.bool,
  totalRows: PropTypes.number,
  onQueryChange: PropTypes.func,
  rowKey: PropTypes.func,
  onRowClick: PropTypes.func,
  renderRowActions: PropTypes.func,
  className: PropTypes.string,
  toolbarTitle: PropTypes.string,
};

export default SmartTable;



