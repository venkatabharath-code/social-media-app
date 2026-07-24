export const settingsData = {
  general: {
    siteName: 'Social Admin Panel',
    supportEmail: 'support@socialapp.com',
    maintenanceMode: false,
  },
  security: {
    enforce2FA: true,
    sessionTimeout: true,
    ipAllowlist: false,
  },
  notifications: {
    emailAlerts: true,
    pushNotifications: false,
    slackIntegration: true,
  }
};

export const sessionTimeoutOptions = [
  { value: '15', label: '15 Minutes' },
  { value: '30', label: '30 Minutes' },
  { value: '60', label: '1 Hour' },
  { value: '120', label: '2 Hours' }
];

export const retentionOptions = [
  { value: '30', label: '30 Days' },
  { value: '60', label: '60 Days' },
  { value: '90', label: '90 Days' },
  { value: '180', label: '180 Days' }
];

export const timezoneOptions = [
  { value: 'UTC', label: 'UTC' },
  { value: 'Asia/Kolkata', label: '(GMT+05:30) Asia/Kolkata' },
  { value: 'America/New_York', label: '(GMT-05:00) America/New_York' },
  { value: 'Europe/London', label: '(GMT+00:00) Europe/London' }
];

export const passwordExpiryOptions = [
  { value: '30', label: '30 Days' },
  { value: '60', label: '60 Days' },
  { value: '90', label: '90 Days' },
  { value: 'never', label: 'Never' }
];

export const loginAttemptOptions = [
  { value: '3', label: '3 Attempts' },
  { value: '5', label: '5 Attempts' },
  { value: '10', label: '10 Attempts' }
];

export const accountLockOptions = [
  { value: '15', label: '15 Minutes' },
  { value: '30', label: '30 Minutes' },
  { value: '60', label: '1 Hour' },
  { value: '1440', label: '24 Hours' }
];

export const settingsTabs = [
  'General',
  'Moderation Policies',
  'Verification Rules',
  'Messaging Safety',
  'Notifications',
  'Admin Security'
];

