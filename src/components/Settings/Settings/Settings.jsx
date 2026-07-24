import React, { useState, useEffect } from 'react';
import SettingsSidebar from '../SettingsSidebar/SettingsSidebar';
import SettingsHeader from '../SettingsHeader/SettingsHeader';
import {
  GeneralSettings,
  ModerationPolicies,
  VerificationRules,
  MessagingSafety,
  NotificationSettings,
  AdminSecurity
} from '../SettingsTabs/SettingsTabs';
import ConfirmationModal from '@/components/Reports/ConfirmationModal/ConfirmationModal';
import ChangeSummaryModal from '../ChangeSummaryModal/ChangeSummaryModal';
import VersionHistoryModal from '../VersionHistoryModal/VersionHistoryModal';
import BackupModal from '../BackupModal/BackupModal';
import VerificationModal from '../VerificationModal/VerificationModal';
import { Check, AlertCircle, Clock, History, Database } from 'lucide-react';
import { resolveDependencies } from '@/data/settingsDependencies';
import { initialSettings, SENSITIVE_KEYS } from '@/data/settingsData';
import './Settings.css';

const Settings = () => {
  const [activeTab, setActiveTab] = useState('General');
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const [originalSettings, setOriginalSettings] = useState(initialSettings);
  const [currentSettings, setCurrentSettings] = useState(initialSettings);

  const [lastUpdated, setLastUpdated] = useState({
    date: new Date().toISOString(),
    by: 'system_admin'
  });

  const [userRole] = useState('super_admin');
  const hasEditPermission = userRole === 'super_admin';

  const [pendingTab, setPendingTab] = useState(null);

  const [isSummaryModalOpen, setIsSummaryModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [isBackupModalOpen, setIsBackupModalOpen] = useState(false);
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);
  const [sensitiveChangesList, setSensitiveChangesList] = useState([]);
  const [backups, setBackups] = useState([]);
  const [modalConfig, setModalConfig] = useState({
    isOpen: false,
    title: '',
    description: '',
    confirmText: 'Confirm',
    isDestructive: false,
    actionType: null
  });

  const showToast = (message, type = 'success') => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 3000);
  };

  const isDirty = JSON.stringify(originalSettings) !== JSON.stringify(currentSettings);

  const handleChange = (key, newValue) => {
    if (!hasEditPermission) return;

    if (newValue === undefined) {
      newValue = !currentSettings[key];
    }

    const { updatedSettings, messages } = resolveDependencies(key, newValue, currentSettings);
    
    setCurrentSettings(updatedSettings);

    if (messages && messages.length > 0) {
      showToast(messages[0], 'success');
    }
  };

  const attemptTabChange = (newTab) => {
    if (newTab === activeTab) return;
    if (isDirty) {
      setPendingTab(newTab);
      setModalConfig({
        isOpen: true,
        title: 'Unsaved Changes',
        description: 'You have unsaved changes. If you leave this tab, your changes will be lost. Do you want to discard them?',
        confirmText: 'Discard Changes',
        isDestructive: true,
        actionType: 'NAVIGATE'
      });
    } else {
      setActiveTab(newTab);
    }
  };

  const handleDiscard = () => {
    if (isDirty) {
      setModalConfig({
        isOpen: true,
        title: 'Discard Changes',
        description: 'Are you sure you want to discard all unsaved changes? This cannot be undone.',
        confirmText: 'Discard',
        isDestructive: true,
        actionType: 'DISCARD'
      });
    }
  };

  const handleSaveInitiate = () => {
    const changedSensitiveKeys = Object.keys(SENSITIVE_KEYS).filter(
      key => originalSettings[key] !== currentSettings[key]
    );

    if (changedSensitiveKeys.length > 0) {
      setSensitiveChangesList(changedSensitiveKeys.map(k => SENSITIVE_KEYS[k]));
      setIsVerificationModalOpen(true);
    } else {
      setIsSummaryModalOpen(true);
    }
  };

  const handleVerificationSuccess = () => {
    setIsVerificationModalOpen(false);
    
    setTimeout(() => {
      setIsSummaryModalOpen(true);
    }, 150);
  };

  const executeSave = () => {
    setOriginalSettings({ ...currentSettings });
    setLastUpdated({ date: new Date().toISOString(), by: 'admin_user' });
    showToast('Settings updated successfully');
    setIsSummaryModalOpen(false);
  };

  const handleRollback = (versionId) => {
    setOriginalSettings({ ...initialSettings });
    setCurrentSettings({ ...initialSettings });
    setLastUpdated({ date: new Date().toISOString(), by: 'admin_user (Rollback)' });
    setIsHistoryModalOpen(false);
    showToast(`Rolled back to ${versionId}`);
  };

  const handleBackupCreate = (metadata) => {
    const newBackup = {
      id: `bak-${Date.now()}`,
      name: metadata.name,
      description: metadata.description,
      createdAt: new Date().toISOString(),
      createdBy: 'admin_user',
      settingsSnapshot: { ...originalSettings }
    };
    setBackups(prev => [newBackup, ...prev]);
    showToast('Backup created successfully');
  };

  const handleRestore = (backup) => {
    setOriginalSettings({ ...backup.settingsSnapshot });
    setCurrentSettings({ ...backup.settingsSnapshot });
    setLastUpdated({ date: new Date().toISOString(), by: `admin_user (Restored from ${backup.name})` });
    showToast(`Configuration restored from ${backup.name}`);
  };

  const handleModalConfirm = () => {
    const { actionType } = modalConfig;
    setModalConfig(prev => ({ ...prev, isOpen: false }));

    if (actionType === 'DISCARD') {
      setCurrentSettings({ ...originalSettings });
      showToast('Changes discarded.');
    } else if (actionType === 'NAVIGATE') {
      setCurrentSettings({ ...originalSettings });
      setActiveTab(pendingTab);
      setPendingTab(null);
    }
  };

  const handleSearchSelect = (tab, settingId) => {
    if (tab !== activeTab) {
      if (isDirty) setCurrentSettings({ ...originalSettings });
      setActiveTab(tab);
    }
    setTimeout(() => {
      const mappedId = settingId.replace(/([A-Z])/g, '-$1').toLowerCase();
      const el = document.getElementById(mappedId);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'center' });
        const parent = el.closest('.setting-item');
        if (parent) {
          parent.classList.add('highlighted-setting');
          setTimeout(() => parent.classList.remove('highlighted-setting'), 2000);
        }
      }
    }, 100);
  };

  const renderActiveTab = () => {
    const props = { settings: currentSettings, onToggle: handleChange, disabled: !hasEditPermission };
    switch (activeTab) {
      case 'General':             return <GeneralSettings {...props} />;
      case 'Moderation Policies': return <ModerationPolicies {...props} />;
      case 'Verification Rules':  return <VerificationRules {...props} />;
      case 'Messaging Safety':    return <MessagingSafety {...props} />;
      case 'Notifications':       return <NotificationSettings {...props} />;
      case 'Admin Security':      return <AdminSecurity {...props} />;
      default:                    return <GeneralSettings {...props} />;
    }
  };

  return (
    <div className="settings-container d-flex flex-column h-100">
      <SettingsHeader onSearchSelect={handleSearchSelect} />
      <div className="settings-layout d-flex">
        <div className="settings-sidebar-wrapper">
          <SettingsSidebar activeTab={activeTab} setActiveTab={attemptTabChange} />
        </div>
        <div className="settings-content-wrapper d-flex flex-column">
          <div className="settings-inner-scroll d-flex flex-column">
            {renderActiveTab()}

            <div className="settings-footer d-flex justify-content-between align-items-center">
              <div className="sf-metadata d-flex align-items-center">
                <Clock size={14} />
                <span>Last updated on {new Date(lastUpdated.date).toLocaleDateString()} at {new Date(lastUpdated.date).toLocaleTimeString()} by {lastUpdated.by}</span>
              </div>
              <div className="sf-btn-group d-flex align-items-center gap-2">
                <button className="sf-history-btn d-flex align-items-center" onClick={() => setIsBackupModalOpen(true)}>
                  <Database size={14} /> Backup & Restore
                </button>
                <button className="sf-history-btn d-flex align-items-center" onClick={() => setIsHistoryModalOpen(true)}>
                  <History size={14} /> View Version History
                </button>
              </div>
            </div>

            <div className={`settings-action-bar ${isDirty ? 'visible' : ''}`}>
              <div className="action-bar-content d-flex justify-content-between align-items-center">
                <span className="action-bar-text">You have unsaved changes</span>
                <div className="action-bar-buttons d-flex">
                  <button className="btn-discard" onClick={handleDiscard}>Discard</button>
                  <button className="btn-save" onClick={handleSaveInitiate}>Save Changes</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className={`settings-toast d-flex align-items-center ${toast.show ? 'show' : ''} ${toast.type}`}>
        <div className="settings-toast-icon d-flex align-items-center justify-content-center">
          {toast.type === 'error' ? <AlertCircle size={16} strokeWidth={3} /> : <Check size={16} strokeWidth={3} />}
        </div>
        {toast.message}
      </div>

      <ConfirmationModal
        isOpen={modalConfig.isOpen}
        title={modalConfig.title}
        description={modalConfig.description}
        confirmText={modalConfig.confirmText}
        isDestructive={modalConfig.isDestructive}
        onConfirm={handleModalConfirm}
        onCancel={() => setModalConfig(prev => ({ ...prev, isOpen: false }))}
      />

      <ChangeSummaryModal
        isOpen={isSummaryModalOpen}
        originalSettings={originalSettings}
        currentSettings={currentSettings}
        onConfirm={executeSave}
        onCancel={() => setIsSummaryModalOpen(false)}
      />

      <VersionHistoryModal
        isOpen={isHistoryModalOpen}
        onClose={() => setIsHistoryModalOpen(false)}
        onRollback={handleRollback}
      />

      <BackupModal
        isOpen={isBackupModalOpen}
        onClose={() => setIsBackupModalOpen(false)}
        backups={backups}
        onBackupCreate={handleBackupCreate}
        onRestore={handleRestore}
      />

      <VerificationModal 
        isOpen={isVerificationModalOpen}
        onClose={() => setIsVerificationModalOpen(false)}
        onVerifySuccess={handleVerificationSuccess}
        sensitiveChanges={sensitiveChangesList}
      />
    </div>
  );
};

export default Settings;
