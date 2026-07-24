import React, { useState } from 'react';
import { Search, Bell, HelpCircle, Moon, Sun } from "lucide-react";
import AuditFilters from '../AuditFilters/AuditFilters';
import AuditTable from '../AuditTable/AuditTable';
import { auditLogsData } from '../../../data/auditLogsData';
import './AuditLogs.css';

export default function AuditLogs() {
    const [adminFilter, setAdminFilter] = useState('');
    const filteredLogs = auditLogsData.filter(l => adminFilter === '' || l.admin === adminFilter);
    const initials = (n) => n.split(' ').map(w => w[0]).slice(0, 2).join('').toUpperCase();

    return (
        <div className="main">
            <header className="topbar d-flex justify-content-between align-items-center w-100">
                <h2 className="page-title m-0">Audit Logs</h2>
                <div className="d-flex align-items-center gap-3">
                    <div className="search-box">
                        <Search size={16} className="text-muted" />
                        <input type="text" placeholder="Search users, posts, reports..." />
                    </div>
                    <button className="icon-btn p-0 border-0 bg-transparent text-muted" aria-label="Toggle Theme">
                        <Moon size={20} />
                    </button>
                    <button className="icon-btn p-0 border-0 bg-transparent text-muted" aria-label="Notifications">
                        <Bell size={20} />
                    </button>
                    <button className="icon-btn p-0 border-0 bg-transparent text-muted" aria-label="Help and Support">
                        <HelpCircle size={20} />
                    </button>
                </div>
            </header>
            <div className="content page active">
                <AuditFilters adminFilter={adminFilter} setAdminFilter={setAdminFilter} filteredLogs={filteredLogs} />
                <AuditTable filteredLogs={filteredLogs} initials={initials} />
            </div>
        </div>
    );
}
