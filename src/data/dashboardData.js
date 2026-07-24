export const kpiDefs = [
  {
    key: "total-users",
    label: "Total Users",
    value: "128,942",
    delta: "+4.2%",
    dir: "up",
    icon: "users",
  },
  {
    key: "new-signups",
    label: "New Signups",
    value: "842",
    delta: "+11%",
    dir: "up",
    icon: "user-plus",
  },
  {
    key: "active-users",
    label: "Active Users (24h)",
    value: "41,208",
    delta: "+1.8%",
    dir: "up",
    icon: "activity",
  },
  {
    key: "verified-users",
    label: "Verified Users",
    value: "19,760",
    delta: "+2.1%",
    dir: "up",
    icon: "shield-check",
  },
  {
    key: "reports-pending",
    label: "Reports Pending",
    value: "27",
    delta: "-6.4%",
    dir: "down",
    icon: "alert-triangle",
  },
  {
    key: "reports-resolved",
    label: "Reports Resolved (7d)",
    value: "312",
    delta: "+9.5%",
    dir: "up",
    icon: "check-circle-2",
  },
  {
    key: "verifications-pending",
    label: "Verifications Pending",
    value: "18",
    delta: "+3",
    dir: "up",
    icon: "id-card",
  },
  {
    key: "banned-users",
    label: "Banned Users",
    value: "1,204",
    delta: "+0.5%",
    dir: "up",
    icon: "ban",
  },
  {
    key: "suspended-users",
    label: "Suspended Users",
    value: "3,120",
    delta: "+1.2%",
    dir: "up",
    icon: "user-x",
  },
  {
    key: "open-tickets",
    label: "Open Tickets",
    value: "94",
    delta: "+8",
    dir: "up",
    icon: "ticket",
  },

  {
    key: "system-health",
    label: "System Health",
    value: "99.4%",
    delta: "+0.1%",
    dir: "up",
    icon: "heart-pulse",
  },
];

export const getKpis = () => kpiDefs;

const users = [
  {
    name: "Aarav Sharma",
    handle: "@aarav.sh",
    status: "Active",
    verified: true,
    risk: "Low",
    joined: "2024-02-11",
    posts: 214,
    active: true,
    platform: "iOS",
    region: "APAC",
    userSegment: "Premium",
    country: "IN",
  },
  {
    name: "Meera Iyer",
    handle: "@meera_i",
    status: "Suspended",
    verified: false,
    risk: "High",
    joined: "2023-11-02",
    posts: 98,
    active: false,
    platform: "Android",
    region: "APAC",
    userSegment: "Free",
    country: "IN",
  },
  {
    name: "Devon Clarke",
    handle: "@devonc",
    status: "Active",
    verified: true,
    risk: "Low",
    joined: "2025-01-19",
    posts: 56,
    active: true,
    platform: "Web",
    region: "Americas",
    userSegment: "Business",
    country: "US",
  },
  {
    name: "Priya Nair",
    handle: "@priya.n",
    status: "Banned",
    verified: false,
    risk: "High",
    joined: "2022-06-30",
    posts: 12,
    active: false,
    platform: "Android",
    region: "APAC",
    userSegment: "Free",
    country: "IN",
  },
  {
    name: "Kabir Malhotra",
    handle: "@kabirm",
    status: "Active",
    verified: false,
    risk: "Medium",
    joined: "2024-09-05",
    posts: 340,
    active: true,
    platform: "iOS",
    region: "APAC",
    userSegment: "Free",
    country: "IN",
  },
  {
    name: "Sofia Rossi",
    handle: "@sofia.r",
    status: "Active",
    verified: true,
    risk: "Low",
    joined: "2025-03-22",
    posts: 77,
    active: true,
    platform: "Web",
    region: "EMEA",
    userSegment: "Premium",
    country: "UK",
  },
  {
    name: "Wei Zhang",
    handle: "@weiz",
    status: "Restricted",
    verified: false,
    risk: "Medium",
    joined: "2023-08-14",
    posts: 189,
    active: false,
    platform: "iOS",
    region: "APAC",
    userSegment: "Free",
    country: "JP",
  },
  {
    name: "Fatima Noor",
    handle: "@fnoor",
    status: "Active",
    verified: true,
    risk: "Low",
    joined: "2024-12-01",
    posts: 29,
    active: true,
    platform: "Android",
    region: "EMEA",
    userSegment: "Business",
    country: "AE",
  },
  {
    name: "Liam O Brien",
    handle: "@liamob",
    status: "Active",
    verified: false,
    risk: "Low",
    joined: "2026-07-01",
    posts: 3,
    active: true,
    platform: "Web",
    region: "EMEA",
    userSegment: "Free",
    country: "UK",
  },
  {
    name: "Nina Petrova",
    handle: "@ninap",
    status: "Active",
    verified: true,
    risk: "Low",
    joined: "2026-07-05",
    posts: 8,
    active: true,
    platform: "iOS",
    region: "EMEA",
    userSegment: "Premium",
    country: "DE",
  },
  {
    name: "Carlos Ruiz",
    handle: "@carlosr",
    status: "Active",
    verified: true,
    risk: "Low",
    joined: "2024-06-12",
    posts: 121,
    active: true,
    platform: "Android",
    region: "LATAM",
    userSegment: "Business",
    country: "US",
  },
  {
    name: "Amara Diallo",
    handle: "@amarad",
    status: "Active",
    verified: false,
    risk: "Medium",
    joined: "2025-05-01",
    posts: 44,
    active: true,
    platform: "Web",
    region: "EMEA",
    userSegment: "Free",
    country: "NG",
  },
];

