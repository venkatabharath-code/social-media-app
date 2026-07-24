import React from 'react';
import './SettingField.css';

const SettingField = ({ 
  type = 'toggle',
  id, 
  label, 
  description, 
  value, 
  onChange, 
  options = [],
  disabled = false, 
  required = false 
}) => {
  const fieldId = id || `setting-${label.replace(/\s+/g, '-').toLowerCase()}`;

  return (
    <div className={`setting-item d-flex justify-content-between align-items-center ${disabled ? 'disabled' : ''}`}>
      <div className="setting-content">
        <label className="setting-label" htmlFor={fieldId}>
          {label}
          {required && <span className="setting-required" aria-label="Required">*</span>}
        </label>
        <div className="setting-description" id={`${fieldId}-desc`}>
          {description}
        </div>
      </div>

      <div className="setting-control" aria-disabled={disabled}>
        {type === 'toggle' ? (
          <label className="custom-toggle" htmlFor={fieldId}>
            <input
              id={fieldId}
              type="checkbox"
              checked={!!value}
              onChange={(e) => !disabled && onChange(e.target.checked)}
              disabled={disabled}
              aria-describedby={`${fieldId}-desc`}
              aria-checked={!!value}
              role="switch"
            />
            <span className="toggle-slider"></span>
          </label>
        ) : type === 'select' ? (
          <div className="custom-select-wrapper">
            <select
              id={fieldId}
              className="custom-select"
              value={value}
              onChange={(e) => !disabled && onChange(e.target.value)}
              disabled={disabled}
              aria-describedby={`${fieldId}-desc`}
            >
              {options.map(opt => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default SettingField;
