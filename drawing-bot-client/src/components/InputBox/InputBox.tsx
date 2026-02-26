import { useEffect, useRef, useState } from 'react';
import './InputBox.css';

interface InputBoxProps {
  loading: boolean;
  onSend: (prompt: string) => Promise<void>;
}

export function InputBox({ loading, onSend }: InputBoxProps) {
  const [inputValue, setInputValue] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (!loading) {
      textareaRef.current?.focus();
    }
  }, [loading]);

  const handleSendMessage = async () => {
    const trimmed = inputValue.trim();
    if (!trimmed || loading) return;

    setInputValue('');
    await onSend(trimmed);
  };

  const handleKeyDown = async (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      await handleSendMessage();
    }
  };

  return (
    <div className="input-box">
      <textarea
        ref={textareaRef}
        className="input-box__textarea"
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="כתוב/כתבי בקשה לציור..."
        disabled={loading}
        autoFocus
        rows={3}
      />
      <button
        className="input-box__send-button"
        onClick={() => void handleSendMessage()}
        disabled={loading || !inputValue.trim()}
      >
        {loading ? 'שולח...' : 'שלח'}
      </button>
    </div>
  );
}