const reports = [
  {
    id: "RPT-1042",
    type: "Post",
    reason: "Hate speech",
    reporter: "@devonc",
    target: "@kabirm",
    severity: "High",
    status: "Pending",
    outcome: "Pending",
    date: "Jul 08",
    platform: "iOS",
    region: "APAC",
    category: "Hate speech",
  },
  {
    id: "RPT-1041",
    type: "Message",
    reason: "Harassment",
    reporter: "@sofia.r",
    target: "@priya.n",
    severity: "High",
    status: "Pending",
    outcome: "Pending",
    date: "Jul 08",
    platform: "Web",
    region: "EMEA",
    category: "Harassment",
  },
  {
    id: "RPT-1040",
    type: "Comment",
    reason: "Spam",
    reporter: "@fnoor",
    target: "@weiz",
    severity: "Low",
    status: "Resolved",
    outcome: "Resolved",
    date: "Jul 07",
    platform: "Android",
    region: "EMEA",
    category: "Spam",
  },
  {
    id: "RPT-1039",
    type: "Profile",
    reason: "Impersonation",
    reporter: "@aarav.sh",
    target: "@unknown22",
    severity: "Medium",
    status: "Escalated",
    outcome: "Escalated",
    date: "Jul 07",
    platform: "iOS",
    region: "APAC",
    category: "Impersonation",
  },
  {
    id: "RPT-1038",
    type: "Post",
    reason: "Nudity",
    reporter: "@meera_i",
    target: "@kabirm",
    severity: "High",
    status: "Pending",
    outcome: "Pending",
    date: "Jul 06",
    platform: "Android",
    region: "APAC",
    category: "Nudity",
  },
  {
    id: "RPT-1037",
    type: "Message",
    reason: "Scam link",
    reporter: "@weiz",
    target: "@spammer99",
    severity: "Medium",
    status: "Resolved",
    outcome: "Resolved",
    date: "Jul 06",
    platform: "iOS",
    region: "APAC",
    category: "Scam",
  },
];

const verifications = [
  {
    name: "Anaya Verma",
    doc: "Passport",
    country: "IN",
    submitted: "Jul 07",
    status: "Pending",
    region: "APAC",
  },
  {
    name: "Lucas Meyer",
    doc: "Driver's License",
    country: "DE",
    submitted: "Jul 07",
    status: "Pending",
    region: "EMEA",
  },
  {
    name: "Chidi Okafor",
    doc: "National ID",
    country: "NG",
    submitted: "Jul 06",
    status: "Needs resubmission",
    region: "EMEA",
  },
  {
    name: "Hana Kobayashi",
    doc: "Passport",
    country: "JP",
    submitted: "Jul 05",
    status: "Approved",
    region: "APAC",
  },
  {
    name: "Omar Haddad",
    doc: "National ID",
    country: "AE",
    submitted: "Jul 05",
    status: "Rejected",
    region: "EMEA",
  },
];

