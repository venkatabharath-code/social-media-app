export const ACTIVITIES = [
  {
    id: 1,
    type: "user-registered",
    icon: "👤",
    iconClass: "laf-icon-blue",
    title: "New user registered",
    desc: "John Smith joined the platform",
    time: "2m ago",
  },
  {
    id: 2,
    type: "report-resolved",
    icon: "✓",
    iconClass: "laf-icon-success",
    title: "Report resolved",
    desc: "Report #4521 has been resolved",
    time: "8m ago",
  },
  {
    id: 3,
    type: "user-suspended",
    icon: "⚠",
    iconClass: "laf-icon-warning",
    title: "User suspended",
    desc: "User @alex_james was suspended",
    time: "15m ago",
  },
  {
    id: 4,
    type: "verification",
    icon: "🛡",
    iconClass: "laf-icon-purple",
    title: "Verification submitted",
    desc: "New verification from Sarah Wilson",
    time: "22m ago",
  },
  {
    id: 5,
    type: "ticket",
    icon: "🎫",
    iconClass: "laf-icon-primary",
    title: "Support ticket created",
    desc: "Ticket #8921 created by Mark",
    time: "35m ago",
  },
];

export const NOTIFICATIONS = [
  {
    id: 1,
    priority: "High",
    priorityClass: "notif-high",
    title: "Server maintenance scheduled",
    desc: "Jul 21, 2025 08:00 PM – 10:00 PM",
    time: "10m ago",
  },
  {
    id: 2,
    priority: "Medium",
    priorityClass: "notif-medium",
    title: "3 reports require review",
    desc: "Please review high priority reports",
    time: "25m ago",
  },
  {
    id: 3,
    priority: "Low",
    priorityClass: "notif-low",
    title: "New update available",
    desc: "Version 2.4.0 is now available",
    time: "2h ago",
  },
];

export const RECENT_USERS = [
  {
    name: "John Smith",
    email: "john.smith@email.com",
    joined: "Jul 20, 2025 10:24 AM",
    status: "Active",
    initials: "JS",
    color: "ru-av-blue",
  },
  {
    name: "Emily Johnson",
    email: "emily.j@email.com",
    joined: "Jul 20, 2025 09:41 AM",
    status: "Active",
    initials: "EJ",
    color: "ru-av-purple",
  },
  {
    name: "Michael Brown",
    email: "michael.b@email.com",
    joined: "Jul 20, 2025 08:15 AM",
    status: "Pending",
    initials: "MB",
    color: "ru-av-warning",
  },
  {
    name: "Sarah Wilson",
    email: "sarah.w@email.com",
    joined: "Jul 20, 2025 07:33 AM",
    status: "Active",
    initials: "SW",
    color: "ru-av-success",
  },
  {
    name: "David Lee",
    email: "david.lee@email.com",
    joined: "Jul 20, 2025 06:22 AM",
    status: "Active",
    initials: "DL",
    color: "ru-av-primary",
  },
];

export const RECENT_USERS_STATUS_CLASS = {
  Active: "ru-badge-active",
  Pending: "ru-badge-pending",
  Banned: "ru-badge-banned",
};

export const REPORTS_DATA = [
  { name: "Resolved", value: 312, pct: "92.0%", color: "var(--color-success)" },
  { name: "Pending", value: 27, pct: "8.0%", color: "var(--color-warning)" },
  { name: "Reopened", value: 4, pct: "1.2%", color: "var(--color-blue)" },
  { name: "Escalated", value: 6, pct: "1.8%", color: "var(--color-error)" },
];

export const SYSTEM_SERVICES = [
  {
    name: "CPU Usage",
    iconKey: "Cpu",
    status: "Normal",
    usage: 45,
    statusClass: "sh-normal",
    barClass: "sh-bar-success",
  },
  {
    name: "Memory Usage",
    iconKey: "Server",
    status: "Normal",
    usage: 62,
    statusClass: "sh-normal",
    barClass: "sh-bar-success",
  },
  {
    name: "Storage Usage",
    iconKey: "HardDrive",
    status: "Warning",
    usage: 78,
    statusClass: "sh-warning",
    barClass: "sh-bar-warning",
  },
  {
    name: "Database",
    iconKey: "Database",
    status: "Healthy",
    usage: null,
    statusClass: "sh-healthy",
    label: "Connected",
  },
  {
    name: "API Services",
    iconKey: "Wifi",
    status: "Healthy",
    usage: null,
    statusClass: "sh-healthy",
    label: "Operational",
  },
  {
    name: "Redis Cache",
    iconKey: "Layers",
    status: "Healthy",
    usage: null,
    statusClass: "sh-healthy",
    label: "Connected",
  },
];

export const USER_GROWTH_PERIODS = ["7 Days", "30 Days", "90 Days"];

