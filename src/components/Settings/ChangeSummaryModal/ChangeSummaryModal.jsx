import React, { useMemo } from 'react';
import { createPortal } from 'react-dom';
import { X, ArrowRight } from 'lucide-react';
import '@/components/Reports/ConfirmationModal/ConfirmationModal.css';
import './ChangeSummaryModal.css';

const formatKey = (key) => {
  return key
    .replace(/([A-Z])/g, ' $1')
    .replace(/^./, (str) => str.toUpperCase());
};

const formatValue = (val) => {
  if (typeof val === 'boolean') return val ? 'Enabled' : 'Disabled';
  return String(val);
};

const ChangeSummaryModal = ({ isOpen, originalSettings, currentSettings, onConfirm, onCancel, isSaving }) => {
  const changes = useMemo(() => {
    if (!originalSettings || !currentSettings) return [];
    const diff = [];
    for (const key in currentSettings) {
      if (currentSettings[key] !== originalSettings[key]) {
        diff.push({
          key,
          label: formatKey(key),
          oldVal: originalSettings[key],
          newVal: currentSettings[key]
        });
      }
    }
    return diff;
  }, [originalSettings, currentSettings]);

  if (!isOpen) return null;

  return createPortal(
    <div className="sentinel-modal-overlay d-flex justify-content-center align-items-center">
      <div 
        className="sentinel-modal-card change-summary-modal" 
        role="dialog" 
        aria-modal="true" 
        aria-labelledby="summary-modal-title"
      >
        <div className="sentinel-modal-header d-flex justify-content-between align-items-center">
          <h2 id="summary-modal-title" className="sentinel-modal-title">Review Changes</h2>
          <button className="close-btn d-flex align-items-center justify-content-center" onClick={onCancel} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <div className="sentinel-modal-body">
          <p className="summary-desc mb-3">Please review the following configuration changes before saving:</p>
          
          <div className="changes-list d-flex flex-column">
            {changes.map(change => (
              <div key={change.key} className="change-item d-flex justify-content-between align-items-center">
                <div className="change-label">{change.label}</div>
                <div className="change-values d-flex align-items-center">
                  <span className={`val-chip old ${change.oldVal ? 'on' : 'off'}`}>
                    {formatValue(change.oldVal)}
                  </span>
                  <ArrowRight size={14} className="val-arrow" />
                  <span className={`val-chip new ${change.newVal ? 'on' : 'off'}`}>
                    {formatValue(change.newVal)}
                  </span>
                </div>
              </div>
            ))}
            {changes.length === 0 && (
              <div className="no-changes-msg text-center">No changes detected.</div>
            )}
          </div>
        </div>

        <div className="sentinel-modal-actions d-flex justify-content-end">
          <button className="btn-cancel" onClick={onCancel} disabled={isSaving}>
            Cancel
          </button>
          <button className="btn-confirm btn-primary" onClick={onConfirm} disabled={isSaving || changes.length === 0}>
            {isSaving ? 'Saving...' : 'Confirm & Save'}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ChangeSummaryModal;