const suspendedUsers = [
  {
    name: "Meera Iyer",
    handle: "@meera_i",
    status: "Suspended",
    risk: "High",
    joined: "2023-11-02",
    reason: "Repeated harassment",
    duration: "30 days",
    region: "APAC",
    category: "Harassment",
  },
  {
    name: "James Obi",
    handle: "@jamesobi",
    status: "Suspended",
    risk: "High",
    joined: "2024-05-12",
    reason: "Hate speech",
    duration: "14 days",
    region: "EMEA",
    category: "Hate speech",
  },
  {
    name: "Layla Hassan",
    handle: "@laylah",
    status: "Suspended",
    risk: "Medium",
    joined: "2023-09-20",
    reason: "Spam campaign",
    duration: "7 days",
    region: "EMEA",
    category: "Spam",
  },
  {
    name: "Tom Brecker",
    handle: "@tombreck",
    status: "Suspended",
    risk: "Medium",
    joined: "2024-01-08",
    reason: "Misleading content",
    duration: "7 days",
    region: "Americas",
    category: "Spam",
  },
  {
    name: "Nia Collins",
    handle: "@niac",
    status: "Suspended",
    risk: "Low",
    joined: "2025-06-15",
    reason: "Temporary review",
    duration: "3 days",
    region: "Americas",
    category: "Harassment",
  },
  {
    name: "Arjun Patel",
    handle: "@arjunp",
    status: "Suspended",
    risk: "High",
    joined: "2023-04-22",
    reason: "Coordinated inauthentic behavior",
    duration: "60 days",
    region: "APAC",
    category: "Hate speech",
  },
];

const tickets = [
  {
    id: "TKT-2081",
    user: "@aarav.sh",
    subject: "Account access issue",
    queue: "General",
    severity: "Medium",
    status: "Open",
    assignee: "Team A",
    created: "Jul 09",
    environment: "Production",
  },
  {
    id: "TKT-2080",
    user: "@meera_i",
    subject: "Payment failed",
    queue: "Billing",
    severity: "High",
    status: "Open",
    assignee: "Riya Kapoor",
    created: "Jul 09",
    environment: "Production",
  },
  {
    id: "TKT-2079",
    user: "@devonc",
    subject: "App crashing on login",
    queue: "Technical",
    severity: "High",
    status: "In progress",
    assignee: "Team B",
    created: "Jul 08",
    environment: "Production",
  },
  {
    id: "TKT-2078",
    user: "@priya.n",
    subject: "Wrong charge on invoice",
    queue: "Billing",
    severity: "Medium",
    status: "Open",
    assignee: "Unassigned",
    created: "Jul 08",
    environment: "Production",
  },
  {
    id: "TKT-2077",
    user: "@kabirm",
    subject: "Report button not working",
    queue: "Trust & Safety",
    severity: "Low",
    status: "Open",
    assignee: "Unassigned",
    created: "Jul 07",
    environment: "Production",
  },
  {
    id: "TKT-2076",
    user: "@sofia.r",
    subject: "Profile photo rejected",
    queue: "General",
    severity: "Low",
    status: "In progress",
    assignee: "Team A",
    created: "Jul 07",
    environment: "Staging",
  },
  {
    id: "TKT-2075",
    user: "@fnoor",
    subject: "Cannot change email address",
    queue: "General",
    severity: "Medium",
    status: "Open",
    assignee: "Unassigned",
    created: "Jul 07",
    environment: "Production",
  },
  {
    id: "TKT-2074",
    user: "@weiz",
    subject: "2FA not working",
    queue: "Technical",
    severity: "High",
    status: "Open",
    assignee: "Team B",
    created: "Jul 06",
    environment: "Staging",
  },
];

const systemHealth = [
  {
    service: "API Gateway",
    status: "Operational",
    uptime: "99.8%",
    latency: "42ms",
    incidents: 0,
    lastCheck: "2m ago",
    environment: "Production",
  },
  {
    service: "Auth Service",
    status: "Operational",
    uptime: "98.7%",
    latency: "58ms",
    incidents: 1,
    lastCheck: "2m ago",
    environment: "Production",
  },
  {
    service: "Database (R/W)",
    status: "Operational",
    uptime: "99.2%",
    latency: "112ms",
    incidents: 0,
    lastCheck: "2m ago",
    environment: "Production",
  },
  {
    service: "CDN",
    status: "Operational",
    uptime: "99.9%",
    latency: "12ms",
    incidents: 0,
    lastCheck: "2m ago",
    environment: "Production",
  },
  {
    service: "Object Storage",
    status: "Degraded",
    uptime: "97.4%",
    latency: "340ms",
    incidents: 2,
    lastCheck: "5m ago",
    environment: "Staging",
  },
  {
    service: "Search Index",
    status: "Operational",
    uptime: "99.1%",
    latency: "88ms",
    incidents: 0,
    lastCheck: "2m ago",
    environment: "Staging",
  },
];

