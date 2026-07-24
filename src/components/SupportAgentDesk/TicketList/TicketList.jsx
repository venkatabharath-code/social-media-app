import React from 'react';
import { ticketCategories } from "../../../data/SupportDeskData";

export default function TicketList({
  queueFilter, setQueueFilter, searchQuery, setSearchQuery, categoryFilter, setCategoryFilter,
  filteredTickets, activeTicketId, setActiveTicketId, setActiveWTab, statusBadge
}) {
  return (
    <div className="support-queue">
      <div className="support-queue-head">
        <button className={`queue-filter-btn ${queueFilter === 'mine' ? 'active' : ''}`} onClick={() => setQueueFilter('mine')}>Assigned to me</button>
        <button className={`queue-filter-btn ${queueFilter === 'all' ? 'active' : ''}`} onClick={() => setQueueFilter('all')}>All tickets</button>
      </div>
      <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--color-divider)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div className="search-box" style={{ width: '100%', minWidth: 0 }}>
          <i className="bi bi-search" style={{ fontSize: '16px' }}></i>
          <input type="text" placeholder="Search tickets or users..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
        </div>
        <select className="select" style={{ width: '100%' }} value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
          <option value="">All categories</option>
          {ticketCategories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
      </div>
      <div id="ticket-items">
        {filteredTickets.length > 0 ? filteredTickets.map(t => (
          <div key={t.id} className={`ticket-item ${t.id === activeTicketId ? 'active' : ''}`} onClick={() => { setActiveTicketId(t.id); setActiveWTab('conversation'); }}>
            <div className="ticket-item-top"><span>{t.id} · {t.channel}</span><span>{t.time}</span></div>
            <div className="ticket-item-subj">{t.subject}</div>
            <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', marginBottom: '6px' }}>
              {t.tags.map(tg => <span key={tg} className="badge badge-neutral" style={{ fontSize: '10.5px' }}>{tg}</span>)}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div>{statusBadge(t.priority)} {statusBadge(t.status)}</div>
              {t.status === 'Resolved' && t.rating ? (
                <span style={{ color: 'var(--color-gold)', fontSize: '10px' }}>{Array(t.rating).fill('★').join('')}</span>
              ) : (
                <span className={`sla-timer ${t.sla < 30 ? 'danger' : 'ok'}`}>
                  {t.sla < 0 ? `Overdue ${Math.abs(t.sla)}m` : <><i className="bi bi-stopwatch" style={{ fontSize: '11px', marginRight: '3px' }}></i>{t.sla}m left</>}
                </span>
              )}
            </div>
          </div>
        )) : <div className="empty-state" style={{ padding: '40px 16px' }}><h3>No tickets found</h3><p>Try a different filter or search term.</p></div>}
      </div>
    </div>
  );
}
