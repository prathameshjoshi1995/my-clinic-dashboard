import { useState } from "react";

import { Confirm } from "react-admin";

// material-ui
import { Box, Button, Tooltip, IconButton } from "@mui/material";

import { MaterialReactTable } from "material-react-table";

import ViewIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import CopyIcon from "@mui/icons-material/CopyAll";
import DeleteIcon from "@mui/icons-material/Delete";
import BlockIcon from "@mui/icons-material/Block";
import RefreshIcon from "@mui/icons-material/Refresh";
import DoneIcon from "@mui/icons-material/Done";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";
import CloseIcon from "@mui/icons-material/Close";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";

const DataTable = ({
  tableHeight,
  rows,
  columns,
  rowCount,
  pagination,
  setPagination,
  isPaginationEnabled,
  OnDragEnd,
  isRowOrderingEnabled,
  columnFilters,
  setColumnFilters,
  globalFilter,
  setGlobalFilter,
  isLoading,
  isRefetching,
  hideToolbars,
  handleEdit,
  handlePlay,
  handleCopy,
  handleDelete,
  handleView,
  handleBan,
  handleApprove,
  handleDeny,
  handleReload,
  handleDefaultPlan,
  handleSelectRow,
  handleSetResult,
}) => {
  const [showDialog, setShowDialog] = useState(false);
  const [selectedData, setSelectedData] = useState();

  const handleConfirm = () => {
    setShowDialog(false);
    handleDelete(selectedData);
  };

  const MRTcolumns = columns.reduce(function (array, column) {
    {
      array.push({
        accessorKey: column.id.toString(),
        header: column.label,
        size: column.minWidth,
        enableColumnFilter: column.filter,
        muiTableBodyCellProps: {
          align: column.align,
          sx: { whiteSpace: column.whiteSpace ? "pre-wrap" : "none" },
        },
        Footer: () => (
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 800,
            }}
          >
            {column.footer}
          </Box>
        ),
      });
    }

    return array;
  }, []);

  const MRTrows = rows.map((row) => {
    row["actions2"] = (
      <Box
        sx={{
          gap: "5px",
          alignItems: "center",
          justifyContent: "center",
          display: row["actions"] ? "flex" : "none",
        }}
      >
        <Tooltip title="View">
          <Button
            onClick={() => handleView(row["data"])}
            sx={{
              display:
                row["actions"] && row["actions"].some((x) => x === "view")
                  ? "block"
                  : "none",
            }}
          >
            <ViewIcon />
          </Button>
        </Tooltip>
        <Tooltip title="Copy">
          <Button
            onClick={() => handleCopy(row["data"])}
            sx={{
              display:
                row["actions"] && row["actions"].some((x) => x === "copy")
                  ? "block"
                  : "none",
            }}
          >
            <CopyIcon />
          </Button>
        </Tooltip>
        <Tooltip title="Edit">
          <Button
            onClick={() => handleEdit(row["data"])}
            sx={{
              display:
                row["actions"] && row["actions"].some((x) => x === "edit")
                  ? "block"
                  : "none",
            }}
          >
            <EditIcon />
          </Button>
        </Tooltip>
        <Tooltip title="Play Info">
          <Button
            onClick={() => handlePlay(row["data"])}
            sx={{
              display:
                row["actions"] && row["actions"].some((x) => x === "play")
                  ? "block"
                  : "none",
            }}
          >
            <PlayCircleIcon />
          </Button>
        </Tooltip>
        <Tooltip title="Delete">
          <Button
            onClick={async () => {
              await setSelectedData(row["data"]);
              setShowDialog(true);
            }}
            sx={{
              display:
                row["actions"] && row["actions"].some((x) => x === "delete")
                  ? "block"
                  : "none",
            }}
          >
            <DeleteIcon />
          </Button>
        </Tooltip>
        <Tooltip title="Ban / Unban">
          <Button
            onClick={() => handleBan(row["data"])}
            sx={{
              display:
                row["actions"] && row["actions"].some((x) => x === "ban")
                  ? "block"
                  : "none",
            }}
          >
            <BlockIcon />
          </Button>
        </Tooltip>
        <Tooltip title="Default">
          <Button
            onClick={() => handleDefaultPlan(row["data"])}
            sx={{
              display:
                row["actions"] && row["actions"].some((x) => x === "default")
                  ? "block"
                  : "none",
            }}
          >
            <DoneIcon />
          </Button>
        </Tooltip>
        <Tooltip title="Approve">
          <Button
            onClick={() => handleApprove(row["data"])}
            sx={{
              display:
                row["actions"] && row["actions"].some((x) => x === "approve")
                  ? "block"
                  : "none",
            }}
          >
            <DoneIcon />
          </Button>
        </Tooltip>
        <Tooltip title="Deny">
          <Button
            onClick={() => handleDeny(row["data"])}
            sx={{
              display:
                row["actions"] && row["actions"].some((x) => x === "deny")
                  ? "block"
                  : "none",
            }}
          >
            <CloseIcon />
          </Button>
        </Tooltip>
        <Tooltip title="Navigate">
          <Button
            onClick={() => handleSelectRow(row["data"])}
            sx={{
              display:
                row["actions"] && row["actions"].some((x) => x === "navigate")
                  ? "block"
                  : "none",
            }}
          >
            <ArrowForwardIcon />
          </Button>
        </Tooltip>
        <Tooltip title="">
          <Button
            variant="contained"
            onClick={() => handleSetResult(row["data"])}
            sx={{
              display:
                row["actions"] && row["actions"].some((x) => x === "setResult")
                  ? "block"
                  : "none",
            }}
          >
            Set Result
          </Button>
        </Tooltip>
      </Box>
    );

    return row;
  });

  return (
    <Box>
      <MaterialReactTable
        columns={MRTcolumns ? MRTcolumns : []}
        data={MRTrows}
        enableStickyHeader={true}
        enableStickyFooter={true}
        enableColumnActions={false}
        enableSorting={false}
        enablePinning={true}
        enableDensityToggle={false}
        enablePagination={isPaginationEnabled}
        enableRowOrdering={isRowOrderingEnabled}
        autoResetPageIndex={false}
        enableFilters={false}
        enableTopToolbar={hideToolbars ? !hideToolbars : true}
        enableBottomToolbar={hideToolbars ? !hideToolbars : true}
        initialState={{
          columnPinning: {
            /*right: ['actions2']*/
          },
          density: "compact",
        }}
        manualFiltering={isPaginationEnabled}
        manualPagination
        onColumnFiltersChange={setColumnFilters}
        onGlobalFilterChange={setGlobalFilter}
        onPaginationChange={setPagination}
        rowCount={rowCount}
        state={{
          columnFilters,
          globalFilter,
          isLoading,
          pagination,
          showProgressBars: isRefetching,
          showSkeletons: false,
        }}
        muiTablePaperProps={{
          sx: {
            maxWidth: "100%",
            m: "auto",
          },
        }}
        muiTableContainerProps={{
          sx: {
            maxHeight: tableHeight ? tableHeight : "55vh",
          },
        }}
        muiTableHeadCellProps={{
          align: "center",
        }}
        muiTableBodyCellProps={{
          align: "center",
          //sx: { whiteSpace: 'pre-wrap' }
        }}
        muiTableBodyRowDragHandleProps={({ table }) => ({
          onDragEnd: () => {
            OnDragEnd(table);
          },
        })}
        renderTopToolbarCustomActions={() => {
          return (
            <div>
              <Tooltip arrow title="Reload">
                <IconButton
                  onClick={() => {
                    handleReload();
                  }}
                >
                  <RefreshIcon />
                </IconButton>
              </Tooltip>
            </div>
          );
        }}
      />

      <Confirm
        isOpen={showDialog}
        loading={false}
        title={`Delete Item`}
        content="Are you sure you want to delete this item?"
        onConfirm={handleConfirm}
        onClose={() => {
          setShowDialog(false);
        }}
        cancel={"Cancel"}
        confirm={"Confirm"}
      />
    </Box>
  );
};

export default DataTable;
