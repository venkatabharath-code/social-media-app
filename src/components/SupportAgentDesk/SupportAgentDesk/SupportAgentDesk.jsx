import React, { useState, useEffect } from "react";
import { Search, Bell, HelpCircle, UserPlus, ArrowUpCircle, CheckCircle, Moon, Sun } from "lucide-react";
import SupportHeader from "../SupportHeader/SupportHeader";
import TicketList from "../TicketList/TicketList";
import TicketDetails from "../TicketDetails/TicketDetails";
import TicketHistory from "../TicketHistory/TicketHistory";
import ReplySection from "../ReplySection/ReplySection";
import InternalNotes from "../InternalNotes/InternalNotes";
import "./SupportAgentDesk.css";
import { initialTickets, resolvedTodayCount } from "../../../data/SupportDeskData";

const SupportAgentDesk = () => {
  const [tickets, setTickets] = useState(() => {
    const saved = localStorage.getItem('supportTickets');
    return saved ? JSON.parse(saved) : initialTickets;
  });
  
  useEffect(() => {
    localStorage.setItem('supportTickets', JSON.stringify(tickets));
  }, [tickets]);

  const [activeTicketId, setActiveTicketId] = useState('TCK-501');
  const [queueFilter, setQueueFilter] = useState('mine');
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [activeWTab, setActiveWTab] = useState('conversation');
  const [replyText, setReplyText] = useState('');

  const filteredTickets = tickets.filter(t => {
    const matchesQueue = queueFilter === 'all' || (queueFilter === 'mine' && t.assignee === 'mine');
    const matchesCat = categoryFilter === '' || t.category === categoryFilter;
    const term = searchQuery.toLowerCase();
    const matchesSearch = term === '' || t.subject.toLowerCase().includes(term) || t.user.toLowerCase().includes(term) || t.id.toLowerCase().includes(term);
    return matchesQueue && matchesCat && matchesSearch;
  });

  const activeTicket = tickets.find(t => t.id === activeTicketId);

  const statusBadge = (s) => {
    const map = { Open: 'badge-warning', 'In progress': 'badge-blue', High: 'badge-error', Medium: 'badge-warning', Resolved: 'badge-success', Escalated: 'badge-error' };
    return <span className={`badge ${map[s] || 'badge-neutral'}`}>{s}</span>;
  };

  const handleSendReply = () => {
    if (!replyText.trim()) return;
    const newThread = [...activeTicket.thread, { who: 'us', text: replyText }];
    setTickets(tickets.map(t => t.id === activeTicketId ? { ...t, thread: newThread, status: t.status === 'Open' ? 'In progress' : t.status } : t));
    setReplyText('');
  };

  const handleAction = (action) => {
    if (!activeTicket) return;
    setTickets(tickets.map(t => t.id === activeTicketId ? { ...t, ...action } : t));
  };

  const handleQuickReply = (text) => {
    setReplyText(text);
  };

  const openCount = tickets.filter(t => t.status === 'Open').length;
  const inProgressCount = tickets.filter(t => t.status === 'In progress').length;
  const escalatedCount = tickets.filter(t => t.status === 'Escalated').length;
  const resolvedToday = resolvedTodayCount;

  return (
    <div className="main">
      <header className="topbar d-flex justify-content-between align-items-center w-100">
        <h2 className="page-title m-0">Support Agent Desk</h2>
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
        <SupportHeader
          openCount={openCount}
          inProgressCount={inProgressCount}
          escalatedCount={escalatedCount}
          resolvedToday={resolvedToday}
        />
      <div className="stat-strip">
        <div className="stat-mini"><div className="stat-mini-label">Open tickets</div><div className="stat-mini-val">{openCount}</div></div>
        <div className="stat-mini"><div className="stat-mini-label">In progress</div><div className="stat-mini-val">{inProgressCount}</div></div>
        <div className="stat-mini"><div className="stat-mini-label">Escalated</div><div className="stat-mini-val">{escalatedCount}</div></div>
        <div className="stat-mini"><div className="stat-mini-label">Avg CSAT</div><div className="stat-mini-val">4.6 ★</div></div>
      </div>
      <div className="support-layout">
        <TicketList
          queueFilter={queueFilter}
          setQueueFilter={setQueueFilter}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          categoryFilter={categoryFilter}
          setCategoryFilter={setCategoryFilter}
          filteredTickets={filteredTickets}
          activeTicketId={activeTicketId}
          setActiveTicketId={setActiveTicketId}
          setActiveWTab={setActiveWTab}
          statusBadge={statusBadge}
        />
        <div className="support-workspace">
          {activeTicket && (
            <>
              <div className="workspace-head">
                <div>
                  <div style={{ fontWeight: 700, fontSize: '14.5px' }}>{activeTicket.id} — {activeTicket.subject}</div>
                  <div style={{ fontSize: '12.5px', color: 'var(--color-text-muted)', marginTop: '2px' }}>{activeTicket.user} · {activeTicket.channel} · <span className="badge badge-blue" style={{ fontSize: '11px' }}>{activeTicket.category}</span> {statusBadge(activeTicket.priority)} {statusBadge(activeTicket.status)}</div>
                </div>
                <div className="row-actions">
                  <button className="btn btn-action d-flex align-items-center gap-2" onClick={() => handleAction({ assignee: 'mine' })}>
                    <UserPlus size={15} /> Assign to me
                  </button>
                  <button className="btn btn-action d-flex align-items-center gap-2" onClick={() => handleAction({ status: 'Escalated' })}>
                    <ArrowUpCircle size={15} /> Escalate
                  </button>
                  <button className="queue btn-actions d-flex align-items-center gap-2" onClick={() => handleAction({ status: 'Resolved' })}>
                    <CheckCircle size={15} /> Resolve
                  </button>
                </div>
              </div>
              <div className="workspace-tabs">
                <button className={`wtab ${activeWTab === 'conversation' ? 'active' : ''}`} onClick={() => setActiveWTab('conversation')}>Conversation</button>
                <button className={`wtab ${activeWTab === 'notes' ? 'active' : ''}`} onClick={() => setActiveWTab('notes')}>Internal Notes</button>
                <button className={`wtab ${activeWTab === 'info' ? 'active' : ''}`} onClick={() => setActiveWTab('info')}>User Info</button>
              </div>
              <div className="workspace-body">
                <div className={`wpanel ${activeWTab === 'conversation' ? 'active' : ''}`}>
                  <TicketHistory activeTicket={activeTicket} />
                </div>
                <div className={`wpanel ${activeWTab === 'notes' ? 'active' : ''}`}>
                  <InternalNotes />
                </div>
                <div className={`wpanel ${activeWTab === 'info' ? 'active' : ''}`}>
                  <TicketDetails activeTicket={activeTicket} />
                </div>
              </div>
              <ReplySection 
                activeTicket={activeTicket}
                replyText={replyText}
                setReplyText={setReplyText}
                handleQuickReply={handleQuickReply}
                handleSendReply={handleSendReply}
              />
            </>
          )}
        </div>
      </div>
      </div>
    </div>
  );
};

export default SupportAgentDesk;
