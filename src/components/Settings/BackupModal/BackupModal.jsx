import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X, Save, RefreshCw, AlertTriangle } from 'lucide-react';
import '@/components/Reports/ConfirmationModal/ConfirmationModal.css';
import './BackupModal.css';

const BackupModal = ({ isOpen, onClose, backups, onBackupCreate, onRestore }) => {
  const [activeTab, setActiveTab] = useState('create'); 
  const [backupName, setBackupName] = useState('');
  const [backupDescription, setBackupDescription] = useState('');
  
  const [selectedBackup, setSelectedBackup] = useState(null);
  const [showRestoreConfirm, setShowRestoreConfirm] = useState(false);

  const modalRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      
      setActiveTab('create');
      setBackupName('');
      setBackupDescription('');
      setSelectedBackup(null);
      setShowRestoreConfirm(false);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const handleCreateSubmit = (e) => {
    e.preventDefault();
    if (!backupName.trim()) return;
    
    onBackupCreate({
      name: backupName,
      description: backupDescription
    });
    
    setBackupName('');
    setBackupDescription('');
    setActiveTab('restore'); 
  };

  const handleRestoreClick = (backup) => {
    setSelectedBackup(backup);
    setShowRestoreConfirm(true);
  };

  const confirmRestore = () => {
    onRestore(selectedBackup);
    setShowRestoreConfirm(false);
    onClose();
  };

  return createPortal(
    <div className="sentinel-modal-overlay backup-modal-overlay d-flex justify-content-center align-items-center">
      <div className="sentinel-modal-card backup-modal-content d-flex flex-column" ref={modalRef}>
        <div className="sentinel-modal-header d-flex justify-content-between align-items-center">
          <h2 className="sentinel-modal-title">Backup & Restore</h2>
          <button className="close-btn d-flex align-items-center justify-content-center" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        <div className="backup-tabs d-flex">
          <button 
            className={`backup-tab ${activeTab === 'create' ? 'active' : ''}`}
            onClick={() => setActiveTab('create')}
          >
            Create Backup
          </button>
          <button 
            className={`backup-tab ${activeTab === 'restore' ? 'active' : ''}`}
            onClick={() => setActiveTab('restore')}
          >
            Restore Backup
          </button>
        </div>

        <div className="sentinel-modal-body backup-body">
          {activeTab === 'create' && (
            <form onSubmit={handleCreateSubmit} className="backup-create-form">
              <p className="backup-info-text">
                Create a manual backup of your current configuration settings. This can be used for disaster recovery.
              </p>
              
              <div className="form-group">
                <label htmlFor="backupName">Backup Name <span className="required">*</span></label>
                <input 
                  id="backupName" 
                  type="text" 
                  value={backupName}
                  onChange={(e) => setBackupName(e.target.value)}
                  placeholder="e.g., Pre-v2.0 Launch Config"
                  required
                />
              </div>
              
              <div className="form-group">
                <label htmlFor="backupDescription">Description</label>
                <textarea 
                  id="backupDescription" 
                  value={backupDescription}
                  onChange={(e) => setBackupDescription(e.target.value)}
                  placeholder="Briefly describe the state or reason for this backup..."
                  rows="3"
                />
              </div>

              <div className="form-actions d-flex justify-content-end pt-3">
                <button type="submit" className="btn-primary backup-submit-btn d-flex align-items-center" disabled={!backupName.trim()}>
                  <Save size={16} /> Create Backup
                </button>
              </div>
            </form>
          )}

          {activeTab === 'restore' && (
            <div className="backup-restore-view">
              {showRestoreConfirm && selectedBackup ? (
                <div className="restore-confirm-dialog text-center">
                  <div className="warning-icon-wrapper">
                    <AlertTriangle size={32} />
                  </div>
                  <h3>Confirm Restore</h3>
                  <p>Are you sure you want to restore the configuration to <strong>{selectedBackup.name}</strong>?</p>
                  <p className="warning-text">This will overwrite all current settings. Unsaved changes will be permanently lost.</p>
                  
                  <div className="dialog-actions d-flex justify-content-center">
                    <button className="btn-secondary" onClick={() => setShowRestoreConfirm(false)}>Cancel</button>
                    <button className="btn-danger" onClick={confirmRestore}>Yes, Restore Configuration</button>
                  </div>
                </div>
              ) : (
                <>
                  {backups.length === 0 ? (
                    <div className="no-backups text-center">
                      <p>No backups available.</p>
                    </div>
                  ) : (
                    <div className="backups-list d-flex flex-column">
                      {backups.map(backup => (
                        <div key={backup.id} className="backup-item d-flex justify-content-between align-items-center">
                          <div className="backup-item-details">
                            <h4>{backup.name}</h4>
                            <p className="backup-desc">{backup.description}</p>
                            <div className="backup-meta d-flex">
                              <span>Created by {backup.createdBy}</span>
                              <span>•</span>
                              <span>{new Date(backup.createdAt).toLocaleString()}</span>
                            </div>
                          </div>
                          <button 
                            className="btn-restore d-flex align-items-center"
                            onClick={() => handleRestoreClick(backup)}
                            aria-label={`Restore backup ${backup.name}`}
                          >
                            <RefreshCw size={14} /> Restore
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
};

export default BackupModal;