export const settingsToggles = {
  General: [
    { group: 'Platform Access', id: 'maintenance-mode', key: 'maintenanceMode', label: 'Maintenance mode', description: 'Temporarily disable app access for users' },
    { group: 'Platform Access', id: 'new-signups',      key: 'newSignups',       label: 'New signups',       description: 'Allow new user registrations' },
    { group: 'Platform Access', id: 'public-api-access',key: 'publicApiAccess',  label: 'Public API access', description: 'Allow third-party API access' },
    { group: 'Platform Access', id: 'guest-access',     key: 'guestAccess',      label: 'Guest access',      description: 'Allow non-logged users to view public content' },

    { group: 'Authentication',  id: 'email-verification', key: 'requireEmailVerify', label: 'Email verification', description: 'Require email verification for new users' },
    { group: 'Authentication',  id: 'two-factor-auth',    key: 'requireUser2FA',     label: 'Two-factor authentication', description: 'Enforce 2FA for all admin users' },

    { group: 'Session Management', id: 'auto-session-timeout', key: 'autoSessionTimeout', type: 'select', options: sessionTimeoutOptions, label: 'Auto session timeout', description: 'Automatically logout inactive sessions' },
    
    { group: 'Data Retention', id: 'default-report-retention', key: 'reportRetention', type: 'select', options: retentionOptions, label: 'Default report retention', description: 'Set default duration for report data retention' },
    
    { group: 'Localization', id: 'time-zone', key: 'platformTimezone', type: 'select', options: timezoneOptions, label: 'Time zone', description: 'Set the default time zone for the platform' },
  ],
  'Moderation Policies': [
    { group: 'Automated Rules', id: 'auto-hide',        key: 'autoHide',         label: 'Auto-hide high confidence flags', description: 'Automatically hide content above 90% confidence' },
    { group: 'Automated Rules', id: 'auto-content-mod', key: 'autoContentMod',   label: 'Automatic Content Moderation', description: 'Automatically flag content based on AI analysis' },
    { group: 'Automated Rules', id: 'ai-pre-screening', key: 'aiPreScreening',   label: 'AI pre-screening',                description: 'Run automated content classification before human review' },
    { group: 'Automated Rules', id: 'ai-mod-threshold', key: 'aiModThreshold',   type: 'select', options: [{value:'70', label:'70% Confidence'}, {value:'80', label:'80% Confidence'}, {value:'90', label:'90% Confidence'}], label: 'AI Moderation Threshold', description: 'Confidence level required to auto-flag' },
    { group: 'Automated Rules', id: 'auto-remove-flag', key: 'autoRemoveFlagged',label: 'Auto Remove Flagged Content', description: 'Automatically remove heavily flagged content' },

    { group: 'Filters', id: 'spam-detect',     key: 'spamDetection',    label: 'Spam Detection', description: 'Detect and block repetitive spam behavior' },
    { group: 'Filters', id: 'profanity-filter',key: 'profanityFilter',  label: 'Profanity Filtering', description: 'Filter extreme profanity from public posts' },
    { group: 'Filters', id: 'hate-speech',     key: 'hateSpeechDetect', label: 'Hate Speech Detection', description: 'Scan for and flag hate speech' },
    { group: 'Filters', id: 'nudity-detect',   key: 'nudityDetection',  label: 'Nudity Detection', description: 'Scan image uploads for NSFW content' },
    { group: 'Filters', id: 'violence-detect', key: 'violenceDetection',label: 'Violence Detection', description: 'Scan media for violent imagery' },

    { group: 'Escalations', id: 'escalate-repeat',  key: 'escalateRepeat',   label: 'Escalate repeat offenders',       description: 'Auto-escalate to senior reviewer after 3 strikes' },
    { group: 'Escalations', id: 'auto-escalation',  key: 'autoEscalation',   label: 'Auto Escalation Rules', description: 'Escalate reports automatically based on severity' },
    { group: 'Escalations', id: 'repeat-offender',  key: 'repeatOffenderHandling', label: 'Repeat Offender Handling', description: 'Automatically suspend users with multiple violations' },
  ],
  'Verification Rules': [
    { group: 'Identity Requirements', id: 'require-selfie',   key: 'requireSelfie',    label: 'Require selfie match',     description: 'Compare live selfie against document photo' },
    { group: 'Identity Requirements', id: 'req-email-verify', key: 'reqEmailVerify',   label: 'Require Email Verification', description: 'Users must verify email before posting' },
    { group: 'Identity Requirements', id: 'req-phone-verify', key: 'reqPhoneVerify',   label: 'Require Phone Verification', description: 'Users must verify phone number before posting' },
    { group: 'Identity Requirements', id: 'req-gov-id',       key: 'reqGovId',         label: 'Require Government ID', description: 'Require government ID for monetization features' },
    
    { group: 'Account Types', id: 'bus-acc-verify', key: 'businessVerify', label: 'Business Account Verification', description: 'Require business registration documents' },
    { group: 'Account Types', id: 'creator-verify', key: 'creatorVerify',  label: 'Creator Verification', description: 'Enable special verification badge for creators' },
    
    { group: 'Review Process', id: 'auto-expire',      key: 'autoExpire',       label: 'Auto-expire verification', description: 'Require re-verification every 2 years' },
    { group: 'Review Process', id: 'manual-review',    key: 'manualReviewReq',  label: 'Manual Review Requirement', description: 'Require human review for all ID submissions' },
    
    { group: 'Restrictions', id: 'restrict-unverified', key: 'restrictUnverified', label: 'Restrict unverified DMs', description: 'Limit messaging features for unverified accounts' },
  ],
  'Messaging Safety': [
    { group: 'Content Restrictions', id: 'blocked-word',     key: 'blockedWord',      label: 'Blocked word filter', description: 'Auto-flag messages containing banned terms' },
    { group: 'Content Restrictions', id: 'block-ext-links',  key: 'blockExtLinks',    label: 'Block External Links', description: 'Prevent sending links to unapproved domains' },
    { group: 'Content Restrictions', id: 'link-scanning',    key: 'linkScanning',     label: 'Link scanning',       description: 'Scan shared links for known scam domains' },
    { group: 'Content Restrictions', id: 'suspicious-links', key: 'suspiciousLinks',  label: 'Suspicious Link Detection', description: 'Warn users when opening unknown links' },

    { group: 'Features', id: 'allow-media',      key: 'allowMediaShare',  label: 'Allow Media Sharing', description: 'Allow users to send images and videos in DMs' },
    { group: 'Features', id: 'allow-voice',      key: 'allowVoiceMsgs',   label: 'Allow Voice Messages', description: 'Allow users to send audio clips in DMs' },
    { group: 'Features', id: 'allow-files',      key: 'allowFileAttach',  label: 'Allow File Attachments', description: 'Allow sending documents (PDFs, etc)' },
    
    { group: 'Limits & Encryption', id: 'rate-limiting',    key: 'rateLimiting',     label: 'Rate limiting',       description: 'Limit messages per minute for new accounts' },
    { group: 'Limits & Encryption', id: 'spam-msg-detect',  key: 'spamMsgDetect',    label: 'Spam Message Detection', description: 'Detect mass-messaging behavior' },
    { group: 'Limits & Encryption', id: 'msg-encryption',   key: 'msgEncryption',    type: 'select', options: [{value:'e2ee', label:'End-to-End Encrypted'}, {value:'transit', label:'Encrypted in Transit'}], label: 'Message Encryption Policy', description: 'Define the default encryption standard for DMs' },
  ],
  Notifications: [
    { group: 'Communication Channels', id: 'email-alerts',   key: 'emailAlerts',      label: 'Email Notifications', description: 'Send system notifications via email' },
    { group: 'Communication Channels', id: 'push-notifs',    key: 'pushNotifs',       label: 'Push Notifications', description: 'Send mobile and web push notifications' },
    { group: 'Communication Channels', id: 'sms-notifs',     key: 'smsNotifs',        label: 'SMS Notifications', description: 'Send urgent SMS alerts to admins' },

    { group: 'Admin Alerts', id: 'critical-alert',   key: 'criticalAlert',    label: 'Critical alert emails', description: 'Notify admins of high-severity reports instantly' },
    { group: 'Admin Alerts', id: 'mod-alerts',       key: 'modAlerts',        label: 'Moderator Alerts', description: 'Notify moderators when reports queue is high' },
    { group: 'Admin Alerts', id: 'security-alerts',  key: 'securityAlerts',   label: 'Security Alerts', description: 'Alert admins on failed login attempts' },
    { group: 'Admin Alerts', id: 'incident-notifs',  key: 'incidentNotifs',   label: 'Critical Incident Notifications', description: 'Alert team during system outages' },
    { group: 'Admin Alerts', id: 'assign-notifs',    key: 'assignNotifs',     label: 'Report Assignment Notifications', description: 'Notify admins when a case is assigned to them' },

    { group: 'Reports', id: 'daily-digest',     key: 'dailyDigest',      label: 'Daily digest',          description: 'Send daily summary of moderation activity' },
    { group: 'Reports', id: 'weekly-reports',   key: 'weeklyReports',    label: 'Weekly Reports', description: 'Send weekly performance analytics to managers' },
  ],
  'Admin Security': [
    { group: 'Login Security', id: 'enforce-2fa',      key: 'enforce2FA',       label: 'Enforce 2FA for admins',     description: 'Require two-factor authentication for all admin roles' },
    { group: 'Login Security', id: 'password-expiry',  key: 'passwordExpiry',   type: 'select', options: passwordExpiryOptions, label: 'Password Expiry Policy', description: 'Force password resets periodically' },
    { group: 'Login Security', id: 'max-login-attempts',key: 'maxLoginAttempts',type: 'select', options: loginAttemptOptions, label: 'Maximum Login Attempts', description: 'Lock account after failed attempts' },
    { group: 'Login Security', id: 'account-lock-dur', key: 'accountLockDur',   type: 'select', options: accountLockOptions, label: 'Account Lock Duration', description: 'Duration an account stays locked after failed logins' },
    { group: 'Login Security', id: 'device-trust',     key: 'deviceTrust',      label: 'Device Trust', description: 'Require verification when logging in from new devices' },

    { group: 'Session Management', id: 'session-timeout',  key: 'sessionTimeout',   label: 'Session timeout (30 min)',   description: 'Auto-logout inactive admin sessions' }, 
    { group: 'Session Management', id: 'admin-session-mon',key: 'adminSessionMon',  label: 'Admin Session Monitoring', description: 'Monitor active admin sessions in real-time' },

    { group: 'Access & Audit', id: 'ip-allowlist',     key: 'ipAllowlist',      label: 'IP allowlist',               description: 'Restrict admin login to approved IP ranges' },
    { group: 'Access & Audit', id: 'login-audit',      key: 'loginAudit',       label: 'Login Audit Logging', description: 'Log all admin login attempts and IP addresses' },
  ],
};

