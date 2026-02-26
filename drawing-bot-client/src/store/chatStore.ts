import { create } from 'zustand';
import type { ChatMessage, ChatState } from '../types/chat.types';

interface ChatStore extends ChatState {
  addMessage: (message: ChatMessage) => void;
  setMessages: (messages: ChatMessage[]) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;
  clearMessages: () => void;
}

export const useChatStore = create<ChatStore>((set) => ({
  messages: [],
  loading: false,
  error: null,
  addMessage: (message: ChatMessage) =>
    set((state) => ({ messages: [...state.messages, message] })),
  setMessages: (messages: ChatMessage[]) => set({ messages, error: null }),
  setLoading: (loading: boolean) => set({ loading }),
  setError: (error: string | null) => set({ error }),
  clearMessages: () => set({ messages: [], error: null }),
}));
