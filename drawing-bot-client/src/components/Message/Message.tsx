import type { ChatMessage } from '../../types/chat.types';
import './Message.css';

interface MessageProps {
  message: ChatMessage;
}

export function Message({ message }: MessageProps) {
  const isUserMessage = message.role === 'user';
  const messageClass = isUserMessage ? 'message message--user' : 'message message--bot';

  const timeString = new Date(message.timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className={messageClass}>
      <div className="message__bubble">
        <p className="message__content">{message.content}</p>
        <span className="message__time">{timeString}</span>
      </div>
    </div>
  );
}