const chartSeries = {
  "total-users": {
    today: [124800, 125200, 125700, 126100, 126900, 127600, 128942],
    "7d": [120000, 121500, 122800, 124100, 125300, 126200, 128942],
    "30d": [105000, 108000, 111500, 114000, 117200, 120800, 128942],
    "90d": [78000, 88000, 96000, 104000, 112000, 120000, 128942],
  },
  "new-signups": {
    today: [18, 22, 19, 25, 28, 24, 31],
    "7d": [95, 110, 88, 132, 140, 121, 156],
    "30d": [310, 340, 290, 380, 410, 370, 420],
    "90d": [820, 910, 780, 960, 1050, 990, 1120],
  },
  "active-users": {
    today: [39800, 40100, 39600, 40400, 40900, 40600, 41208],
    "7d": [38000, 39200, 38800, 40100, 40950, 40500, 41208],
    "30d": [34000, 35500, 36800, 38000, 39200, 40100, 41208],
    "90d": [28000, 30500, 33000, 35500, 37500, 39500, 41208],
  },
  "verified-users": {
    today: [32, 28, 35, 41, 38, 29, 44],
    "7d": [210, 198, 240, 255, 230, 265, 280],
    "30d": [680, 720, 760, 800, 830, 870, 920],
    "90d": [1800, 2100, 2400, 2700, 3000, 3300, 3600],
  },
  "reports-pending": {
    today: [5, 7, 4, 6, 8, 5, 7],
    "7d": [30, 34, 29, 38, 41, 33, 27],
    "30d": [98, 112, 87, 120, 135, 110, 95],
    "90d": [280, 310, 260, 340, 380, 320, 290],
  },
  "verifications-pending": {
    today: [2, 3, 1, 4, 3, 2, 3],
    "7d": [10, 14, 9, 16, 20, 15, 18],
    "30d": [32, 41, 28, 48, 55, 44, 52],
    "90d": [88, 105, 78, 120, 140, 115, 130],
  },
  "banned-users": {
    today: [8, 6, 9, 11, 10, 12, 14],
    "7d": [40, 38, 45, 50, 47, 55, 60],
    "30d": [135, 128, 150, 165, 155, 175, 190],
    "90d": [360, 340, 400, 430, 415, 460, 490],
  },
  "suspended-users": {
    today: [12, 9, 14, 18, 15, 11, 16],
    "7d": [68, 74, 62, 80, 88, 72, 78],
    "30d": [220, 240, 200, 260, 285, 245, 270],
    "90d": [580, 640, 520, 700, 760, 680, 720],
  },
};

