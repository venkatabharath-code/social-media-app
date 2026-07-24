import React from 'react';
import { AlertCircle, FileSearch, RefreshCcw } from 'lucide-react';
import './ReportsStates.css';

export const ReportsEmpty = () => {
  return (
    <div className="reports-state-container empty-state d-flex flex-column align-items-center justify-content-center text-center">
      <div className="state-icon-wrapper d-flex align-items-center justify-content-center">
        <FileSearch size={32} />
      </div>
      <h4>No reports found</h4>
      <p>Try adjusting your filters or search terms.</p>
    </div>
  );
};

export const ReportsError = ({ message, onRetry }) => {
  return (
    <div className="reports-state-container error-state d-flex flex-column align-items-center justify-content-center text-center">
      <div className="state-icon-wrapper error d-flex align-items-center justify-content-center">
        <AlertCircle size={32} />
      </div>
      <h4>Something went wrong</h4>
      <p>{message || 'Failed to load reports. Please try again.'}</p>
      {onRetry && (
        <button className="retry-btn d-flex align-items-center" onClick={onRetry}>
          <RefreshCcw size={16} />
          Retry
        </button>
      )}
    </div>
  );
};
