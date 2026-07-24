import React, { useState } from 'react';
import './NotificationSettings.css';
const NotificationSettings = ({ showToast }) => {
  const [settings, setSettings] = useState({
    criticalAlert: true,
    dailyDigest: true
  });
  const handleToggle = (key, label) => {
    const newValue = !settings[key];
    setSettings({ ...settings, [key]: newValue });
    showToast(`${label} ${newValue ? 'enabled' : 'disabled'}`);
  };
  return (
    <div className="settings-section">
      <div className="setting-item">
        <div>
          <div className="setting-label">Critical alert emails</div>
          <div className="setting-description">Notify admins of high-severity reports instantly</div>
        </div>
        <label className="custom-toggle">
          <input 
            type="checkbox" 
            checked={settings.criticalAlert} 
            onChange={() => handleToggle('criticalAlert', 'Critical alert emails')} 
          />
          <span className="toggle-slider"></span>
        </label>
      </div>
      <div className="setting-item">
        <div>
          <div className="setting-label">Daily digest</div>
          <div className="setting-description">Send daily summary of moderation activity</div>
        </div>
        <label className="custom-toggle">
          <input 
            type="checkbox" 
            checked={settings.dailyDigest} 
            onChange={() => handleToggle('dailyDigest', 'Daily digest')} 
          />
          <span className="toggle-slider"></span>
        </label>
      </div>
    </div>
  );
};
export default NotificationSettings;