export const settingsMetadata = [];
Object.entries(settingsToggles).forEach(([tab, fields]) => {
  fields.forEach(field => {
    settingsMetadata.push({
      id: field.key,
      label: field.label,
      tab: tab,
      desc: field.description,
      group: field.group,
      options: field.options 
    });
  });
});

export const initialSettings = {

  maintenanceMode: false,
  newSignups: true,
  publicApiAccess: true,
  guestAccess: true,
  requireEmailVerify: true,
  requireUser2FA: false,
  autoSessionTimeout: '30',
  reportRetention: '90',
  platformTimezone: 'Asia/Kolkata',

  autoHide: true,
  autoContentMod: true,
  aiPreScreening: true,
  aiModThreshold: '90',
  autoRemoveFlagged: false,
  spamDetection: true,
  profanityFilter: true,
  hateSpeechDetect: true,
  nudityDetection: true,
  violenceDetection: true,
  escalateRepeat: false,
  autoEscalation: true,
  repeatOffenderHandling: true,

  requireSelfie: true,
  reqEmailVerify: true,
  reqPhoneVerify: false,
  reqGovId: false,
  businessVerify: true,
  creatorVerify: true,
  autoExpire: false,
  manualReviewReq: false,
  restrictUnverified: false,

  blockedWord: true,
  blockExtLinks: false,
  linkScanning: true,
  suspiciousLinks: true,
  allowMediaShare: true,
  allowVoiceMsgs: true,
  allowFileAttach: true,
  rateLimiting: true,
  spamMsgDetect: true,
  msgEncryption: 'transit',

  emailAlerts: true,
  pushNotifs: false,
  smsNotifs: false,
  criticalAlert: true,
  modAlerts: true,
  securityAlerts: true,
  incidentNotifs: true,
  assignNotifs: true,
  dailyDigest: true,
  weeklyReports: true,

  enforce2FA: true,
  passwordExpiry: '90',
  maxLoginAttempts: '5',
  accountLockDur: '30',
  deviceTrust: true,
  sessionTimeout: true,
  adminSessionMon: true,
  ipAllowlist: false,
  loginAudit: true,
};

export const SENSITIVE_KEYS = {
  maintenanceMode: 'Maintenance mode',
  enforce2FA: 'Enforce 2FA for admins',
  requireSelfie: 'Require selfie match',
  sessionTimeout: 'Session timeout',
  publicApiAccess: 'Public API access',
  passwordExpiry: 'Password Expiry Policy',
  maxLoginAttempts: 'Maximum Login Attempts'
};

export const versionHistory = [
  {
    versionId: 'v1.0.4',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    createdBy: 'admin_user',
    summary: 'Enabled strict keyword filters and AI pre-screening'
  },
  {
    versionId: 'v1.0.3',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(),
    createdBy: 'system',
    summary: 'System baseline configuration'
  }
];
