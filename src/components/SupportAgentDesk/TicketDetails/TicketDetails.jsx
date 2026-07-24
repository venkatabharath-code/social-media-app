import React from 'react';

export default function TicketDetails({ activeTicket }) {
  return (
    <>
      <div className="info-row"><span className="info-label">User</span><span>{activeTicket.user}</span></div>
      <div className="info-row"><span className="info-label">Category</span><span className="badge badge-blue">{activeTicket.category}</span></div>
      <div className="info-row"><span className="info-label">Channel</span><span>{activeTicket.channel}</span></div>
      <div className="info-row"><span className="info-label">Assignee</span><span>{activeTicket.assignee === 'mine' ? 'Unassigned' : activeTicket.assignee}</span></div>
      <div className="info-row"><span className="info-label">Priority</span><span className="badge badge-error">{activeTicket.priority}</span></div>
      <div className="info-row"><span className="info-label">Status</span><span className="badge badge-warning">{activeTicket.status}</span></div>
      <div className="info-row"><span className="info-label">Opened</span><span>{activeTicket.time} ago</span></div>
      <div className="info-row"><span className="info-label">Tags</span><span>{activeTicket.tags.join(', ')}</span></div>
    </>
  );
}
