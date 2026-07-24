import React from 'react';

export default function TicketHistory({ activeTicket }) {
  return (
    <>
      {activeTicket.thread.map((m, i) => (
        <div key={i} className={`bubble ${m.who === 'them' ? 'them' : 'us'}`} style={{ maxWidth: '75%' }}>{m.text}</div>
      ))}
    </>
  );
}
