import React, { useState, useRef, useEffect } from 'react';
import { UserPlus, CheckCircle, ArrowUpCircle, Eye, MoreVertical, FileText, MessageSquare, User, Check, Copy, Link, ShieldAlert, History, FileDown, Edit3 } from 'lucide-react';
import { pillClasses, reasonMapping } from '@/data/reportsData';
import './ReportsTable.css';

const TypeIcon = ({ type }) => {
  if (type === 'Post') return <FileText size={14} className="me-1" />;
  if (type === 'Message' || type === 'Comment') return <MessageSquare size={14} className="me-1" />;
  if (type === 'Profile') return <User size={14} className="me-1" />;
  return null;
};

const Avatar = ({ userDetails, targetName }) => {
  if (userDetails?.avatarUrl) {
    return <img src={userDetails.avatarUrl} alt={targetName} className="table-avatar" />;
  }
  const initial = targetName.replace('@', '').charAt(0).toUpperCase();
  return <div className="table-avatar-placeholder d-flex align-items-center justify-content-center">{initial}</div>;
};

const ReportsTable = ({ data, onAction, onRowClick }) => {
  const [openDropdownId, setOpenDropdownId] = useState(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setOpenDropdownId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const toggleDropdown = (e, id) => {
    e.stopPropagation();
    setOpenDropdownId(prev => prev === id ? null : id);
  };

  const handleAction = (e, actionType, row) => {
    e.stopPropagation();
    setOpenDropdownId(null);
    onAction(actionType, row);
  };

  return (
    <div className="reports-table-wrapper" ref={dropdownRef}>
      <table className="reports-table" aria-label="Moderation Reports">
        <thead>
          <tr>
            <th scope="col">CASE ID</th>
            <th scope="col">TYPE</th>
            <th scope="col">REASON</th>
            <th scope="col">REPORTERS</th>
            <th scope="col">TARGET</th>
            <th scope="col">SEVERITY</th>
            <th scope="col">STATUS</th>
            <th scope="col">DATE</th>
            <th scope="col" className="text-end pe-4">ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {data.map((row) => {
            const rawDate = new Date(row.createdAt);
            const dateStr = rawDate.toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' });
            const timeStr = rawDate.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
            const uniqueReportersCount = [...new Set(row.reports.map(r => r.reporter))].length;

            return (
              <tr
                key={row.caseId}
                className="clickable-row"
                onClick={() => onRowClick(row)}
                tabIndex={0}
                aria-label={`View details for case ${row.caseId}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    onRowClick(row);
                  }
                }}
              >
                <td>
                  <div className="report-id fw-medium">{row.caseId}</div>
                  <div className="table-subtext">#{row.caseId.split('-')[1]}</div>
                </td>
                <td>
                  <span className={`pill d-inline-flex align-items-center ${pillClasses.type[row.type]}`}>
                    <TypeIcon type={row.type} />
                    {row.type}
                  </span>
                </td>
                <td>
                  <div className="report-reason fw-medium">{row.reason}</div>
                  <div className="table-subtext">{reasonMapping[row.reason] || 'Violation of terms'}</div>
                </td>
                <td>
                  <div className="fw-medium">{row.reports.length} Reports</div>
                  <div className="table-subtext">{uniqueReportersCount} Unique</div>
                </td>
                <td>
                  <div className="d-flex align-items-center gap-2">
                    <Avatar userDetails={row.reportedUserDetails} targetName={row.target} />
                    <div>
                      <div className="fw-medium">{row.target}</div>
                      <div className="table-subtext">User</div>
                    </div>
                  </div>
                </td>
                <td>
                  <span className={`pill d-inline-flex align-items-center ${pillClasses.severity[row.severity]}`}>
                    {row.severity === 'High' && <div className="status-dot high"></div>}
                    {row.severity}
                  </span>
                </td>
                <td>
                  <span className={`pill d-inline-flex align-items-center ${pillClasses.status[row.status] || 'status-pending'}`}>
                    {row.status === 'Pending' && <div className="status-dot warning"></div>}
                    {row.status}
                  </span>
                </td>
                <td>
                  <div className="fw-medium">{dateStr}</div>
                  <div className="table-subtext">{timeStr}</div>
                </td>
                <td className="text-end">
                  <div className="action-buttons d-flex align-items-center justify-content-end position-relative">
                    <button
                      className="action-btn d-flex align-items-center justify-content-center tooltip-wrapper"
                      aria-label="View details"
                      data-tooltip="View Details"
                      onClick={(e) => handleAction(e, 'view', row)}
                    >
                      <Eye size={17} strokeWidth={1.5} />
                    </button>
                    <button
                      className="action-btn d-flex align-items-center justify-content-center tooltip-wrapper"
                      aria-label="Quick resolve"
                      data-tooltip="Quick Resolve"
                      onClick={(e) => handleAction(e, 'resolve', row)}
                    >
                      <CheckCircle size={17} strokeWidth={1.5} />
                    </button>
                    <button
                      className="action-btn d-flex align-items-center justify-content-center"
                      onClick={(e) => toggleDropdown(e, row.caseId)}
                      aria-label="More actions"
                    >
                      <MoreVertical size={17} strokeWidth={1.5} />
                    </button>

                    {openDropdownId === row.caseId && (
                      <div className="table-action-dropdown">
                        <button onClick={(e) => handleAction(e, 'assign', row)}><UserPlus size={14}/> Assign Moderator</button>
                        <button onClick={(e) => handleAction(e, 'escalate', row)}><ArrowUpCircle size={14}/> Escalate Case</button>
                        <button onClick={(e) => handleAction(e, 'investigate', row)}><ShieldAlert size={14}/> Mark Under Investigation</button>
                        <button onClick={(e) => handleAction(e, 'note', row)}><Edit3 size={14}/> Add Internal Note</button>
                        <button onClick={(e) => handleAction(e, 'merge', row)}><Link size={14}/> Merge Duplicate</button>
                        <button onClick={(e) => handleAction(e, 'history', row)}><History size={14}/> View Audit History</button>
                        <div className="dropdown-divider"></div>
                        <button onClick={(e) => handleAction(e, 'copy_id', row)}><Copy size={14}/> Copy Case ID</button>
                        <button onClick={(e) => handleAction(e, 'export', row)}><FileDown size={14}/> Export Case</button>
                      </div>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default ReportsTable;
