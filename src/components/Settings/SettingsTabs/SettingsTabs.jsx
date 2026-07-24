import React from 'react';
import SettingField from '../SettingField/SettingField';
import { settingsToggles } from '@/data/settingsData';

const SettingsTab = ({ tab, settings, onToggle, disabled }) => {
  const fields = settingsToggles[tab] || [];

  const groups = fields.reduce((acc, field) => {
    const group = field.group || 'General Settings';
    if (!acc[group]) acc[group] = [];
    acc[group].push(field);
    return acc;
  }, {});

  return (
    <div className="settings-section">
      {Object.entries(groups).map(([groupName, groupFields], index) => (
        <div key={groupName} className={`settings-group ${index > 0 ? 'mt-4' : ''}`}>
          <h3 className="settings-group-title">{groupName}</h3>
          <div className="settings-group-fields">
            {groupFields.map((field) => (
              <SettingField
                key={field.id}
                type={field.type || 'toggle'}
                id={field.id}
                label={field.label}
                description={field.description}
                value={settings[field.key]}
                options={field.options}
                onChange={(newValue) => onToggle(field.key, newValue)}
                disabled={disabled}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export const GeneralSettings      = (props) => <SettingsTab tab="General"             {...props} />;
export const ModerationPolicies   = (props) => <SettingsTab tab="Moderation Policies"  {...props} />;
export const VerificationRules    = (props) => <SettingsTab tab="Verification Rules"   {...props} />;
export const MessagingSafety      = (props) => <SettingsTab tab="Messaging Safety"     {...props} />;
export const NotificationSettings = (props) => <SettingsTab tab="Notifications"        {...props} />;
export const AdminSecurity        = (props) => <SettingsTab tab="Admin Security"       {...props} />;
