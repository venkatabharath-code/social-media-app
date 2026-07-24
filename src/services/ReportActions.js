import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

export const createAuditEvent = ({ actor = 'System', action, previousValue = null, newValue = null }) => ({
  id: `AUD-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
  actor,
  action,
  timestamp: new Date().toISOString(),
  previousValue,
  newValue,
});

export const createTimelineEvent = ({ event, actor = 'System' }) => ({
  id: `TL-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
  event,
  timestamp: new Date().toISOString(),
  actor,
});

export const createInternalNote = ({ author = '@admin_sarah', note }) => ({
  id: `NOTE-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
  author,
  note: note.trim(),
  timestamp: new Date().toISOString(),
  isEdited: false,
});

export const ReportActions = {
  assignModerator(report, moderator = '@admin_sarah', actor = '@admin_sarah') {
    const prev = report.assignedModerator || 'Unassigned';
    const updated = {
      ...report,
      assignedModerator: moderator,
      status: report.status === 'Pending' ? 'Assigned' : report.status,
      updatedAt: new Date().toISOString(),
      timeline: [
        ...(report.timeline || []),
        createTimelineEvent({ event: `Assigned to ${moderator}`, actor })
      ],
      auditHistory: [
        ...(report.auditHistory || []),
        createAuditEvent({ actor, action: 'Assign Moderator', previousValue: prev, newValue: moderator })
      ]
    };
    const dto = { caseId: report.caseId, action: 'ASSIGN', payload: { moderator }, timestamp: updated.updatedAt };
    api.post('/reports/assign', dto).catch(() => {});
    return { updatedReport: updated, toastMessage: `Assigned case ${report.caseId} to ${moderator}`, dto };
  },

  escalateCase(report, escalationLevel = 'Trust & Safety', reason = '', actor = '@admin_sarah') {
    const prevStatus = report.status;
    const prevLevel = report.escalationLevel || 'None';
    const updated = {
      ...report,
      status: 'Escalated',
      escalationLevel,
      updatedAt: new Date().toISOString(),
      timeline: [
        ...(report.timeline || []),
        createTimelineEvent({ event: `Escalated to ${escalationLevel}`, actor })
      ],
      auditHistory: [
        ...(report.auditHistory || []),
        createAuditEvent({
          actor,
          action: 'Escalate Case',
          previousValue: `Status: ${prevStatus}, Level: ${prevLevel}`,
          newValue: `Status: Escalated, Level: ${escalationLevel}`
        })
      ]
    };
    const dto = { caseId: report.caseId, action: 'ESCALATE', payload: { escalationLevel, reason }, timestamp: updated.updatedAt };
    api.post('/reports/escalate', dto).catch(() => {});
    return { updatedReport: updated, toastMessage: `Escalated ${report.caseId} to ${escalationLevel}`, dto };
  },

  markUnderInvestigation(report, actor = '@admin_sarah') {
    if (report.status === 'Under Investigation') {
      return { updatedReport: report, toastMessage: `Case ${report.caseId} is already under active investigation`, isDuplicate: true };
    }
    const prevStatus = report.status;
    const updated = {
      ...report,
      status: 'Under Investigation',
      updatedAt: new Date().toISOString(),
      timeline: [
        ...(report.timeline || []),
        createTimelineEvent({ event: 'Marked Under Investigation', actor })
      ],
      auditHistory: [
        ...(report.auditHistory || []),
        createAuditEvent({ actor, action: 'Mark Under Investigation', previousValue: prevStatus, newValue: 'Under Investigation' })
      ]
    };
    const dto = { caseId: report.caseId, action: 'INVESTIGATE', payload: { status: 'Under Investigation' }, timestamp: updated.updatedAt };
    api.patch('/reports/investigate', dto).catch(() => {});
    return { updatedReport: updated, toastMessage: `Investigation started for ${report.caseId}`, dto };
  },

  addInternalNote(report, noteContent, author = '@admin_sarah') {
    if (!noteContent || !noteContent.trim()) {
      throw new Error('Note content cannot be empty');
    }
    const newNote = createInternalNote({ author, note: noteContent });
    const updated = {
      ...report,
      moderatorNotes: [newNote, ...(report.moderatorNotes || [])],
      updatedAt: new Date().toISOString(),
      timeline: [
        ...(report.timeline || []),
        createTimelineEvent({ event: `Internal note added by ${author}`, actor: author })
      ],
      auditHistory: [
        ...(report.auditHistory || []),
        createAuditEvent({ actor: author, action: 'Add Internal Note', previousValue: null, newValue: `Note ID: ${newNote.id}` })
      ]
    };
    const dto = { caseId: report.caseId, action: 'ADD_NOTE', payload: newNote, timestamp: updated.updatedAt };
    api.post('/reports/notes', dto).catch(() => {});
    return { updatedReport: updated, toastMessage: `Internal note added to ${report.caseId}`, dto };
  },

  mergeDuplicate(primaryReport, duplicateReports = [], actor = '@admin_sarah') {
    if (!duplicateReports || duplicateReports.length === 0) {
      throw new Error('Please select at least one duplicate report to merge');
    }

    const mergedReportsList = [...(primaryReport.reports || [])];
    const mergedCaseIds = [];

    duplicateReports.forEach(dup => {
      mergedCaseIds.push(dup.caseId);
      if (dup.reports && dup.reports.length > 0) {
        dup.reports.forEach(r => {
          if (!mergedReportsList.some(existing => existing.reportId === r.reportId)) {
            mergedReportsList.push(r);
          }
        });
      }
    });

    const uniqueReporters = new Set(mergedReportsList.map(r => r.reporter));

    const updated = {
      ...primaryReport,
      reports: mergedReportsList,
      mergedCases: [...(primaryReport.mergedCases || []), ...mergedCaseIds],
      updatedAt: new Date().toISOString(),
      timeline: [
        ...(primaryReport.timeline || []),
        createTimelineEvent({ event: `Merged ${mergedCaseIds.length} duplicate case(s): ${mergedCaseIds.join(', ')}`, actor })
      ],
      auditHistory: [
        ...(primaryReport.auditHistory || []),
        createAuditEvent({ actor, action: 'Merge Duplicate', previousValue: `Reports: ${primaryReport.reports?.length || 0}`, newValue: `Merged ${mergedCaseIds.join(', ')} (Total reports: ${mergedReportsList.length})` })
      ]
    };

    const dto = { caseId: primaryReport.caseId, action: 'MERGE', payload: { mergedCaseIds, totalReports: mergedReportsList.length, uniqueReportersCount: uniqueReporters.size }, timestamp: updated.updatedAt };
    api.post('/reports/merge', dto).catch(() => {});
    return { updatedReport: updated, mergedCaseIds, toastMessage: `Merged ${mergedCaseIds.length} duplicate case(s) into ${primaryReport.caseId}`, dto };
  },

  async copyCaseId(caseId) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(caseId);
        return { success: true, toastMessage: `Case ID ${caseId} copied to clipboard` };
      }

      const textarea = document.createElement('textarea');
      textarea.value = caseId;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      const successful = document.execCommand('copy');
      document.body.removeChild(textarea);

      if (successful) {
        return { success: true, toastMessage: `Case ID ${caseId} copied to clipboard` };
      }
      throw new Error('Fallback copy failed');
    } catch (err) {
      return { success: false, toastMessage: `Failed to copy ${caseId}. Please copy manually.` };
    }
  },

  exportCase(report, format = 'CSV', actor = '@admin_sarah') {
    const payload = {
      exportId: `EXP-${Date.now()}`,
      caseId: report.caseId,
      format,
      generatedAt: new Date().toISOString(),
      requestedBy: actor,
      caseData: {
        type: report.type,
        status: report.status,
        target: report.target,
        severity: report.severity,
        reason: report.reason,
        reportsCount: report.reports?.length || 0,
        timelineEvents: report.timeline?.length || 0,
        auditLogsCount: report.auditHistory?.length || 0,
      }
    };
    api.post('/reports/export', payload).catch(() => {});
    return { success: true, toastMessage: `Export request prepared (${format}) for ${report.caseId}`, payload };
  },

  resolveCase(report, actor = '@admin_sarah') {
    const prevStatus = report.status;
    const now = new Date().toISOString();
    const updated = {
      ...report,
      status: 'Resolved',
      resolutionTimestamp: now,
      updatedAt: now,
      timeline: [
        ...(report.timeline || []),
        createTimelineEvent({ event: 'Case Resolved', actor })
      ],
      auditHistory: [
        ...(report.auditHistory || []),
        createAuditEvent({ actor, action: 'Resolve Case', previousValue: prevStatus, newValue: 'Resolved' })
      ]
    };
    const dto = { caseId: report.caseId, action: 'RESOLVE', payload: { status: 'Resolved', resolutionTimestamp: now }, timestamp: now };
    api.patch('/reports/resolve', dto).catch(() => {});
    return { updatedReport: updated, toastMessage: `Case ${report.caseId} marked as resolved`, dto };
  },

  suspendUser(report, actor = '@admin_sarah') {
    const updated = {
      ...report,
      updatedAt: new Date().toISOString(),
      reportedUserDetails: {
        ...(report.reportedUserDetails || {}),
        isSuspended: true
      },
      timeline: [
        ...(report.timeline || []),
        createTimelineEvent({ event: `Target user ${report.target} suspended`, actor })
      ],
      auditHistory: [
        ...(report.auditHistory || []),
        createAuditEvent({ actor, action: 'Suspend User', previousValue: 'Active', newValue: 'Suspended' })
      ]
    };
    const dto = { caseId: report.caseId, action: 'SUSPEND_USER', payload: { target: report.target }, timestamp: updated.updatedAt };
    api.post('/users/suspend', dto).catch(() => {});
    return { updatedReport: updated, toastMessage: `User ${report.target} suspended successfully`, dto };
  },

  banUser(report, actor = '@admin_sarah') {
    const updated = {
      ...report,
      updatedAt: new Date().toISOString(),
      reportedUserDetails: {
        ...(report.reportedUserDetails || {}),
        isBanned: true
      },
      timeline: [
        ...(report.timeline || []),
        createTimelineEvent({ event: `Target user ${report.target} permanently banned`, actor })
      ],
      auditHistory: [
        ...(report.auditHistory || []),
        createAuditEvent({ actor, action: 'Ban User', previousValue: 'Active', newValue: 'Permanently Banned' })
      ]
    };
    const dto = { caseId: report.caseId, action: 'BAN_USER', payload: { target: report.target }, timestamp: updated.updatedAt };
    api.post('/users/ban', dto).catch(() => {});
    return { updatedReport: updated, toastMessage: `User ${report.target} permanently banned`, dto };
  }
};

export default ReportActions;
