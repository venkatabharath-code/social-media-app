export let reportsData = [
  {
    caseId: 'CAS-1042',
    type: 'Post',
    reason: 'Hate speech', 
    target: '@kabirm',
    severity: 'High',
    status: 'Pending',
    date: 'Jul 08',
    contentId: 'POST-89234',
    reports: [
      { reportId: 'RPT-1042', reporter: '@devonc', reason: 'Hate speech', submittedTime: '2026-07-08T10:24:00Z', comments: 'Very offensive language used against a community.' },
      { reportId: 'RPT-1043', reporter: '@alex_m', reason: 'Harassment', submittedTime: '2026-07-08T11:15:00Z', comments: 'Targeted harassment.' },
      { reportId: 'RPT-1044', reporter: '@sarah123', reason: 'Hate speech', submittedTime: '2026-07-08T13:45:00Z', comments: 'Please remove this post.' }
    ],
    createdAt: '2026-07-08T10:24:00Z',
    updatedAt: '2026-07-08T13:45:00Z',
    assignedModerator: null,
    moderatorNotes: [],
    evidenceSnapshot: 'https://example.com/evidence/1042.jpg',
    resolutionTimestamp: null,
    contentPreview: 'This is a mocked post preview containing hate speech towards a specific group.',
    reportedUserDetails: {
      avatarUrl: null,
      id: 'USR-8821',
      isVerified: false,
      accountAgeDays: 45,
      previousViolations: 2
    },
    timeline: [
      { event: 'First Report Received', timestamp: '2026-07-08T10:24:00Z', actor: 'System' },
      { event: 'Additional Reports Added', timestamp: '2026-07-08T13:45:00Z', actor: 'System' }
    ]
  },
  {
    caseId: 'CAS-1041',
    type: 'Message',
    reason: 'Harassment',
    target: '@priya.n',
    severity: 'High',
    status: 'Pending',
    date: 'Jul 08',
    contentId: 'MSG-55219',
    reports: [
      { reportId: 'RPT-1041', reporter: '@sofia.r', reason: 'Harassment', submittedTime: '2026-07-08T09:15:00Z', comments: 'Stop replying to my posts or I will find you.' }
    ],
    createdAt: '2026-07-08T09:15:00Z',
    updatedAt: '2026-07-08T09:15:00Z',
    assignedModerator: null,
    moderatorNotes: [],
    evidenceSnapshot: null,
    resolutionTimestamp: null,
    contentPreview: 'Stop replying to my posts or I will find you.',
    reportedUserDetails: {
      avatarUrl: null,
      id: 'USR-4421',
      isVerified: true,
      accountAgeDays: 320,
      previousViolations: 0
    },
    timeline: [
      { event: 'Report Created', timestamp: '2026-07-08T09:15:00Z', actor: 'System' }
    ]
  },
  {
    caseId: 'CAS-1040',
    type: 'Comment',
    reason: 'Spam',
    target: '@weiz',
    severity: 'Low',
    status: 'Resolved',
    date: 'Jul 07',
    contentId: 'CMT-11933',
    reports: [
      { reportId: 'RPT-1040', reporter: '@fnoor', reason: 'Spam', submittedTime: '2026-07-07T14:30:00Z', comments: 'Spamming links.' },
      { reportId: 'RPT-1035', reporter: '@john_d', reason: 'Spam', submittedTime: '2026-07-07T14:35:00Z', comments: 'Fake giveaway link.' },
      { reportId: 'RPT-1031', reporter: '@alice_w', reason: 'Scam', submittedTime: '2026-07-07T14:40:00Z', comments: 'Looks like phishing to me.' }
    ],
    createdAt: '2026-07-07T14:30:00Z',
    updatedAt: '2026-07-07T16:45:00Z',
    assignedModerator: '@admin_sarah',
    moderatorNotes: [{ author: '@admin_sarah', note: 'Removed spam comment.', timestamp: '2026-07-07T16:45:00Z' }],
    evidenceSnapshot: null,
    resolutionTimestamp: '2026-07-07T16:45:00Z',
    contentPreview: 'Click here to win a free iPhone!! http://spam.link',
    reportedUserDetails: {
      avatarUrl: null,
      id: 'USR-1121',
      isVerified: false,
      accountAgeDays: 2,
      previousViolations: 5
    },
    timeline: [
      { event: 'First Report Received', timestamp: '2026-07-07T14:30:00Z', actor: 'System' },
      { event: 'Additional Reports Added (11)', timestamp: '2026-07-07T14:59:00Z', actor: 'System' },
      { event: 'Assigned to Moderator', timestamp: '2026-07-07T15:00:00Z', actor: '@admin_sarah' },
      { event: 'Under Review', timestamp: '2026-07-07T15:05:00Z', actor: '@admin_sarah' },
      { event: 'Action Taken', timestamp: '2026-07-07T16:45:00Z', actor: '@admin_sarah' },
      { event: 'Case Closed', timestamp: '2026-07-07T16:45:00Z', actor: 'System' }
    ]
  },
  {
    caseId: 'CAS-1039',
    type: 'Profile',
    reason: 'Impersonation',
    target: '@unknown22',
    severity: 'Medium',
    status: 'Escalated',
    date: 'Jul 07',
    contentId: 'USR-77341',
    reports: [
      { reportId: 'RPT-1039', reporter: '@aarav.sh', reason: 'Impersonation', submittedTime: '2026-07-07T11:05:00Z', comments: 'Pretending to be a celebrity.' },
      { reportId: 'RPT-1038', reporter: '@user_992', reason: 'Impersonation', submittedTime: '2026-07-07T11:15:00Z', comments: 'Fake account.' },
      { reportId: 'RPT-1037', reporter: '@fan_boy1', reason: 'Impersonation', submittedTime: '2026-07-07T11:30:00Z', comments: 'Not the real person.' },
      { reportId: 'RPT-1036', reporter: '@real_deal', reason: 'Impersonation', submittedTime: '2026-07-07T11:45:00Z', comments: 'Impersonation of public figure.' },
      { reportId: 'RPT-1034', reporter: '@aarav.sh', reason: 'Scam', submittedTime: '2026-07-07T11:50:00Z', comments: 'Also scamming people.' }
    ],
    createdAt: '2026-07-07T11:05:00Z',
    updatedAt: '2026-07-07T18:20:00Z',
    assignedModerator: '@admin_sarah',
    moderatorNotes: [{ author: '@admin_sarah', note: 'Escalated to legal for impersonation review.', timestamp: '2026-07-07T18:20:00Z' }],
    evidenceSnapshot: 'https://example.com/evidence/1039.png',
    resolutionTimestamp: null,
    contentPreview: 'Profile bio clearly mimicking a public figure.',
    reportedUserDetails: {
      avatarUrl: null,
      id: 'USR-77341',
      isVerified: false,
      accountAgeDays: 14,
      previousViolations: 1
    },
    timeline: [
      { event: 'First Report Received', timestamp: '2026-07-07T11:05:00Z', actor: 'System' },
      { event: 'Additional Reports Added', timestamp: '2026-07-07T11:50:00Z', actor: 'System' },
      { event: 'Assigned to Moderator', timestamp: '2026-07-07T12:00:00Z', actor: '@admin_sarah' },
      { event: 'Escalated', timestamp: '2026-07-07T18:20:00Z', actor: '@admin_sarah' }
    ]
  },
  {
    caseId: 'CAS-1038',
    type: 'Post',
    reason: 'Nudity',
    target: '@kabirm',
    severity: 'High',
    status: 'Pending',
    date: 'Jul 06',
    contentId: 'POST-89110',
    reports: [
      { reportId: 'RPT-1038', reporter: '@meera_i', reason: 'Nudity', submittedTime: '2026-07-06T20:10:00Z', comments: 'Inappropriate image.' },
      { reportId: 'RPT-1033', reporter: '@safe_web', reason: 'Nudity', submittedTime: '2026-07-06T20:15:00Z', comments: 'Explicit content.' }
    ],
    createdAt: '2026-07-06T20:10:00Z',
    updatedAt: '2026-07-06T20:15:00Z',
    assignedModerator: null,
    moderatorNotes: [],
    evidenceSnapshot: null,
    resolutionTimestamp: null,
    contentPreview: '[Image removed by automated filter - Pending Manual Review]',
    reportedUserDetails: {
      avatarUrl: null,
      id: 'USR-8821',
      isVerified: false,
      accountAgeDays: 45,
      previousViolations: 2
    },
    timeline: [
      { event: 'First Report Received', timestamp: '2026-07-06T20:10:00Z', actor: 'System' },
      { event: 'Additional Reports Added', timestamp: '2026-07-06T20:15:00Z', actor: 'System' }
    ]
  },
  {
    caseId: 'CAS-1037',
    type: 'Message',
    reason: 'Scam link',
    target: '@spammer99',
    severity: 'Medium',
    status: 'Resolved',
    date: 'Jul 06',
    contentId: 'MSG-54002',
    reports: [
      { reportId: 'RPT-1037', reporter: '@weiz', reason: 'Scam link', submittedTime: '2026-07-06T08:45:00Z', comments: 'Received spam DM.' },
      { reportId: 'RPT-1032', reporter: '@user11', reason: 'Scam link', submittedTime: '2026-07-06T08:48:00Z', comments: 'Spam message.' },
      { reportId: 'RPT-1030', reporter: '@user22', reason: 'Scam link', submittedTime: '2026-07-06T08:50:00Z', comments: 'Spam.' }
    ],
    createdAt: '2026-07-06T08:45:00Z',
    updatedAt: '2026-07-06T10:12:00Z',
    assignedModerator: '@admin_mike',
    moderatorNotes: [{ author: '@admin_mike', note: 'Banned user for phishing.', timestamp: '2026-07-06T10:12:00Z' }],
    evidenceSnapshot: null,
    resolutionTimestamp: '2026-07-06T10:12:00Z',
    contentPreview: 'Hey, I made 10k last week using this trick: http://scam.link',
    reportedUserDetails: {
      avatarUrl: null,
      id: 'USR-9988',
      isVerified: false,
      accountAgeDays: 1,
      previousViolations: 0
    },
    timeline: [
      { event: 'First Report Received', timestamp: '2026-07-06T08:45:00Z', actor: 'System' },
      { event: 'Additional Reports Added (7)', timestamp: '2026-07-06T08:59:00Z', actor: 'System' },
      { event: 'Assigned to Moderator', timestamp: '2026-07-06T09:00:00Z', actor: '@admin_mike' },
      { event: 'Action Taken', timestamp: '2026-07-06T10:12:00Z', actor: '@admin_mike' },
      { event: 'Case Closed', timestamp: '2026-07-06T10:12:00Z', actor: 'System' }
    ]
  }
];

