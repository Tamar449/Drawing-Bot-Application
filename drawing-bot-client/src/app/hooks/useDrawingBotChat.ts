import { useCallback } from 'react';
import { useChatStore } from '../../store/chatStore';
import { useDrawingStore } from '../../store/drawingStore';
import { processDrawingPrompt } from '../../services/drawingBotService';

function createMessageId(role: 'user' | 'bot') {
  return `${role}-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function useDrawingBotChat() {
  const addMessage = useChatStore((state) => state.addMessage);
  const setLoading = useChatStore((state) => state.setLoading);
  const setError = useChatStore((state) => state.setError);
  const groups = useDrawingStore((state) => state.groups);
  const canvasWidth = useDrawingStore((state) => state.canvasWidth);
  const canvasHeight = useDrawingStore((state) => state.canvasHeight);
  const applyChatActionResult = useDrawingStore((state) => state.applyChatActionResult);

  const handleSendPrompt = useCallback(
    async (prompt: string) => {
      addMessage({
        id: createMessageId('user'),
        role: 'user',
        content: prompt,
        timestamp: new Date().toISOString(),
      });

      setLoading(true);
      setError(null);

      try {
        const response = await processDrawingPrompt({
          prompt,
          currentDrawing: { groups },
          canvasWidth,
          canvasHeight,
        });

        addMessage({
          id: createMessageId('bot'),
          role: 'bot',
          content: response.message,
          timestamp: new Date().toISOString(),
        });

        applyChatActionResult(response.newDrawing ?? { groups: [] });
      } catch (error) {
        const errorMessage =
          error instanceof Error ? error.message : 'אירעה שגיאה בשליחת הבקשה לציור';
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    },
    [addMessage, setLoading, setError, groups, canvasWidth, canvasHeight, applyChatActionResult]
  );

  return { handleSendPrompt };
}
