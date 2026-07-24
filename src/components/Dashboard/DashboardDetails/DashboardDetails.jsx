import { useState, forwardRef, useImperativeHandle } from "react";
import { ChevronUp, ChevronDown, Search } from "lucide-react";
import { STATUS_BADGE, DETAILS_PAGE_SIZE } from "../../../data/dashboardUiData";
import "./DashboardDetails.css";

const Badge = ({ value }) => (
  <span className={`status-badge ${STATUS_BADGE[value] ?? "badge-neutral"}`}>
    {value}
  </span>
);

const renderCell = (col, val) => {
  if (col === "verified") {
    return val ? (
      <span className="status-badge badge-success">Approved</span>
    ) : (
      <span className="status-badge badge-error">Rejected</span>
    );
  }
  if (["status", "severity", "risk"].includes(col)) {
    return <Badge value={val} />;
  }
  return val ?? "—";
};

const DashboardDetails = forwardRef(({ detailData = null }, ref) => {
  const [search, setSearch] = useState("");
  const [sortCol, setSortCol] = useState(null);
  const [sortDir, setSortDir] = useState("asc");
  const [page, setPage] = useState(0);

  useImperativeHandle(ref, () => ({
    getExportData: () => ({
      cols: detailData?.cols ?? [],
      rows: detailData?.rows ?? [],
    }),
  }));

  if (!detailData?.rows) return null;

  let rows = detailData.rows.filter(
    (row) =>
      search === "" ||
      detailData.cols.some((col) =>
        String(row[col] ?? "")
          .toLowerCase()
          .includes(search.toLowerCase()),
      ),
  );

  if (sortCol) {
    rows = [...rows].sort((a, b) => {
      const av = String(a[sortCol] ?? "");
      const bv = String(b[sortCol] ?? "");
      return sortDir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
    });
  }

  const totalPages = Math.ceil(rows.length / DETAILS_PAGE_SIZE);
  const pageRows = rows.slice(
    page * DETAILS_PAGE_SIZE,
    (page + 1) * DETAILS_PAGE_SIZE,
  );

  const handleSort = (col) => {
    if (sortCol === col) {
      setSortDir((d) => (d === "asc" ? "desc" : "asc"));
    } else {
      setSortCol(col);
      setSortDir("asc");
    }
    setPage(0);
  };

  const handleSearch = (e) => {
    setSearch(e.target.value);
    setPage(0);
  };

  return (
    <div className="card table-card detail-table">
      <div className="table-toolbar">
        <div className="table-search-wrap">
          <Search className="table-search-icon" />
          <input
            className="table-search"
            type="text"
            placeholder="Search records…"
            value={search}
            onChange={handleSearch}
          />
        </div>
        <span className="table-count">
          {rows.length} record{rows.length !== 1 ? "s" : ""}
        </span>
      </div>

      <table>
        <thead>
          <tr>
            {detailData.cols.map((col) => (
              <th
                key={col}
                className="sortable-th"
                onClick={() => handleSort(col)}
              >
                <span className="th-content">
                  {col}
                  {sortCol === col &&
                    (sortDir === "asc" ? (
                      <ChevronUp className="sort-icon" />
                    ) : (
                      <ChevronDown className="sort-icon" />
                    ))}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {pageRows.length ? (
            pageRows.map((row, i) => (
              <tr key={row.id ?? row.name ?? i}>
                {detailData.cols.map((col) => (
                  <td key={col}>{renderCell(col, row[col])}</td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={detailData.cols.length} className="empty-row">
                {search ? "No records match your search." : "No records found."}
              </td>
            </tr>
          )}
        </tbody>
      </table>

      {totalPages > 1 && (
        <div className="table-pagination">
          <button
            className="pagination-btn"
            disabled={page === 0}
            onClick={() => setPage((p) => p - 1)}
          >
            Prev
          </button>
          <span className="pagination-info">
            Page {page + 1} of {totalPages}
          </span>
          <button
            className="pagination-btn"
            disabled={page >= totalPages - 1}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
});

export default DashboardDetails;
