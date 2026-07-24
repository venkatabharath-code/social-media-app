import React from 'react';

export default function InternalNotes() {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
      <div className="empty-row" style={{ marginBottom: '20px', color: 'var(--color-text-muted)', flex: 'none' }}>No internal notes yet.</div>
      <div style={{ display: 'flex', flexDirection: 'column', width: '100%', maxWidth: '900px' }}>
        <textarea className="textarea" style={{ height: '120px', marginBottom: '12px', fontWeight: 'bold', width: '100%' }} placeholder="Add an internal note (not visible to user)..."></textarea>
        <button className="btn btn-ghost" style={{ background: 'var(--color-surface-offset)', color: 'var(--color-text)', alignSelf: 'flex-start' }}><i className="bi bi-sticky-note" style={{ fontSize: '15px', marginRight: '6px' }}></i> Add note</button>
      </div>
    </div>
  );
}
