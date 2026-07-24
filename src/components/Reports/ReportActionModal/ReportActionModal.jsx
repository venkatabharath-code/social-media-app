import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import '@/components/Reports/ConfirmationModal/ConfirmationModal.css';
import './ReportActionModal.css';

const ReportActionModal = ({
  isOpen,
  title,
  subtitle,
  onClose,
  onConfirm,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  isDestructive = false,
  isDisabled = false,
  children,
  maxWidth = '520px',
  hideFooter = false,
}) => {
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

  return createPortal(
    <div
      className="sentinel-modal-overlay d-flex justify-content-center align-items-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="action-modal-title"
    >
      <div
        className="sentinel-modal-card report-action-card d-flex flex-column"
        ref={modalRef}
        style={{ maxWidth }}
      >
        <div className="sentinel-modal-header d-flex justify-content-between align-items-start">
          <div className="d-flex flex-column pe-3">
            <h3 id="action-modal-title" className="sentinel-modal-title">{title}</h3>
            {subtitle && <p className="modal-subtitle">{subtitle}</p>}
          </div>
          <button
            className="close-btn d-flex align-items-center justify-content-center"
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={18} />
          </button>
        </div>

        <div className="sentinel-modal-body overflow-y-auto">
          {children}
        </div>

        {!hideFooter && (
          <div className="sentinel-modal-actions d-flex justify-content-end">
            <button className="btn-cancel" onClick={onClose}>
              {cancelText}
            </button>
            {onConfirm && (
              <button
                className={`btn-confirm ${isDestructive ? 'btn-destructive' : 'btn-primary'}`}
                onClick={onConfirm}
                disabled={isDisabled}
              >
                {confirmText}
              </button>
            )}
          </div>
        )}
      </div>
    </div>,
    document.body
  );
};

export default ReportActionModal;
