export const resolveDependencies = (changedKey, newValue, currentSettings) => {
  const updatedSettings = { ...currentSettings, [changedKey]: newValue };
  const messages = [];

  if (changedKey === 'maintenanceMode' && newValue === true) {
    if (updatedSettings.newSignups) {
      updatedSettings.newSignups = false;
      messages.push('New signups automatically disabled due to Maintenance Mode.');
    }
    if (updatedSettings.publicApiAccess) {
      updatedSettings.publicApiAccess = false;
      messages.push('Public API access automatically disabled due to Maintenance Mode.');
    }
  }

  if (changedKey === 'enforce2FA' && newValue === true) {
    if (!updatedSettings.sessionTimeout) {
      updatedSettings.sessionTimeout = true;
      messages.push('Session timeout automatically enabled because 2FA was enforced.');
    }
  }

  if (changedKey === 'sessionTimeout' && newValue === false) {
    if (updatedSettings.enforce2FA) {
      updatedSettings.sessionTimeout = true; 
      messages.push('Cannot disable Session Timeout while 2FA is enforced.');
    }
  }

  if (changedKey === 'aiPreScreening' && newValue === false) {
    if (updatedSettings.autoHide) {
      updatedSettings.autoHide = false;
      messages.push('Auto-hide automatically disabled because AI Pre-screening is off.');
    }
  }

  if (changedKey === 'restrictUnverified' && newValue === true) {
    if (!updatedSettings.requireSelfie) {
      updatedSettings.requireSelfie = true;
      messages.push('Selfie match automatically required because unverified DMs are restricted.');
    }
  }

  return { updatedSettings, messages };
};
