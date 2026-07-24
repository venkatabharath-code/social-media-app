import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { ShieldAlert, X, Lock, KeyRound } from 'lucide-react';
import '@/components/Reports/ConfirmationModal/ConfirmationModal.css';
import './VerificationModal.css';

const VerificationModal = ({ isOpen, onClose, onVerifySuccess, sensitiveChanges }) => {
  const [password, setPassword] = useState('');
  const [status, setStatus] = useState('pending'); 
  const modalRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setPassword('');
      setStatus('pending');
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!password.trim()) return;

    setStatus('verifying');

    setTimeout(() => {
      if (password === 'admin') {
        setStatus('success');
        setTimeout(() => {
          onVerifySuccess();
        }, 800);
      } else {
        setStatus('failed');
      }
    }, 1000);
  };

  return createPortal(
    <div className="sentinel-modal-overlay verification-modal-overlay d-flex justify-content-center align-items-center">
      <div className="sentinel-modal-card verification-modal-content d-flex flex-column" ref={modalRef}>
        <div className="verification-header d-flex justify-content-between align-items-start p-4 pb-0">
          <div className="shield-icon-wrapper d-flex align-items-center justify-content-center">
            <ShieldAlert size={28} />
          </div>
          <button className="close-btn d-flex align-items-center justify-content-center" onClick={onClose} aria-label="Cancel verification" disabled={status === 'verifying' || status === 'success'}>
            <X size={18} />
          </button>
        </div>

        <div className="sentinel-modal-body verification-body">
          <h2 className="verification-title">Security Verification Required</h2>
          
          <div className="sensitive-changes-alert">
            <p>You are attempting to modify high-risk configuration settings:</p>
            <ul>
              {sensitiveChanges.map((change, idx) => (
                <li key={idx}><strong>{change}</strong></li>
              ))}
            </ul>
          </div>

          <form onSubmit={handleSubmit} className="verification-form">
            <p className="verification-instruction">
              Please enter your administrator password to authorize these changes.
              <br/>
              <small className="muted-text">(Hint: use "admin" for this demo)</small>
            </p>

            <div className="password-input-group">
              <KeyRound size={16} className="input-icon" />
              <input 
                type="password" 
                placeholder="Administrator Password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  if (status === 'failed') setStatus('pending');
                }}
                disabled={status === 'verifying' || status === 'success'}
                required
                autoFocus
              />
            </div>

            {status === 'failed' && (
              <div className="verification-error">
                Authentication failed. Please check your password and try again.
              </div>
            )}

            <button 
              type="submit" 
              className={`btn-verify d-flex align-items-center justify-content-center ${status}`}
              disabled={!password.trim() || status === 'verifying' || status === 'success'}
            >
              {status === 'pending' && <><Lock size={16} /> Verify & Continue</>}
              {status === 'verifying' && 'Verifying...'}
              {status === 'success' && 'Verification Successful!'}
              {status === 'failed' && 'Try Again'}
            </button>
          </form>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default VerificationModal;
