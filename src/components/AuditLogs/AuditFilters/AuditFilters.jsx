import React from 'react';
import { Download } from 'lucide-react';
import { exportToCSV } from '../../../services/auditLogsService';
import './AuditFilters.css';

export default function AuditFilters({ adminFilter, setAdminFilter, filteredLogs }) {
    return (
        <div className="toolbar" style={{ display: 'flex', gap: '10px', marginBottom: '16px' }}>
            <select className="select" id="aud-admin" value={adminFilter} onChange={(e) => setAdminFilter(e.target.value)}>
                <option value="">All admins</option>
                <option value="Riya Kapoor">Riya Kapoor</option>
                <option value="Sam Torres">Sam Torres</option>
                <option value="Nadia Khan">Nadia Khan</option>
                <option value="Priya Desai">Priya Desai</option>
            </select>
            <button className="btn btn-ghost d-flex align-items-center gap-2" style={{ marginLeft: 'auto' }} onClick={() => exportToCSV(filteredLogs, 'audit_logs.csv')}>
                <Download size={15} /> Export CSV
            </button>
        </div>
    );
}
