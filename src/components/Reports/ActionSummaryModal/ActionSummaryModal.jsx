import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, CheckCircle, ArrowUpCircle } from 'lucide-react';
import { reportsData } from '@/data/reportsData';
import '@/components/Reports/ConfirmationModal/ConfirmationModal.css';
import './ActionSummaryModal.css';

const ActionSummaryModal = ({ isOpen, onClose }) => {
  const modalRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const resolvedReports = reportsData.filter(r => r.status === 'Resolved');
  const escalatedReports = reportsData.filter(r => r.status === 'Escalated');
  const assignedReports = reportsData.filter(r => r.status === 'Assigned');

  return createPortal(
    <div className="sentinel-modal-overlay action-summary-overlay d-flex justify-content-center align-items-center" role="dialog" aria-modal="true" aria-labelledby="summary-title">
      <div className="sentinel-modal-card action-summary-content d-flex flex-column" ref={modalRef}>
        <div className="sentinel-modal-header d-flex justify-content-between align-items-center">
          <h3 id="summary-title" className="sentinel-modal-title">Action Summary History</h3>
          <button className="close-btn d-flex align-items-center justify-content-center" onClick={onClose} aria-label="Close summary">
            <X size={18} />
          </button>
        </div>
        
        <div className="sentinel-modal-body">
          <p className="modal-description mb-3">
            Overview of cases that have been acted upon and removed from the Pending queue.
          </p>

          <div className="summary-lists-container">
            <div className="summary-list-column">
              <h4 className="summary-list-title assigned d-flex align-items-center">
                <CheckCircle size={16} /> Assigned ({assignedReports.length})
              </h4>
              {assignedReports.length > 0 ? (
                <ul className="summary-id-list d-flex flex-column">
                  {assignedReports.map(report => (
                    <li key={report.caseId} className="summary-id-item assigned-item d-flex align-items-center">
                      {report.caseId}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="summary-empty text-center">No assigned cases.</p>
              )}
            </div>

            <div className="summary-list-column">
              <h4 className="summary-list-title resolved d-flex align-items-center">
                <CheckCircle size={16} /> Resolved ({resolvedReports.length})
              </h4>
              {resolvedReports.length > 0 ? (
                <ul className="summary-id-list d-flex flex-column">
                  {resolvedReports.map(report => (
                    <li key={report.caseId} className="summary-id-item resolved-item d-flex align-items-center">
                      {report.caseId}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="summary-empty text-center">No resolved cases.</p>
              )}
            </div>

            <div className="summary-list-column">
              <h4 className="summary-list-title escalated d-flex align-items-center">
                <ArrowUpCircle size={16} /> Escalated ({escalatedReports.length})
              </h4>
              {escalatedReports.length > 0 ? (
                <ul className="summary-id-list d-flex flex-column">
                  {escalatedReports.map(report => (
                    <li key={report.caseId} className="summary-id-item escalated-item d-flex align-items-center">
                      {report.caseId}
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="summary-empty text-center">No escalated cases.</p>
              )}
            </div>
          </div>
        </div>

        <div className="sentinel-modal-actions d-flex justify-content-end">
          <button className="btn-cancel" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ActionSummaryModal;