const stackedChartSeries = {
  "reports-resolved": {
    today: [
      { day: "Mon", Resolved: 8, Escalated: 1, Reopened: 0 },
      { day: "Tue", Resolved: 11, Escalated: 2, Reopened: 1 },
      { day: "Wed", Resolved: 9, Escalated: 1, Reopened: 0 },
      { day: "Thu", Resolved: 14, Escalated: 2, Reopened: 1 },
      { day: "Fri", Resolved: 12, Escalated: 1, Reopened: 0 },
      { day: "Sat", Resolved: 10, Escalated: 0, Reopened: 0 },
      { day: "Sun", Resolved: 13, Escalated: 1, Reopened: 0 },
    ],
    "7d": [
      { day: "Mon", Resolved: 38, Escalated: 4, Reopened: 2 },
      { day: "Tue", Resolved: 42, Escalated: 3, Reopened: 1 },
      { day: "Wed", Resolved: 35, Escalated: 6, Reopened: 2 },
      { day: "Thu", Resolved: 49, Escalated: 4, Reopened: 3 },
      { day: "Fri", Resolved: 52, Escalated: 5, Reopened: 1 },
      { day: "Sat", Resolved: 44, Escalated: 2, Reopened: 0 },
      { day: "Sun", Resolved: 52, Escalated: 3, Reopened: 1 },
    ],
    "30d": [
      { day: "Mon", Resolved: 140, Escalated: 18, Reopened: 8 },
      { day: "Tue", Resolved: 160, Escalated: 14, Reopened: 5 },
      { day: "Wed", Resolved: 125, Escalated: 22, Reopened: 9 },
      { day: "Thu", Resolved: 175, Escalated: 16, Reopened: 7 },
      { day: "Fri", Resolved: 185, Escalated: 20, Reopened: 6 },
      { day: "Sat", Resolved: 155, Escalated: 10, Reopened: 2 },
      { day: "Sun", Resolved: 170, Escalated: 12, Reopened: 4 },
    ],
    "90d": [
      { day: "Mon", Resolved: 390, Escalated: 48, Reopened: 22 },
      { day: "Tue", Resolved: 440, Escalated: 36, Reopened: 14 },
      { day: "Wed", Resolved: 360, Escalated: 58, Reopened: 28 },
      { day: "Thu", Resolved: 490, Escalated: 42, Reopened: 18 },
      { day: "Fri", Resolved: 520, Escalated: 52, Reopened: 16 },
      { day: "Sat", Resolved: 460, Escalated: 28, Reopened: 8 },
      { day: "Sun", Resolved: 510, Escalated: 34, Reopened: 12 },
    ],
  },
  "open-tickets": {
    today: [
      { day: "Mon", General: 5, Billing: 3, Technical: 7, Safety: 2 },
      { day: "Tue", General: 7, Billing: 4, Technical: 9, Safety: 3 },
      { day: "Wed", General: 4, Billing: 3, Technical: 8, Safety: 2 },
      { day: "Thu", General: 6, Billing: 5, Technical: 10, Safety: 4 },
      { day: "Fri", General: 8, Billing: 4, Technical: 7, Safety: 3 },
      { day: "Sat", General: 3, Billing: 2, Technical: 4, Safety: 1 },
      { day: "Sun", General: 2, Billing: 1, Technical: 3, Safety: 1 },
    ],
    "7d": [
      { day: "Mon", General: 18, Billing: 12, Technical: 24, Safety: 8 },
      { day: "Tue", General: 22, Billing: 9, Technical: 19, Safety: 11 },
      { day: "Wed", General: 15, Billing: 14, Technical: 28, Safety: 6 },
      { day: "Thu", General: 19, Billing: 11, Technical: 22, Safety: 9 },
      { day: "Fri", General: 24, Billing: 8, Technical: 16, Safety: 13 },
      { day: "Sat", General: 11, Billing: 5, Technical: 12, Safety: 4 },
      { day: "Sun", General: 8, Billing: 4, Technical: 9, Safety: 3 },
    ],
    "30d": [
      { day: "Mon", General: 65, Billing: 42, Technical: 88, Safety: 28 },
      { day: "Tue", General: 78, Billing: 35, Technical: 72, Safety: 36 },
      { day: "Wed", General: 52, Billing: 48, Technical: 96, Safety: 22 },
      { day: "Thu", General: 71, Billing: 38, Technical: 82, Safety: 32 },
      { day: "Fri", General: 88, Billing: 28, Technical: 64, Safety: 44 },
      { day: "Sat", General: 38, Billing: 18, Technical: 46, Safety: 14 },
      { day: "Sun", General: 29, Billing: 14, Technical: 36, Safety: 11 },
    ],
  },
};

