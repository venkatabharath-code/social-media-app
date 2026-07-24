import React from 'react';
import { reportFilterOptions } from '@/data/reportsData';
import './ReportFilters.css';

const ReportFilters = ({ 
  typeFilter, setTypeFilter, 
  severityFilter, setSeverityFilter, 
  statusFilter, setStatusFilter,
  assigneeFilter, setAssigneeFilter,
  dateRangeFilter, setDateRangeFilter
}) => {
  return (
    <div className="report-filters d-flex align-items-center flex-wrap gap-2 mb-3">
      <select
        className="filter-select"
        value={typeFilter}
        onChange={(e) => setTypeFilter(e.target.value)}
        aria-label="Filter by type"
      >
        {reportFilterOptions.types.map(opt => (
          <option key={opt} value={opt}>{opt === 'All' ? 'All types' : opt}</option>
        ))}
      </select>
      <select
        className="filter-select"
        value={severityFilter}
        onChange={(e) => setSeverityFilter(e.target.value)}
        aria-label="Filter by severity"
      >
        {reportFilterOptions.severities.map(opt => (
          <option key={opt} value={opt}>{opt === 'All' ? 'All severities' : opt}</option>
        ))}
      </select>
      <select
        className="filter-select"
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
        aria-label="Filter by status"
      >
        {reportFilterOptions.statuses.map(opt => (
          <option key={opt} value={opt}>{opt === 'All' ? 'All statuses' : opt}</option>
        ))}
      </select>
      {assigneeFilter !== undefined && (
        <select
          className="filter-select"
          value={assigneeFilter}
          onChange={(e) => setAssigneeFilter(e.target.value)}
          aria-label="Filter by assignee"
        >
          {reportFilterOptions.assignees.map(opt => (
            <option key={opt} value={opt}>{opt === 'All' ? 'All assignees' : opt}</option>
          ))}
        </select>
      )}
      {dateRangeFilter !== undefined && (
        <select
          className="filter-select"
          value={dateRangeFilter}
          onChange={(e) => setDateRangeFilter(e.target.value)}
          aria-label="Filter by date range"
        >
          {reportFilterOptions.dateRanges.map(opt => (
            <option key={opt} value={opt}>{opt}</option>
          ))}
        </select>
      )}
    </div>
  );
};

export default ReportFilters;
