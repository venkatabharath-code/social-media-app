import React, { useState, useEffect, useMemo } from 'react';
import { CheckCircle } from 'lucide-react';
import ReportsHeader from '../ReportsHeader/ReportsHeader';
import ReportsSummaryCards from '../ReportsSummaryCards/ReportsSummaryCards';
import ReportFilters from '../ReportFilters/ReportFilters';
import ReportsTable from '../ReportsTable/ReportsTable';
import ReportsPagination from '../ReportsPagination/ReportsPagination';
import { ReportsEmpty, ReportsError } from '../ReportsStates/ReportsStates';
import ConfirmationModal from '@/components/Reports/ConfirmationModal/ConfirmationModal';
import ActionSummaryModal from '../ActionSummaryModal/ActionSummaryModal';
import ReportDetailsDrawer from '../ReportDetailsDrawer/ReportDetailsDrawer';
import ReportActionModal from '../ReportActionModal/ReportActionModal';
import { ReportActions } from '@/services/ReportActions';
import { reportsData, reportFilterOptions } from '@/data/reportsData';
import './Reports.css';

const Reports = () => {
  const [allReports, setAllReports] = useState(() => [...reportsData]);
  const [typeFilter, setTypeFilter] = useState('All');
  const [severityFilter, setSeverityFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('Pending');
  const [assigneeFilter, setAssigneeFilter] = useState('All');
  const [dateRangeFilter, setDateRangeFilter] = useState('All dates');
  const [searchQuery, setSearchQuery] = useState('');

  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0, totalPages: 0 });
  const [sort, setSort] = useState({ field: 'createdAt', direction: 'desc' });

  const [toast, setToast] = useState({ show: false, message: '' });
  const [isSummaryModalOpen, setIsSummaryModalOpen] = useState(false);
  const [selectedDrawerReport, setSelectedDrawerReport] = useState(null);

  const [confirmConfig, setConfirmConfig] = useState({
    isOpen: false,
    title: '',
    description: '',
    confirmText: 'Confirm',
    isDestructive: false,
    onConfirm: null,
  });

  const [actionModal, setActionModal] = useState({
    isOpen: false,
    type: null,
    report: null,

    selectedModerator: '@admin_sarah',
    moderatorSearch: '',
    escalationLevel: 'Trust & Safety',
    escalationReason: '',
    noteText: '',
    selectedMergeIds: [],
    exportFormat: 'CSV',
  });

  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => {
      setToast(prev => ({ ...prev, show: false }));
    }, 3000);
  };

  const commitReportUpdate = (updatedReport, toastMsg) => {
    setAllReports(prev => prev.map(r => r.caseId === updatedReport.caseId ? updatedReport : r));

    const idx = reportsData.findIndex(r => r.caseId === updatedReport.caseId);
    if (idx !== -1) {
      reportsData[idx] = updatedReport;
    }

    if (selectedDrawerReport && selectedDrawerReport.caseId === updatedReport.caseId) {
      setSelectedDrawerReport(updatedReport);
    }

    if (toastMsg) {
      showToast(toastMsg);
    }
  };

  const { filteredReports, calculatedStats, paginatedReports, totalPages } = useMemo(() => {
    let filtered = [...allReports];

    if (typeFilter !== 'All') filtered = filtered.filter(r => r.type === typeFilter);
    if (severityFilter !== 'All') filtered = filtered.filter(r => r.severity === severityFilter);
    if (statusFilter !== 'All') filtered = filtered.filter(r => r.status === statusFilter);
    if (assigneeFilter !== 'All') {
      if (assigneeFilter === 'Unassigned') filtered = filtered.filter(r => !r.assignedModerator);
      else filtered = filtered.filter(r => r.assignedModerator === assigneeFilter);
    }

    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(r =>
        (r.caseId && r.caseId.toLowerCase().includes(q)) ||
        (r.target && r.target.toLowerCase().includes(q)) ||
        (r.contentId && r.contentId.toLowerCase().includes(q)) ||
        (r.reason && r.reason.toLowerCase().includes(q)) ||
        (r.contentPreview && r.contentPreview.toLowerCase().includes(q)) ||
        (r.reports && r.reports.some(rep =>
          (rep.reporter && rep.reporter.toLowerCase().includes(q)) ||
          (rep.reportId && rep.reportId.toLowerCase().includes(q)) ||
          (rep.comments && rep.comments.toLowerCase().includes(q))
        ))
      );
    }

    filtered.sort((a, b) => {
      if (a.caseId < b.caseId) return sort.direction === 'asc' ? -1 : 1;
      if (a.caseId > b.caseId) return sort.direction === 'asc' ? 1 : -1;
      return 0;
    });

    const statsObj = {
      total: filtered.length,
      pending: filtered.filter(r => r.status === 'Pending').length,
      resolved: filtered.filter(r => r.status === 'Resolved').length,
      critical: filtered.filter(r => r.severity === 'High').length,
      uniqueReporters: new Set(filtered.flatMap(r => r.reports ? r.reports.map(rep => rep.reporter) : [])).size,
    };

    const startIndex = (pagination.page - 1) * pagination.limit;
    const paginated = filtered.slice(startIndex, startIndex + pagination.limit);
    const pages = Math.ceil(filtered.length / pagination.limit) || 1;

    return {
      filteredReports: filtered,
      calculatedStats: statsObj,
      paginatedReports: paginated,
      totalPages: pages,
    };
  }, [allReports, typeFilter, severityFilter, statusFilter, assigneeFilter, dateRangeFilter, searchQuery, pagination.page, pagination.limit, sort]);

  useEffect(() => {
    setIsLoading(false);
  }, []);

  useEffect(() => {
    setPagination(prev => ({ ...prev, page: 1, total: filteredReports.length, totalPages }));
  }, [typeFilter, severityFilter, statusFilter, assigneeFilter, dateRangeFilter, searchQuery, filteredReports.length, totalPages]);

  const handleActionClick = async (actionType, report) => {
    if (actionType === 'view') {
      setSelectedDrawerReport(report);
      return;
    }

    if (actionType === 'copy_id') {
      const res = await ReportActions.copyCaseId(report.caseId);
      showToast(res.toastMessage);
      return;
    }

    if (actionType === 'investigate') {
      if (report.status === 'Under Investigation') {
        showToast(`Case ${report.caseId} is already under active investigation`);
        return;
      }
      setConfirmConfig({
        isOpen: true,
        title: 'Mark Under Investigation',
        description: `Are you sure you want to flag case ${report.caseId} as currently under active investigation?`,
        confirmText: 'Start Investigation',
        isDestructive: false,
        onConfirm: () => {
          setConfirmConfig(prev => ({ ...prev, isOpen: false }));
          const { updatedReport, toastMessage } = ReportActions.markUnderInvestigation(report);
          commitReportUpdate(updatedReport, toastMessage);
        }
      });
      return;
    }

    if (actionType === 'resolve') {
      setConfirmConfig({
        isOpen: true,
        title: 'Resolve Case',
        description: `Are you sure you want to mark case ${report.caseId} as resolved?`,
        confirmText: 'Resolve Case',
        isDestructive: false,
        onConfirm: () => {
          setConfirmConfig(prev => ({ ...prev, isOpen: false }));
          const { updatedReport, toastMessage } = ReportActions.resolveCase(report);
          commitReportUpdate(updatedReport, toastMessage);
        }
      });
      return;
    }

    if (actionType === 'suspend_user') {
      setConfirmConfig({
        isOpen: true,
        title: 'Suspend User',
        description: `Are you sure you want to suspend target user ${report.target}?`,
        confirmText: 'Suspend User',
        isDestructive: true,
        onConfirm: () => {
          setConfirmConfig(prev => ({ ...prev, isOpen: false }));
          const { updatedReport, toastMessage } = ReportActions.suspendUser(report);
          commitReportUpdate(updatedReport, toastMessage);
        }
      });
      return;
    }

    if (actionType === 'ban_user') {
      setConfirmConfig({
        isOpen: true,
        title: 'Ban User Permanently',
        description: `Are you sure you want to permanently ban target user ${report.target}? This action cannot be undone.`,
        confirmText: 'Ban User',
        isDestructive: true,
        onConfirm: () => {
          setConfirmConfig(prev => ({ ...prev, isOpen: false }));
          const { updatedReport, toastMessage } = ReportActions.banUser(report);
          commitReportUpdate(updatedReport, toastMessage);
        }
      });
      return;
    }

    setActionModal({
      isOpen: true,
      type: actionType,
      report,
      selectedModerator: report.assignedModerator || '@admin_sarah',
      moderatorSearch: '',
      escalationLevel: 'Trust & Safety',
      escalationReason: '',
      noteText: '',
      selectedMergeIds: [],
      exportFormat: 'CSV',
    });
  };

  const closeActionModal = () => {
    setActionModal(prev => ({ ...prev, isOpen: false, report: null }));
  };

  const handleActionModalSubmit = () => {
    const { type, report, selectedModerator, escalationLevel, escalationReason, noteText, selectedMergeIds, exportFormat } = actionModal;
    if (!report) return;

    if (type === 'assign') {
      const { updatedReport, toastMessage } = ReportActions.assignModerator(report, selectedModerator);
      commitReportUpdate(updatedReport, toastMessage);
      closeActionModal();
    } else if (type === 'escalate') {
      const { updatedReport, toastMessage } = ReportActions.escalateCase(report, escalationLevel, escalationReason);
      commitReportUpdate(updatedReport, toastMessage);
      closeActionModal();
    } else if (type === 'note') {
      try {
        const { updatedReport, toastMessage } = ReportActions.addInternalNote(report, noteText);
        commitReportUpdate(updatedReport, toastMessage);
        closeActionModal();
      } catch (err) {
        showToast(err.message);
      }
    } else if (type === 'merge') {
      try {
        const dupReports = allReports.filter(r => selectedMergeIds.includes(r.caseId));
        const { updatedReport, mergedCaseIds, toastMessage } = ReportActions.mergeDuplicate(report, dupReports);

        setAllReports(prev => prev.filter(r => !mergedCaseIds.includes(r.caseId)).map(r => r.caseId === updatedReport.caseId ? updatedReport : r));
        if (selectedDrawerReport && selectedDrawerReport.caseId === updatedReport.caseId) {
          setSelectedDrawerReport(updatedReport);
        }
        showToast(toastMessage);
        closeActionModal();
      } catch (err) {
        showToast(err.message);
      }
    } else if (type === 'export') {
      const { toastMessage, payload } = ReportActions.exportCase(report, exportFormat);
      console.log('[Backend DTO Export Payload Prepared]:', payload);
      showToast(toastMessage);
      closeActionModal();
    }
  };

  const availableModerators = useMemo(() => {
    const list = reportFilterOptions.assignees.filter(a => a !== 'All' && a !== 'Unassigned' && a !== 'Me');
    if (!actionModal.moderatorSearch) return list;
    return list.filter(m => m.toLowerCase().includes(actionModal.moderatorSearch.toLowerCase()));
  }, [actionModal.moderatorSearch]);

  const similarCases = useMemo(() => {
    if (!actionModal.report) return [];
    return allReports.filter(r => 
      r.caseId !== actionModal.report.caseId &&
      r.status !== 'Resolved' &&
      (r.target === actionModal.report.target || r.reason === actionModal.report.reason || r.type === actionModal.report.type)
    );
  }, [allReports, actionModal.report]);

  return (
    <div className="reports-container d-flex flex-column h-100">
      <ReportsHeader
        searchQuery={searchQuery}
        onSearchChange={(e) => setSearchQuery(e.target.value)}
        onInfoClick={() => setIsSummaryModalOpen(true)}
      />

      <div className="reports-body flex-grow-1 overflow-y-auto d-flex flex-column">
        <ReportsSummaryCards stats={calculatedStats} />

        <ReportFilters
          typeFilter={typeFilter}
          setTypeFilter={setTypeFilter}
          severityFilter={severityFilter}
          setSeverityFilter={setSeverityFilter}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
          assigneeFilter={assigneeFilter}
          setAssigneeFilter={setAssigneeFilter}
          dateRangeFilter={dateRangeFilter}
          setDateRangeFilter={setDateRangeFilter}
        />

        <div className="reports-table-section flex-grow-1">
          {isLoading ? (
            <div className="reports-loading">Loading...</div>
          ) : error ? (
            <ReportsError message={error} onRetry={() => setSort(prev => ({ ...prev }))} />
          ) : paginatedReports.length === 0 ? (
            <ReportsEmpty />
          ) : (
            <div className="table-responsive-wrapper">
              <ReportsTable
                data={paginatedReports}
                onAction={handleActionClick}
                onRowClick={(report) => setSelectedDrawerReport(report)}
              />
            </div>
          )}

          {(!isLoading && !error && paginatedReports.length > 0) && (
            <ReportsPagination
              currentPage={pagination.page}
              totalPages={totalPages}
              totalRecords={filteredReports.length}
              pageSize={pagination.limit}
              onPageChange={(p) => setPagination(prev => ({ ...prev, page: p }))}
              onPageSizeChange={(size) => setPagination(prev => ({ ...prev, limit: size, page: 1 }))}
            />
          )}
        </div>
      </div>

      {}
      <div className={`reports-toast d-flex align-items-center ${toast.show ? 'show' : ''}`}>
        <div className="reports-toast-icon d-flex align-items-center justify-content-center flex-shrink-0">
          <CheckCircle size={18} strokeWidth={2} />
        </div>
        {toast.message}
      </div>

      {}
      <ConfirmationModal
        isOpen={confirmConfig.isOpen}
        title={confirmConfig.title}
        description={confirmConfig.description}
        confirmText={confirmConfig.confirmText}
        isDestructive={confirmConfig.isDestructive}
        onConfirm={confirmConfig.onConfirm}
        onCancel={() => setConfirmConfig(prev => ({ ...prev, isOpen: false }))}
      />

      {}
      <ActionSummaryModal
        isOpen={isSummaryModalOpen}
        onClose={() => setIsSummaryModalOpen(false)}
      />

      {}
      <ReportDetailsDrawer
        isOpen={!!selectedDrawerReport}
        report={selectedDrawerReport}
        onClose={() => setSelectedDrawerReport(null)}
        onAction={handleActionClick}
      />

      {}
      {actionModal.isOpen && actionModal.report && (
        <>
          {}
          {actionModal.type === 'assign' && (
            <ReportActionModal
              isOpen={true}
              title={`Assign Moderator for ${actionModal.report.caseId}`}
              subtitle="Select an active team member to assign this moderation case."
              onClose={closeActionModal}
              onConfirm={handleActionModalSubmit}
              confirmText="Assign Moderator"
            >
              <div className="d-flex flex-column gap-3">
                <input
                  type="text"
                  className="modal-input"
                  placeholder="Search moderators..."
                  value={actionModal.moderatorSearch}
                  onChange={(e) => setActionModal(prev => ({ ...prev, moderatorSearch: e.target.value }))}
                />
                <div className="modal-section-label">Available Team Members</div>
                <div className="modal-selection-list d-flex flex-column">
                  {availableModerators.map(mod => (
                    <label
                      key={mod}
                      className={`selection-card d-flex align-items-center ${actionModal.selectedModerator === mod ? 'selected' : ''}`}
                    >
                      <input
                        type="radio"
                        name="moderator"
                        value={mod}
                        checked={actionModal.selectedModerator === mod}
                        onChange={() => setActionModal(prev => ({ ...prev, selectedModerator: mod }))}
                      />
                      <span>{mod}</span>
                    </label>
                  ))}
                </div>
              </div>
            </ReportActionModal>
          )}

          {}
          {actionModal.type === 'escalate' && (
            <ReportActionModal
              isOpen={true}
              title={`Escalate Case ${actionModal.report.caseId}`}
              subtitle="Escalate to a specialized safety tier for priority evaluation."
              onClose={closeActionModal}
              onConfirm={handleActionModalSubmit}
              confirmText="Escalate Case"
              isDestructive={true}
            >
              <div className="d-flex flex-column gap-3">
                <div>
                  <div className="modal-section-label">Escalation Level</div>
                  <select
                    className="modal-select"
                    value={actionModal.escalationLevel}
                    onChange={(e) => setActionModal(prev => ({ ...prev, escalationLevel: e.target.value }))}
                  >
                    <option value="Senior Moderator">Senior Moderator</option>
                    <option value="Trust & Safety">Trust & Safety</option>
                    <option value="Compliance">Compliance</option>
                    <option value="Legal">Legal Desk</option>
                  </select>
                </div>
                <div>
                  <div className="modal-section-label">Reason for Escalation (Optional)</div>
                  <textarea
                    className="modal-textarea"
                    placeholder="Provide context for the escalation team..."
                    value={actionModal.escalationReason}
                    onChange={(e) => setActionModal(prev => ({ ...prev, escalationReason: e.target.value }))}
                  />
                </div>
              </div>
            </ReportActionModal>
          )}

          {}
          {actionModal.type === 'note' && (
            <ReportActionModal
              isOpen={true}
              title={`Add Internal Note to ${actionModal.report.caseId}`}
              subtitle="Notes are visible only to moderators and administrators."
              onClose={closeActionModal}
              onConfirm={handleActionModalSubmit}
              confirmText="Save Note"
              isDisabled={!actionModal.noteText.trim()}
            >
              <div className="d-flex flex-column">
                <div className="modal-section-label">Note Content</div>
                <textarea
                  className="modal-textarea"
                  maxLength={500}
                  placeholder="Type your moderation audit note..."
                  value={actionModal.noteText}
                  onChange={(e) => setActionModal(prev => ({ ...prev, noteText: e.target.value }))}
                />
                <div className={`char-counter ${actionModal.noteText.length > 450 ? 'warning' : ''}`}>
                  {actionModal.noteText.length} / 500 characters
                </div>
              </div>
            </ReportActionModal>
          )}

          {}
          {actionModal.type === 'merge' && (
            <ReportActionModal
              isOpen={true}
              title={`Merge Duplicates into ${actionModal.report.caseId}`}
              subtitle="Select similar open cases to consolidate into this primary record."
              onClose={closeActionModal}
              onConfirm={handleActionModalSubmit}
              confirmText="Merge Selected Cases"
              isDisabled={actionModal.selectedMergeIds.length === 0}
            >
              <div className="d-flex flex-column gap-3">
                <div className="modal-section-label">
                  Similar Active Cases ({similarCases.length})
                </div>
                {similarCases.length > 0 ? (
                  <div className="modal-selection-list d-flex flex-column">
                    {similarCases.map(sim => (
                      <label
                        key={sim.caseId}
                        className={`selection-card d-flex align-items-start ${actionModal.selectedMergeIds.includes(sim.caseId) ? 'selected' : ''}`}
                      >
                        <input
                          type="checkbox"
                          checked={actionModal.selectedMergeIds.includes(sim.caseId)}
                          onChange={(e) => {
                            const checked = e.target.checked;
                            setActionModal(prev => ({
                              ...prev,
                              selectedMergeIds: checked
                                ? [...prev.selectedMergeIds, sim.caseId]
                                : prev.selectedMergeIds.filter(id => id !== sim.caseId)
                            }));
                          }}
                        />
                        <div className="d-flex flex-column">
                          <div className="fw-bold">{sim.caseId} — {sim.target}</div>
                          <div className="small text-muted">{sim.type} • {sim.reason} ({sim.reports?.length || 1} reports)</div>
                        </div>
                      </label>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted small my-2">No similar open cases found matching this target or reason.</p>
                )}
              </div>
            </ReportActionModal>
          )}

          {}
          {actionModal.type === 'history' && (
            <ReportActionModal
              isOpen={true}
              title={`Audit History for ${actionModal.report.caseId}`}
              subtitle="Immutable log of all case actions, status changes, and assignments."
              onClose={closeActionModal}
              hideFooter={true}
              maxWidth="600px"
            >
              <div className="audit-history-list d-flex flex-column">
                {actionModal.report.auditHistory && actionModal.report.auditHistory.length > 0 ? (
                  actionModal.report.auditHistory.map(log => (
                    <div key={log.id} className="audit-history-item d-flex flex-column">
                      <div className="d-flex justify-content-between align-items-center">
                        <span className="audit-actor">{log.actor}</span>
                        <span className="audit-time">{new Date(log.timestamp).toLocaleString()}</span>
                      </div>
                      <div className="audit-action-tag">{log.action}</div>
                      {log.newValue && (
                        <div className="audit-changes">
                          {log.previousValue ? <span>From: <em>{log.previousValue}</em> &rarr; </span> : null}
                          <span>To: <strong>{log.newValue}</strong></span>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <p className="text-muted small my-3 text-center">No audit history entries logged yet.</p>
                )}
              </div>
            </ReportActionModal>
          )}

          {}
          {actionModal.type === 'export' && (
            <ReportActionModal
              isOpen={true}
              title={`Export Case ${actionModal.report.caseId}`}
              subtitle="Select export format to prepare backend data payload."
              onClose={closeActionModal}
              onConfirm={handleActionModalSubmit}
              confirmText="Prepare Export Payload"
            >
              <div className="d-flex flex-column gap-3">
                <div>
                  <div className="modal-section-label">Format</div>
                  <select
                    className="modal-select"
                    value={actionModal.exportFormat}
                    onChange={(e) => setActionModal(prev => ({ ...prev, exportFormat: e.target.value }))}
                  >
                    <option value="CSV">CSV (Spreadsheet)</option>
                    <option value="PDF">PDF (Audit Document)</option>
                    <option value="JSON">JSON (API Payload)</option>
                  </select>
                </div>
                <div>
                  <div className="modal-section-label">Payload DTO Preview</div>
                  <pre className="payload-preview mb-0">
{JSON.stringify(
  ReportActions.exportCase(actionModal.report, actionModal.exportFormat).payload,
  null,
  2
)}
                  </pre>
                </div>
              </div>
            </ReportActionModal>
          )}
        </>
      )}
    </div>
  );
};

export default Reports;