const kpiMeta = {
  "total-users": {
    title: "Total users",
    chartLabel: "Cumulative users",
    rows: users,
    cols: ["name", "status", "verified", "risk", "joined"],
    stats: [
      ["Active", "108,240"],
      ["Suspended", "3,120"],
      ["Banned", "1,204"],
      ["Growth (7d)", "+4.2%"],
    ],
  },
  "new-signups": {
    title: "New signups",
    chartLabel: "Signups per day",
    rows: users.filter((u) => u.joined >= "2026-07-01"),
    cols: ["name", "joined", "status"],
    stats: [
      ["Today", "156"],
      ["This week", "842"],
      ["Conversion", "68%"],
      ["Growth", "+11%"],
    ],
  },
  "active-users": {
    title: "Active users",
    chartLabel: "Daily active users",
    rows: users.filter((u) => u.active),
    cols: ["name", "status", "risk"],
    stats: [
      ["DAU", "41,208"],
      ["WAU", "89,300"],
      ["MAU", "118,400"],
      ["Stickiness", "46%"],
    ],
  },
  "verified-users": {
    title: "Verified users",
    chartLabel: "Verification approvals",
    rows: users.filter((u) => u.verified),
    cols: ["name", "joined", "risk"],
    stats: [
      ["Verified", "19,760"],
      ["Pending", "18"],
      ["Rejected (7d)", "12"],
      ["Approval rate", "89%"],
    ],
  },
  "reports-pending": {
    title: "Pending reports",
    chartLabel: "Reports opened per day",
    rows: reports.filter((r) => r.status === "Pending"),
    cols: ["id", "type", "reason", "severity", "date"],
    stats: [
      ["High severity", "2"],
      ["Medium", "1"],
      ["Avg response", "4.2h"],
      ["SLA breaches", "1"],
    ],
  },
  "reports-resolved": {
    title: "Resolved reports (7d)",
    chartLabel: "Reports resolved per day",
    rows: reports.filter((r) => r.status === "Resolved"),
    cols: ["id", "type", "reason", "date"],
    stats: [
      ["Resolved", "312"],
      ["Avg time", "3.1h"],
      ["Reopened", "4"],
      ["Accuracy", "96%"],
    ],
  },
  "verifications-pending": {
    title: "Pending verifications",
    chartLabel: "Submissions per day",
    rows: verifications.filter(
      (v) => v.status === "Pending" || v.status === "Needs resubmission",
    ),
    cols: ["name", "doc", "country", "submitted", "status"],
    stats: [
      ["Pending", "18"],
      ["Needs resubmit", "4"],
      ["Avg review time", "6h"],
      ["Backlog trend", "+3"],
    ],
  },
  "banned-users": {
    title: "Banned users",
    chartLabel: "Bans issued per day",
    rows: users.filter((u) => u.status === "Banned"),
    cols: ["name", "status", "joined"],
    stats: [
      ["Total banned", "1,204"],
      ["This week", "+60"],
      ["Appeals open", "62"],
      ["Reversed (7d)", "9"],
    ],
  },
  "suspended-users": {
    title: "Suspended users",
    chartLabel: "Suspensions issued per day",
    rows: suspendedUsers,
    cols: ["name", "handle", "risk", "reason", "duration"],
    stats: [
      ["Total", "3,120"],
      ["This week", "+78"],
      ["Appeals open", "124"],
      ["Lifted (7d)", "31"],
    ],
  },
  "open-tickets": {
    title: "Open tickets",
    chartLabel: "Tickets by queue",
    rows: tickets,
    cols: ["id", "user", "subject", "queue", "severity", "status"],
    stats: [
      ["Total open", "94"],
      ["High priority", "18"],
      ["Unassigned", "34"],
      ["Avg age", "6.4h"],
    ],
  },

  "system-health": {
    title: "System health",
    chartLabel: "Service uptime (%)",

    chartData: [
      { name: "API Gateway", value: 99.8 },
      { name: "Auth Service", value: 98.7 },
      { name: "Database", value: 99.2 },
      { name: "CDN", value: 99.9 },
      { name: "Storage", value: 97.4 },
      { name: "Search Index", value: 99.1 },
    ],
    rows: systemHealth,
    cols: ["service", "status", "uptime", "latency", "incidents"],
    stats: [
      ["Overall", "99.4%"],
      ["Degraded", "1"],
      ["Incidents (7d)", "3"],
      ["MTTR", "14min"],
    ],
  },
};

const FILTER_FIELD_MAP = {
  platform: "platform",
  region: "region",
  userSegment: "userSegment",
  country: "country",
  category: "category",
  severity: "severity",
  outcome: "outcome",
  queue: "queue",
  assignee: "assignee",
  environment: "environment",
};

const applyFilters = (rows, filters = {}) =>
  rows.filter((row) =>
    Object.entries(filters).every(([key, val]) => {
      if (!val || val === "All") return true;
      const field = FILTER_FIELD_MAP[key];
      if (!field) return true;
      return (
        String(row[field] ?? "").toLowerCase() === String(val).toLowerCase()
      );
    }),
  );

