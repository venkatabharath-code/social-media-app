export const initialTickets = [
  { id: 'TCK-501', subject: 'Cannot verify my ID document', user: '@anayav', category: 'Verification', channel: 'In-app', priority: 'High', status: 'Open', assignee: 'mine', time: '12m', sla: 8, tags: ['Verification', 'Bug'], thread: [] },
  { id: 'TCK-500', subject: 'App crashes when uploading video', user: '@kabirm', category: 'Technical', channel: 'Email', priority: 'Medium', status: 'In progress', assignee: 'mine', time: '40m', sla: 45, tags: ['Crash', 'iOS'], thread: [] },
  { id: 'TCK-499', subject: 'Requesting account data export', user: '@sofia.r', category: 'Account', channel: 'In-app', priority: 'Low', status: 'Open', assignee: 'mine', time: '1h', sla: 120, tags: ['GDPR', 'Data export'], thread: [] },
  { id: 'TCK-498', subject: 'Banned account appeal', user: '@priya.n', category: 'Trust & Safety', channel: 'Email', priority: 'High', status: 'Escalated', assignee: 'unassigned', time: '3h', sla: -15, tags: ['Appeal', 'Ban'], thread: [] },
  { id: 'TCK-497', subject: 'Payment for premium not reflecting', user: '@devonc', category: 'Billing', channel: 'Chat', priority: 'Medium', status: 'Resolved', assignee: 'mine', time: '1d', sla: 0, rating: 5, tags: ['Billing', 'Premium'], thread: [] }
];

export const ticketCategories = [
  "Verification",
  "Technical",
  "Account",
  "Trust & Safety",
  "Billing"
];

export const quickReplies = [
  'Thanks for reaching out, we...',
  'Your issue has been resolved...',
  'We need more information to...',
  'This has been escalated to a...'
];

export const resolvedTodayCount = 17;
