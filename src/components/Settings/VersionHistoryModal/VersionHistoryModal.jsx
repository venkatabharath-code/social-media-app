import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { X, RotateCcw, AlertTriangle } from 'lucide-react';
import ConfirmationModal from '@/components/Reports/ConfirmationModal/ConfirmationModal';
import { versionHistory } from '@/data/settingsData';
import '@/components/Reports/ConfirmationModal/ConfirmationModal.css';
import './VersionHistoryModal.css';

const VersionHistoryModal = ({ isOpen, onClose, onRollback }) => {
  const [confirmVersionId, setConfirmVersionId] = useState(null);

  if (!isOpen) return null;

  return createPortal(
    <>
      <div className="sentinel-modal-overlay d-flex justify-content-center align-items-center">
        <div className="sentinel-modal-card version-history-modal" role="dialog" aria-modal="true" aria-labelledby="vh-modal-title">
          <div className="sentinel-modal-header d-flex justify-content-between align-items-center">
            <h2 id="vh-modal-title" className="sentinel-modal-title">Configuration History</h2>
            <button className="close-btn d-flex align-items-center justify-content-center" onClick={onClose} aria-label="Close modal">
              <X size={18} />
            </button>
          </div>

          <div className="sentinel-modal-body">
            <div className="vh-warning d-flex align-items-center mb-3">
              <AlertTriangle size={18} />
              <span>Rolling back will immediately apply the selected historical configuration.</span>
            </div>

            <div className="vh-list d-flex flex-column">
              {versionHistory.map((ver, idx) => (
                <div key={ver.versionId} className="vh-item d-flex">
                  <div className="vh-timeline-marker d-flex flex-column align-items-center">
                    <div className="vh-dot"></div>
                    {idx !== versionHistory.length - 1 && <div className="vh-line"></div>}
                  </div>
                  <div className="vh-details">
                    <div className="vh-meta d-flex align-items-center">
                      <span className="vh-id">{ver.versionId}</span>
                      <span className="vh-date">{new Date(ver.createdAt).toLocaleString()}</span>
                      <span className="vh-author">by {ver.createdBy}</span>
                    </div>
                    <div className="vh-summary">{ver.summary}</div>
                  </div>
                  <div className="vh-actions d-flex align-items-start">
                    <button className="vh-rollback-btn d-flex align-items-center" onClick={() => setConfirmVersionId(ver.versionId)}>
                      <RotateCcw size={14} /> Rollback
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ConfirmationModal
        isOpen={!!confirmVersionId}
        title="Confirm Rollback"
        description={`Are you sure you want to rollback to ${confirmVersionId}? This will overwrite your current settings.`}
        confirmText="Rollback"
        isDestructive={true}
        onConfirm={() => { onRollback(confirmVersionId); setConfirmVersionId(null); }}
        onCancel={() => setConfirmVersionId(null)}
      />
    </>,
    document.body
  );
};

export default VersionHistoryModal;
