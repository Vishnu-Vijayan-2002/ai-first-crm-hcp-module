import { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addRepMessage, sendChatMessage } from '../store/chatSlice';
import { markLogged } from '../store/interactionSlice';

export default function ChatInterface() {
  const dispatch = useDispatch();
  const { messages, isExtracting } = useSelector((s) => s.chat);
  const status = useSelector((s) => s.interaction.status);
  const [draft, setDraft] = useState('');
  const scrollRef = useRef(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' });
  }, [messages, isExtracting]);

  const send = () => {
    const text = draft.trim();
    if (!text) return;
    dispatch(addRepMessage(text));
    dispatch(sendChatMessage(text));
    setDraft('');
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3>Conversational Log</h3>
        <span className="eyebrow">LangGraph Agent · Groq gemma2-9b-it</span>
      </div>

      <div className="chat-window" ref={scrollRef}>
        {messages.map((m) => (
          <div key={m.id} className={`msg ${m.role}`}>
            {m.role === 'agent' && <div className="agent-label">Agent</div>}
            {m.text}
          </div>
        ))}
        {isExtracting && (
          <div className="msg agent">
            <div className="agent-label">Agent</div>
            <span className="typing-dots"><span /><span /><span /></span>
          </div>
        )}
      </div>

      <div className="chat-input-row">
        <input
          type="text"
          placeholder="Describe the interaction..."
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && send()}
        />
        <button onClick={send} aria-label="Send">➤</button>
      </div>

      <div className="form-actions" style={{ padding: '0 20px 20px' }}>
        <button
          className="btn btn-primary"
          disabled={status === 'logged'}
          onClick={() => dispatch(markLogged())}
        >
          Save Interaction
        </button>
      </div>
    </div>
  );
}
