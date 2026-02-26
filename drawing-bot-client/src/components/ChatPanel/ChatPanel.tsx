import { useEffect, useMemo, useRef } from 'react';
import { useChatStore } from '../../store/chatStore';
import { InputBox } from '../InputBox/InputBox';
import { Message } from '../Message/Message';
import './ChatPanel.css';

interface ChatPanelProps {
  onSend: (prompt: string) => Promise<void>;
}

export function ChatPanel({ onSend }: ChatPanelProps) {
  const messages = useChatStore((state) => state.messages);
  const loading = useChatStore((state) => state.loading);
  const error = useChatStore((state) => state.error);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  const renderedMessages = useMemo(
    () => messages.map((message) => <Message key={message.id} message={message} />),
    [messages]
  );

  return (
    <div className="chat-panel">
      <div className="chat-panel__header">
        <h2 className="chat-panel__title">בוט מצייר</h2>
      </div>

      <div className="chat-panel__messages">
        {messages.length === 0 && !error && (
          <div className="chat-panel__empty">
            <p>כתבו בקשה לציור כדי להתחיל</p>
          </div>
        )}

        {error && (
          <div className="chat-panel__error">
            <p className="chat-panel__error-text">{error}</p>
          </div>
        )}

        {renderedMessages}

        {loading && (
          <div className="chat-panel__loading">
            <div className="chat-panel__loading-spinner"></div>
            <span>הבוט מצייר...</span>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="chat-panel__footer">
        <InputBox loading={loading} onSend={onSend} />
      </div>
    </div>
  );
}