export const getKpiDetailData = (key, range = "7d", filters = {}) => {
  const meta = kpiMeta[key];
  if (!meta) return null;

  let chartData;
  if (meta.chartData) {
    chartData = meta.chartData;
  } else if (stackedChartSeries[key]) {
    chartData = stackedChartSeries[key][range] ?? stackedChartSeries[key]["7d"];
  } else {
    chartData = chartSeries[key]?.[range] ?? chartSeries[key]?.["7d"];
  }

  let rawRows;
  switch (key) {
    case "total-users":
      rawRows = users;
      break;
    case "new-signups":
      rawRows = users.filter((u) => u.joined >= "2026-07-01");
      break;
    case "active-users":
      rawRows = users.filter((u) => u.active);
      break;
    case "verified-users":
      rawRows = users.filter((u) => u.verified);
      break;
    case "banned-users":
      rawRows = users.filter((u) => u.status === "Banned");
      break;
    case "reports-pending":
      rawRows = reports.filter((r) => r.status === "Pending");
      break;
    case "reports-resolved":
      rawRows = reports.filter((r) => r.status === "Resolved");
      break;
    case "verifications-pending":
      rawRows = verifications.filter(
        (v) => v.status === "Pending" || v.status === "Needs resubmission",
      );
      break;
    case "suspended-users":
      rawRows = suspendedUsers;
      break;
    case "open-tickets":
      rawRows = tickets;
      break;
    case "system-health":
      rawRows = systemHealth;
      break;
    default:
      rawRows = meta.rows || [];
  }

  const filteredRows = applyFilters(rawRows, filters);

  return { ...meta, rows: filteredRows, chartData };
};

export const getKpiBadgeCounts = () => {
  const pendingReports = reports.filter((r) => r.status === "Pending").length;
  const pendingVerifications = verifications.filter(
    (v) => v.status === "Pending" || v.status === "Needs resubmission",
  ).length;
  const openTickets = tickets.filter((t) => t.status === "Open").length;
  const moderationCount = 34 + (pendingReports - 27);

  return {
    moderation: Math.max(0, moderationCount),
    reports: pendingReports,
    verification: pendingVerifications,
    tickets: openTickets,
  };
};

const notifyDataUpdated = () => {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event("dashboard-data-updated"));
  }
};

export const addUser = (userData, slug) => {
  const user = {
    handle: "@" + userData.name.toLowerCase().replace(/\s+/g, ""),
    posts: 0,
    active: userData.status === "Active",
    platform: "Web",
    region: "APAC",
    userSegment: "Free",
    country: "IN",
    joined: new Date().toISOString().split("T")[0],
    ...userData,
  };
  if (slug === "active-users") {
    user.active = true;
    user.status = user.status || "Active";
  } else if (slug === "verified-users") {
    user.verified = true;
  } else if (slug === "banned-users") {
    user.status = "Banned";
    user.active = false;
  } else if (slug === "new-signups") {
    user.joined = new Date().toISOString().split("T")[0];
  }

  users.splice(1, 0, user);

  const ranges = ["today", "7d", "30d", "90d"];
  ranges.forEach((range) => {
    if (
      chartSeries[slug] &&
      chartSeries[slug][range] &&
      Array.isArray(chartSeries[slug][range])
    ) {
      const data = chartSeries[slug][range];
      chartSeries[slug][range] = [
        ...data.slice(0, -1),
        data[data.length - 1] + 1,
      ];
    }
  });

  const kpiDef = kpiDefs.find((k) => k.key === slug);
  if (kpiDef && kpiDef.value) {
    const val = parseInt(kpiDef.value.replace(/,/g, "")) + 1;
    kpiDef.value = val.toLocaleString();
  }
  notifyDataUpdated();
};

export const addReport = (reportData, slug) => {
  const report = {
    id: "RPT-" + Math.floor(Math.random() * 9000 + 1000),
    reporter: "@admin",
    date: new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
    }),
    platform: "Web",
    region: "APAC",
    category: reportData.reason,
    outcome: slug === "reports-resolved" ? "Resolved" : "Pending",
    ...reportData,
  };
  if (slug === "reports-resolved") {
    report.status = "Resolved";
    report.outcome = "Resolved";
  } else {
    report.status = "Pending";
    report.outcome = "Pending";
  }

  reports.splice(1, 0, report);

  const ranges = ["today", "7d", "30d", "90d"];
  ranges.forEach((range) => {
    if (
      stackedChartSeries[slug] &&
      stackedChartSeries[slug][range] &&
      Array.isArray(stackedChartSeries[slug][range])
    ) {
      const data = stackedChartSeries[slug][range];
      const lastItem = data[data.length - 1];
      if (lastItem && lastItem.Resolved !== undefined) {
        const updatedItem = { ...lastItem, Resolved: lastItem.Resolved + 1 };
        stackedChartSeries[slug][range] = [...data.slice(0, -1), updatedItem];
      }
    } else if (
      chartSeries[slug] &&
      chartSeries[slug][range] &&
      Array.isArray(chartSeries[slug][range])
    ) {
      const data = chartSeries[slug][range];
      chartSeries[slug][range] = [
        ...data.slice(0, -1),
        data[data.length - 1] + 1,
      ];
    }
  });

  const kpiDef = kpiDefs.find((k) => k.key === slug);
  if (kpiDef && kpiDef.value) {
    const val = parseInt(kpiDef.value.replace(/,/g, "")) + 1;
    kpiDef.value = val.toLocaleString();
  }
  notifyDataUpdated();
};

