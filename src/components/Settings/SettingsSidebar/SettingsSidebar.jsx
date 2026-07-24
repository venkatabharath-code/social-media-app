import React from 'react';
import { settingsTabs } from '@/data/settingsData';
import './SettingsSidebar.css';

const SettingsSidebar = ({ activeTab, setActiveTab }) => {
  return (
    <div className="settings-sidebar d-flex flex-row flex-md-column gap-1">
      {settingsTabs.map((tab) => (
        <button
          key={tab}
          className={`settings-tab ${activeTab === tab ? 'active' : ''}`}
          onClick={() => setActiveTab(tab)}
        >
          {tab}
        </button>
      ))}
    </div>
  );
};

export default SettingsSidebar;
