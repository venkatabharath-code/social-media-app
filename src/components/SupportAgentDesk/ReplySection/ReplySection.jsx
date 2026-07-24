import React from 'react';
import { Send } from 'lucide-react';
import { quickReplies } from "../../../data/SupportDeskData";

export default function ReplySection({ activeTicket, replyText, setReplyText, handleQuickReply, handleSendReply }) {
  return (
    <div className="reply-bar">
      <div className="quick-replies" style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '8px' }}>
        {quickReplies.map(reply => (
          <button key={reply} className="macro-chip" onClick={() => handleQuickReply(reply)}>{reply}</button>
        ))}
      </div>
      <div className="reply-row">
        <textarea className="textarea" placeholder={`Type your reply to ${activeTicket.user}...`} value={replyText} onChange={(e) => setReplyText(e.target.value)}></textarea>
        <button className="queue btn-actions d-flex align-items-center gap-2" style={{ alignSelf: 'flex-end' }} onClick={handleSendReply}>
          <Send size={15} />
          Send
        </button>
      </div>
    </div>
  );
}
