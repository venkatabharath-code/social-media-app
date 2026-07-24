import React, { useEffect } from 'react';
import { X, UserPlus, CheckCircle, ArrowUpCircle, ShieldBan, ShieldAlert, Paperclip } from 'lucide-react';
import { pillClasses } from '@/data/reportsData';
import './ReportDetailsDrawer.css';

const ReportDetailsDrawer = ({ isOpen, report, onClose, onAction }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!report) return null;

  const uniqueReporters = [...new Set(report.reports?.map(r => r.reporter) || [])];

  return (
    <>
      <div className={`drawer-backdrop ${isOpen ? 'open' : ''}`} onClick={onClose} aria-hidden="true" />
      
      <div
        className={`report-drawer d-flex flex-column ${isOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
      >
        <div className="drawer-header d-flex justify-content-between align-items-center">
          <h2 id="drawer-title" className="drawer-title">Case {report.caseId} Details</h2>
          <button className="drawer-close-btn d-flex align-items-center justify-content-center" onClick={onClose} aria-label="Close details">
            <X size={20} />
          </button>
        </div>

        <div className="drawer-content d-flex flex-column">
          <section className="drawer-section d-flex flex-column">
            <h3 className="section-title">Case Information</h3>
            <div className="metadata-grid">
              <div className="meta-item d-flex flex-column">
                <span className="meta-label">Case ID</span>
                <span className="meta-value">{report.caseId}</span>
              </div>
              <div className="meta-item d-flex flex-column">
                <span className="meta-label">Status</span>
                <span className={`pill ${pillClasses.status[report.status] || 'status-pending'}`}>{report.status}</span>
              </div>
              <div className="meta-item d-flex flex-column">
                <span className="meta-label">Assigned To</span>
                <span className={`meta-value ${!report.assignedModerator ? 'unassigned' : ''}`}>
                  {report.assignedModerator || 'Unassigned'}
                </span>
              </div>
              <div className="meta-item d-flex flex-column">
                <span className="meta-label">Created Date</span>
                <span className="meta-value">{new Date(report.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="meta-item d-flex flex-column">
                <span className="meta-label">Last Updated</span>
                <span className="meta-value">{new Date(report.updatedAt).toLocaleDateString()}</span>
              </div>
            </div>
          </section>

          <section className="drawer-section d-flex flex-column">
            <h3 className="section-title">Report Summary</h3>
            <div className="metadata-grid">
              <div className="meta-item d-flex flex-column">
                <span className="meta-label">Total Reports</span>
                <span className="meta-value count-badge">{report.reports?.length || 0}</span>
              </div>
              <div className="meta-item d-flex flex-column">
                <span className="meta-label">Unique Reporters</span>
                <span className="meta-value count-badge">{uniqueReporters.length}</span>
              </div>
              <div className="meta-item d-flex flex-column">
                <span className="meta-label">Most Common Reason</span>
                <span className="meta-value">{report.reason}</span>
              </div>
              <div className="meta-item d-flex flex-column">
                <span className="meta-label">Highest Severity</span>
                <span className={`pill ${pillClasses.severity[report.severity]}`}>{report.severity}</span>
              </div>
            </div>
          </section>

          <section className="drawer-section d-flex flex-column">
            <h3 className="section-title">Reported Content ({report.contentId || 'Unknown ID'})</h3>
            <div className="content-preview-box">
              {report.contentPreview ? (
                <p className="preview-text">{report.contentPreview}</p>
              ) : (
                <div className="preview-placeholder">Content preview unavailable</div>
              )}
              {report.evidenceSnapshot && (
                <div className="evidence-attachment d-flex justify-content-between">
                  <Paperclip size={14} />
                  <span>Evidence Attached</span>
                  <a href={report.evidenceSnapshot} target="_blank" rel="noreferrer">View File</a>
                </div>
              )}
            </div>
          </section>

          <section className="drawer-section user-profiles d-flex flex-column">
            <div className="profile-card w-100">
              <h4 className="profile-role">Reported User (Target)</h4>
              <div className="profile-name">{report.target}</div>
              <div className="profile-stats d-flex flex-column">
                <div><span>Account Age:</span> {report.reportedUserDetails?.accountAgeDays || '?'} days</div>
                <div><span>Previous Violations:</span> {report.reportedUserDetails?.previousViolations || '0'}</div>
                <div><span>Status:</span> {report.reportedUserDetails?.isVerified ? 'Verified' : 'Unverified'}</div>
              </div>
            </div>
          </section>

          <section className="drawer-section d-flex flex-column">
            <h3 className="section-title">Individual Reports</h3>
            <div className="individual-reports-list d-flex flex-column">
              {report.reports?.map((r) => (
                <div key={r.reportId} className="individual-report-card d-flex flex-column">
                  <div className="ir-header d-flex justify-content-between">
                    <span className="ir-id">{r.reportId}</span>
                    <span className="ir-time">{new Date(r.submittedTime).toLocaleString()}</span>
                  </div>
                  <div className="ir-reporter"><strong>Reporter:</strong> {r.reporter}</div>
                  <div className="ir-reason"><strong>Reason:</strong> {r.reason}</div>
                  {r.comments && <div className="ir-comments"><strong>Comments:</strong> {r.comments}</div>}
                </div>
              ))}
            </div>
          </section>

          <section className="drawer-section d-flex flex-column">
            <h3 className="section-title">Reporter List</h3>
            <div className="reporter-list d-flex flex-wrap">
              {uniqueReporters.map((reporter, idx) => (
                <div key={idx} className="reporter-item">
                  <span className="reporter-name">{reporter}</span>
                </div>
              ))}
            </div>
          </section>

          {}
          <section className="drawer-section d-flex flex-column">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h3 className="section-title mb-0">Internal Notes ({report.moderatorNotes?.length || 0})</h3>
              <button className="btn-link-action" onClick={() => onAction('note', report)}>
                + Add Note
              </button>
            </div>
            {report.moderatorNotes && report.moderatorNotes.length > 0 ? (
              <div className="individual-reports-list d-flex flex-column">
                {report.moderatorNotes.map((note) => (
                  <div key={note.id} className="individual-report-card d-flex flex-column">
                    <div className="ir-header d-flex justify-content-between">
                      <span className="ir-id">{note.author}</span>
                      <span className="ir-time">{new Date(note.timestamp).toLocaleString()}</span>
                    </div>
                    <div className="ir-comments">{note.note}</div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="meta-value muted">No internal notes added yet.</p>
            )}
          </section>

          <section className="drawer-section d-flex flex-column">
            <div className="d-flex justify-content-between align-items-center mb-2">
              <h3 className="section-title mb-0">Moderation Timeline</h3>
              <button className="btn-link-action" onClick={() => onAction('history', report)}>
                View Audit Log
              </button>
            </div>
            <div className="timeline-container d-flex flex-column">
              {report.timeline && report.timeline.length > 0 ? (
                report.timeline.map((event, idx) => (
                  <div key={idx} className="timeline-item d-flex">
                    <div className="timeline-marker"></div>
                    <div className="timeline-details d-flex flex-column">
                      <div className="timeline-event">{event.event}</div>
                      <div className="timeline-meta">
                        {new Date(event.timestamp).toLocaleString()} • {event.actor}
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <p className="meta-value muted">No timeline events available.</p>
              )}
            </div>
          </section>
        </div>

        <div className="drawer-footer">
          <h4 className="footer-title">Moderation Actions</h4>
          <div className="drawer-actions-grid">
            <button className="drawer-action-btn d-flex align-items-center justify-content-center" onClick={() => onAction('assign', report)}>
              <UserPlus size={16} /> Assign Moderator
            </button>
            <button className="drawer-action-btn d-flex align-items-center justify-content-center" onClick={() => onAction('note', report)}>
              Add Internal Note
            </button>
            <button className="drawer-action-btn d-flex align-items-center justify-content-center resolve" onClick={() => onAction('resolve', report)}>
              <CheckCircle size={16} /> Resolve Case
            </button>
            <button className="drawer-action-btn d-flex align-items-center justify-content-center escalate" onClick={() => onAction('escalate', report)}>
              <ArrowUpCircle size={16} /> Escalate Case
            </button>
            <button className="drawer-action-btn d-flex align-items-center justify-content-center destructive" onClick={() => onAction('suspend_user', report)}>
              <ShieldAlert size={16} /> Suspend User
            </button>
            <button className="drawer-action-btn d-flex align-items-center justify-content-center destructive" onClick={() => onAction('ban_user', report)}>
              <ShieldBan size={16} /> Ban User
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

export default ReportDetailsDrawer;
