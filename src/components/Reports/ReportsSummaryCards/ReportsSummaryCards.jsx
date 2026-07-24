import React from 'react';
import './ReportsSummaryCards.css';

const ReportsSummaryCards = ({ stats }) => {
  return (
    <div className="reports-summary-cards d-flex gap-3 mb-4 flex-wrap">
      <div className="card summary-card flex-grow-1">
        <div className="summary-card-title">TOTAL REPORTS</div>
        <div className="summary-card-value text-default">
          {stats.total.toLocaleString()}
        </div>
      </div>
      
      <div className="card summary-card flex-grow-1">
        <div className="summary-card-title">PENDING REVIEW</div>
        <div className="summary-card-value text-warning">
          {stats.pending.toLocaleString()}
        </div>
      </div>

      <div className="card summary-card flex-grow-1">
        <div className="summary-card-title">RESOLVED CASES</div>
        <div className="summary-card-value text-success">
          {stats.resolved.toLocaleString()}
        </div>
      </div>

      <div className="card summary-card flex-grow-1">
        <div className="summary-card-title">CRITICAL REPORTS</div>
        <div className="summary-card-value text-error">
          {stats.critical.toLocaleString()}
        </div>
      </div>

      <div className="card summary-card flex-grow-1">
        <div className="summary-card-title">UNIQUE REPORTERS</div>
        <div className="summary-card-value text-default">
          {stats.uniqueReporters.toLocaleString()}
        </div>
      </div>
    </div>
  );
};

export default ReportsSummaryCards;