reportsData = [
  ...reportsData,
  ...reportsData.map(r => ({ ...r, caseId: r.caseId + '-A' })),
  ...reportsData.map(r => ({ ...r, caseId: r.caseId + '-B' })),
  ...reportsData.map(r => ({ ...r, caseId: r.caseId + '-C' })),
  ...reportsData.map(r => ({ ...r, caseId: r.caseId + '-D' }))
];

export const pillClasses = {
  type: {
    Post:    'type-post',
    Comment: 'type-comment',
    Message: 'type-message',
    Profile: 'type-profile',
  },
  severity: {
    High:   'severity-high',
    Medium: 'severity-medium',
    Low:    'severity-low',
  },
  status: {
    Pending:   'status-pending',
    Resolved:  'status-resolved',
    Escalated: 'status-escalated',
    Assigned:  'status-assigned',
    'Under Investigation': 'status-investigating',
  },
};

export const reportFilterOptions = {
  types:      ['All', 'Post', 'Comment', 'Message', 'Profile'],
  severities: ['All', 'High', 'Medium', 'Low'],
  statuses:   ['All', 'Pending', 'Assigned', 'Under Investigation', 'Resolved', 'Escalated'],
  assignees:  ['All', 'Unassigned', 'Me', '@admin_sarah', '@admin_mike', '@alex_mod'],
  dateRanges: ['All dates', 'Today', 'Last 7 days', 'Last 30 days']
};

export const reasonMapping = {
  'Hate speech': 'Promotes hate or violence',
  'Harassment': 'Abusive or harmful behavior',
  'Spam': 'Repeated unwanted promotional content',
  'Nudity': 'Contains explicit or adult content',
  'Scam link': 'Phishing or malicious links',
  'Impersonation': 'Pretending to be someone else',
  'Scam': 'Fraudulent or deceptive activity'
};

export const pageSizeOptions = [5, 10, 20, 50];
