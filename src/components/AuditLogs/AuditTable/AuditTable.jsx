import React from 'react';
import './AuditTable.css';

export default function AuditTable({ filteredLogs, initials }) {
    return (
        <div className="card table-card" id="aud-table" style={{ background: 'var(--color-surface)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '13px' }}>
                <thead>
                    <tr>
                        <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', color: 'var(--color-text-muted)', borderBottom: '1px solid var(--color-divider)', textTransform: 'uppercase' }}>ADMIN</th>
                        <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', color: 'var(--color-text-muted)', borderBottom: '1px solid var(--color-divider)', textTransform: 'uppercase' }}>ROLE</th>
                        <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', color: 'var(--color-text-muted)', borderBottom: '1px solid var(--color-divider)', textTransform: 'uppercase' }}>ACTION</th>
                        <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', color: 'var(--color-text-muted)', borderBottom: '1px solid var(--color-divider)', textTransform: 'uppercase' }}>REASON</th>
                        <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', color: 'var(--color-text-muted)', borderBottom: '1px solid var(--color-divider)', textTransform: 'uppercase' }}>IP</th>
                        <th style={{ textAlign: 'left', padding: '12px 16px', fontSize: '11px', color: 'var(--color-text-muted)', borderBottom: '1px solid var(--color-divider)', textTransform: 'uppercase' }}>TIME</th>
                    </tr>
                </thead>
                <tbody>
                    {filteredLogs.length > 0 ? filteredLogs.map((l, i) => (
                        <tr key={i} style={{ borderBottom: '1px solid var(--color-divider)' }}>
                            <td className="row-user" style={{ padding: '12px 16px', display: 'flex', alignItems: 'center' }}>
                                <span className="mini-avatar">{initials(l.admin)}</span>{l.admin}
                            </td>
                            <td style={{ padding: '12px 16px' }}><span className="badge badge-neutral">{l.role}</span></td>
                            <td style={{ padding: '12px 16px' }}>{l.action}</td>
                            <td style={{ padding: '12px 16px', color: 'var(--color-text-muted)' }}>{l.reason}</td>
                            <td style={{ padding: '12px 16px', fontFamily: 'monospace', fontSize: '12px' }}>{l.ip}</td>
                            <td style={{ padding: '12px 16px' }}>{l.time}</td>
                        </tr>
                    )) : (
                        <tr><td colSpan="6" className="empty-row" style={{ padding: '20px', textAlign: 'center' }}>No audit logs found.</td></tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
