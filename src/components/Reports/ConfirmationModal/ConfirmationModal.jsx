import React, { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, AlertTriangle } from 'lucide-react';
import './ConfirmationModal.css';

const ConfirmationModal = ({ 
  isOpen, 
  title, 
  description, 
  confirmText = 'Confirm', 
  cancelText = 'Cancel',
  isDestructive = false, 
  onConfirm, 
  onCancel 
}) => {
  const modalRef = useRef(null);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onCancel();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  return createPortal(
    <div className="sentinel-modal-overlay d-flex justify-content-center align-items-center">
      <div className="sentinel-modal-card" ref={modalRef} role="dialog" aria-modal="true" aria-labelledby="modal-title" aria-describedby="modal-desc">
        <div className="sentinel-modal-header d-flex align-items-center justify-content-between">
          {isDestructive ? (
            <div className="destructive-icon-wrapper d-flex align-items-center justify-content-center">
              <AlertTriangle size={20} />
            </div>
          ) : null}
          <div className="modal-title-container">
            <h2 id="modal-title" className="sentinel-modal-title">{title}</h2>
          </div>
          <button className="close-btn d-flex align-items-center justify-content-center" onClick={onCancel} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <div className="sentinel-modal-body">
          <p id="modal-desc" className="mb-0">{description}</p>
        </div>

        <div className="sentinel-modal-actions d-flex justify-content-end">
          <button className="btn-cancel" onClick={onCancel}>
            {cancelText}
          </button>
          <button 
            className={`btn-confirm ${isDestructive ? 'btn-destructive' : 'btn-primary'}`} 
            onClick={onConfirm}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default ConfirmationModal;