export const addVerification = (verificationData, slug) => {
  const verification = {
    submitted: new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
    }),
    region: "APAC",
    country: (verificationData.country || "").toUpperCase(),
    ...verificationData,
  };
  verifications.splice(1, 0, verification);
  const ranges = ["today", "7d", "30d", "90d"];
  ranges.forEach((range) => {
    if (
      chartSeries[slug] &&
      chartSeries[slug][range] &&
      Array.isArray(chartSeries[slug][range])
    ) {
      const data = chartSeries[slug][range];
      chartSeries[slug][range] = [
        ...data.slice(0, -1),
        data[data.length - 1] + 1,
      ];
    }
  });

  const kpiDef = kpiDefs.find((k) => k.key === slug);
  if (kpiDef && kpiDef.value) {
    const val = parseInt(kpiDef.value.replace(/,/g, "")) + 1;
    kpiDef.value = val.toLocaleString();
  }
  notifyDataUpdated();
};

export const addSuspendedUser = (susUserData, slug) => {
  const susUser = {
    status: "Suspended",
    joined: new Date().toISOString().split("T")[0],
    region: "APAC",
    category: susUserData.reason,
    ...susUserData,
  };
  suspendedUsers.splice(1, 0, susUser);
  const ranges = ["today", "7d", "30d", "90d"];
  ranges.forEach((range) => {
    if (
      chartSeries[slug] &&
      chartSeries[slug][range] &&
      Array.isArray(chartSeries[slug][range])
    ) {
      const data = chartSeries[slug][range];
      chartSeries[slug][range] = [
        ...data.slice(0, -1),
        data[data.length - 1] + 1,
      ];
    }
  });

  const kpiDef = kpiDefs.find((k) => k.key === slug);
  if (kpiDef && kpiDef.value) {
    const val = parseInt(kpiDef.value.replace(/,/g, "")) + 1;
    kpiDef.value = val.toLocaleString();
  }
  notifyDataUpdated();
};

export const addTicket = (ticketData, slug) => {
  const ticket = {
    id: "TKT-" + Math.floor(Math.random() * 9000 + 1000),
    assignee: "Unassigned",
    created: new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
    }),
    environment: "Production",
    ...ticketData,
  };
  tickets.splice(1, 0, ticket);
  const ranges = ["today", "7d", "30d", "90d"];
  ranges.forEach((range) => {
    const series = stackedChartSeries[slug];
    if (series && series[range] && Array.isArray(series[range])) {
      const data = series[range];
      const lastItem = data[data.length - 1];
      if (lastItem) {
        const updatedItem = { ...lastItem };
        let queueKey = ticket.queue;
        if (queueKey === "Trust & Safety") queueKey = "Safety";
        if (updatedItem[queueKey] !== undefined) {
          updatedItem[queueKey] += 1;
        } else if (updatedItem.General !== undefined) {
          updatedItem.General += 1;
        }
        series[range] = [...data.slice(0, -1), updatedItem];
      }
    }
  });

  const kpiDef = kpiDefs.find((k) => k.key === slug);
  if (kpiDef && kpiDef.value) {
    const val = parseInt(kpiDef.value.replace(/,/g, "")) + 1;
    kpiDef.value = val.toLocaleString();
  }
  notifyDataUpdated();
};

export const runDiagnostics = () => {
  systemHealth.forEach((service) => {
    const baseLatency = service.service === "Object Storage" ? 300 : 40;
    const jitter = Math.floor(Math.random() * 20) - 10;
    service.latency = `${baseLatency + jitter}ms`;
    service.lastCheck = "Just now";
    if (service.service === "Object Storage" && Math.random() > 0.5) {
      service.status = "Operational";
    }
  });
  notifyDataUpdated();
};
