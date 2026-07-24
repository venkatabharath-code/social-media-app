import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { pageSizeOptions } from '@/data/reportsData';
import './ReportsPagination.css';

const ReportsPagination = ({ currentPage, totalPages, totalRecords, pageSize, onPageChange, onPageSizeChange }) => {
  return (
    <div className="reports-pagination">
      <div className="pagination-info d-flex align-items-center">
        <span className="pagination-total">Total reports: {totalRecords}</span>
        <div className="pagination-size d-flex align-items-center">
          <label htmlFor="pageSizeSelect">Rows per page:</label>
          <select
            id="pageSizeSelect"
            value={pageSize}
            onChange={(e) => onPageSizeChange(Number(e.target.value))}
            className="pagination-select"
          >
            {pageSizeOptions.map((size) => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="pagination-controls">
        <span className="pagination-status">
          Page {currentPage} of {totalPages}
        </span>
        <div className="pagination-buttons d-flex">
          <button
            className="pagination-btn d-flex align-items-center justify-content-center"
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage <= 1}
            aria-label="Previous page"
          >
            <ChevronLeft size={16} />
          </button>
          <button
            className="pagination-btn d-flex align-items-center justify-content-center"
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage >= totalPages}
            aria-label="Next page"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReportsPagination;