export const USER_GROWTH_DATA = {
  "7 Days": [
    { day: "Jul 14", value: 120000 },
    { day: "Jul 15", value: 121500 },
    { day: "Jul 16", value: 122800 },
    { day: "Jul 17", value: 124100 },
    { day: "Jul 18", value: 125300 },
    { day: "Jul 19", value: 126200 },
    { day: "Jul 20", value: 128942 },
  ],
  "30 Days": [
    { day: "Jun 21", value: 105000 },
    { day: "Jun 27", value: 108000 },
    { day: "Jul 3", value: 111500 },
    { day: "Jul 7", value: 114000 },
    { day: "Jul 11", value: 117200 },
    { day: "Jul 16", value: 120800 },
    { day: "Jul 20", value: 128942 },
  ],
  "90 Days": [
    { day: "Apr 21", value: 78000 },
    { day: "May 6", value: 88000 },
    { day: "May 21", value: 96000 },
    { day: "Jun 5", value: 104000 },
    { day: "Jun 20", value: 112000 },
    { day: "Jul 5", value: 120000 },
    { day: "Jul 20", value: 128942 },
  ],
};

export const USER_GROWTH_FILTERS = [
  { label: "Platform", options: ["All", "Web", "Mobile"] },
  { label: "Region", options: ["All", "Americas", "EMEA", "APAC"] },
  { label: "User Segment", options: ["All", "Free", "Pro", "Enterprise"] },
];

export const FILTER_DEFS = {
  platform: { label: "Platform", options: ["All", "iOS", "Android", "Web"] },
  region: {
    label: "Region",
    options: ["All", "APAC", "EMEA", "Americas", "LATAM"],
  },
  country: {
    label: "Country",
    options: ["All", "IN", "US", "UK", "DE", "JP", "NG", "AE"],
  },
  category: {
    label: "Category",
    options: [
      "All",
      "Hate speech",
      "Harassment",
      "Spam",
      "Nudity",
      "Scam",
      "Impersonation",
    ],
  },
  severity: { label: "Severity", options: ["All", "High", "Medium", "Low"] },
  outcome: {
    label: "Outcome",
    options: ["All", "Resolved", "Escalated", "Reopened"],
  },
  queue: {
    label: "Queue",
    options: ["All", "General", "Billing", "Technical", "Trust & Safety"],
  },
  assignee: {
    label: "Assignee",
    options: ["All", "Riya Kapoor", "Team A", "Team B", "Unassigned"],
  },
  environment: {
    label: "Environment",
    options: ["All", "Production", "Staging"],
  },
  userSegment: {
    label: "User Segment",
    options: ["All", "Free", "Premium", "Business"],
  },
};

export const STATUS_BADGE = {
  Active: "badge-success",
  Resolved: "badge-success",
  Approved: "badge-success",
  Operational: "badge-success",
  Suspended: "badge-warning",
  Pending: "badge-warning",
  "Needs resubmission": "badge-warning",
  Medium: "badge-warning",
  Open: "badge-warning",
  Degraded: "badge-warning",
  "In progress": "badge-blue",
  Banned: "badge-error",
  Escalated: "badge-error",
  Rejected: "badge-error",
  High: "badge-error",
  Low: "badge-neutral",
};

export const DETAILS_PAGE_SIZE = 10;

export const CHART_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export const CHART_PIE_COLORS = [
  "var(--color-primary)",
  "var(--color-blue)",
  "var(--color-success)",
  "var(--color-warning)",
  "var(--color-error)",
  "var(--color-purple)",
];

export const CHART_STACKED_COLORS = [
  "var(--color-primary)",
  "var(--color-blue)",
  "var(--color-success)",
  "var(--color-warning)",
];

export const SIDEBAR_NOTIFICATION_DATA = {
  "Content Moderation": {
    title: "Content Moderation",
    count: 34,
    summary: "34 items pending moderation review",
    items: [
      { label: "Flagged Posts", val: "14" },
      { label: "Reported Comments", val: "12" },
      { label: "Profile Violations", val: "8" },
    ],
    targetUrl: "/dashboard/reports-pending",
  },
  Reports: {
    title: "Pending Reports",
    count: 27,
    summary: "27 reports require immediate action",
    items: [
      { label: "High Severity", val: "2 (Hate speech)" },
      { label: "Medium Severity", val: "1 (Impersonation)" },
      { label: "Low Severity", val: "24 (Spam)" },
    ],
    targetUrl: "/dashboard/reports-pending",
  },
  Verification: {
    title: "Identity Verifications",
    count: 18,
    summary: "18 ID documents pending review",
    items: [
      { label: "Passports", val: "10 (IN, JP)" },
      { label: "Driver Licenses", val: "5 (DE, US)" },
      { label: "National IDs", val: "3 (NG, AE)" },
    ],
    targetUrl: "/dashboard/verifications-pending",
  },
  "Support Agent Desk": {
    title: "Support Queue",
    count: 9,
    summary: "9 tickets currently unassigned",
    items: [
      { label: "Billing Queue", val: "2" },
      { label: "Technical Queue", val: "4" },
      { label: "General Access", val: "3" },
    ],
    targetUrl: "/dashboard/open-tickets",
  },
};
