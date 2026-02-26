import { useCallback, useMemo, useState } from 'react';
import { getDrawingsByUser, loginUser, registerUser, saveDrawing } from '../../services/userApiService';
import { useChatStore } from '../../store/chatStore';
import { useDrawingStore } from '../../store/drawingStore';
import { parseChatMessagesJson, parseDrawingStateJson } from '../../types/user.types';
import type { ClientSavedDrawing, LoginDto, RegisterDto, SaveDrawingDto, UserResponse } from '../../types/user.types';
import { buildDefaultTitle, normalizeDrawingsList, normalizeSavedDrawing } from '../utils/savedDrawings';

type AppView = 'canvas' | 'drawings';
type SaveStatus = { type: 'success' | 'error'; text: string } | null;

interface UseUserDrawingSessionResult {
  currentUser: UserResponse | null;
  currentUserId: number | null;
  isGuest: boolean;
  authLoading: boolean;
  saveLoading: boolean;
  authError: string | null;
  saveStatus: SaveStatus;
  activeView: AppView;
  savedDrawings: ClientSavedDrawing[];
  setActiveView: (view: AppView) => void;
  handleRegister: (username: string, email: string) => Promise<void>;
  handleLogin: (email: string) => Promise<void>;
  handleContinueAsGuest: () => void;
  handleLogout: () => void;
  handleSaveDrawing: () => Promise<void>;
  handleLoadDrawing: (drawing: ClientSavedDrawing) => void;
  openDrawingsView: () => void;
}

export function useUserDrawingSession(): UseUserDrawingSessionResult {
  const groups = useDrawingStore((state) => state.groups);
  const loadDrawingState = useDrawingStore((state) => state.loadDrawingState);
  const clearDrawing = useDrawingStore((state) => state.clearDrawing);
  const messages = useChatStore((state) => state.messages);
  const setMessages = useChatStore((state) => state.setMessages);
  const clearMessages = useChatStore((state) => state.clearMessages);

  const [currentUser, setCurrentUser] = useState<UserResponse | null>(null);
  const [savedDrawings, setSavedDrawings] = useState<ClientSavedDrawing[]>([]);
  const [authLoading, setAuthLoading] = useState(false);
  const [saveLoading, setSaveLoading] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [isGuest, setIsGuest] = useState(false);
  const [activeView, setActiveView] = useState<AppView>('canvas');
  const [saveStatus, setSaveStatus] = useState<SaveStatus>(null);

  const currentUserId = useMemo(() => currentUser?.id ?? null, [currentUser]);

  const loadUserDrawings = useCallback(async (userId: number) => {
    const result = await getDrawingsByUser(userId);
    if (!result.ok) {
      setSaveStatus({ type: 'error', text: result.error });
      setSavedDrawings([]);
      return;
    }

    const normalized = result.data
      .map((item) => normalizeSavedDrawing(item))
      .filter((item): item is ClientSavedDrawing => item !== null);
    setSavedDrawings(normalized);
  }, []);

  const handleRegister = useCallback(
    async (username: string, email: string) => {
      setAuthLoading(true);
      setAuthError(null);

      const dto: RegisterDto = {
        username,
        email,
      };
      const result = await registerUser(dto);

      if (!result.ok) {
        setAuthError(result.error);
        setAuthLoading(false);
        return;
      }

      const nextUser = result.data;
      const nextUserId = nextUser.id;

      setCurrentUser(nextUser);
      setIsGuest(false);
      setActiveView('canvas');
      setSaveStatus(null);
      setSavedDrawings(normalizeDrawingsList(nextUser.drawings));
      if (nextUserId) {
        await loadUserDrawings(nextUserId);
      }
      setAuthLoading(false);
    },
    [loadUserDrawings]
  );

  const handleLogin = useCallback(
    async (email: string) => {
      setAuthLoading(true);
      setAuthError(null);

      const dto: LoginDto = { email };
      const result = await loginUser(dto);

      if (!result.ok) {
        setAuthError(result.error);
        setAuthLoading(false);
        return;
      }

      const nextUser = result.data;
      const nextUserId = nextUser.id;

      setCurrentUser(nextUser);
      setIsGuest(false);
      setActiveView('canvas');
      setSaveStatus(null);
      setSavedDrawings(normalizeDrawingsList(nextUser.drawings));
      if (nextUserId) {
        await loadUserDrawings(nextUserId);
      }
      setAuthLoading(false);
    },
    [loadUserDrawings]
  );

  const handleContinueAsGuest = useCallback(() => {
    setAuthError(null);
    setIsGuest(true);
    setActiveView('canvas');
    setSaveStatus(null);
    setCurrentUser({
      id: -1,
      username: 'Guest',
      email: '',
      drawings: [],
    });
    setSavedDrawings([]);
  }, []);

  const handleLogout = useCallback(() => {
    setCurrentUser(null);
    setIsGuest(false);
    setSavedDrawings([]);
    setSaveStatus(null);
    setActiveView('canvas');
    clearDrawing();
    clearMessages();
  }, [clearDrawing, clearMessages]);

  const handleSaveDrawing = useCallback(async () => {
    if (isGuest) {
      setSaveStatus({ type: 'error', text: 'Saving drawings is unavailable in guest mode.' });
      return;
    }

    if (!currentUserId) {
      setSaveStatus({ type: 'error', text: 'Cannot save drawing: missing user id in server response.' });
      return;
    }

    setSaveLoading(true);
    setSaveStatus(null);

    const suggestedTitle = buildDefaultTitle();
    const enteredTitle = window.prompt('Enter a title for the drawing:', suggestedTitle);
    if (enteredTitle === null) {
      setSaveLoading(false);
      setSaveStatus({ type: 'error', text: 'Drawing save was canceled.' });
      return;
    }

    const titleToSave = enteredTitle.trim() || suggestedTitle;
    const dto: SaveDrawingDto = {
      userId: currentUserId,
      title: titleToSave,
      drawingStateJson: JSON.stringify({ groups }),
      chatMessagesJson: JSON.stringify(messages),
    };
    const result = await saveDrawing(dto);

    if (!result.ok) {
      setSaveStatus({ type: 'error', text: result.error });
      setSaveLoading(false);
      return;
    }

    await loadUserDrawings(currentUserId);
    setSaveStatus({ type: 'success', text: result.data.message ?? 'Drawing saved successfully.' });
    setSaveLoading(false);
  }, [currentUserId, groups, isGuest, messages, loadUserDrawings]);

  const handleLoadDrawing = useCallback(
    (drawing: ClientSavedDrawing) => {
      const drawingState = parseDrawingStateJson(drawing.drawingStateJson);
      if (!drawingState) {
        setSaveStatus({ type: 'error', text: 'Could not load the selected drawing.' });
        return;
      }

      setSaveStatus(null);
      loadDrawingState(drawingState);

      if (drawing.chatMessagesJson) {
        const parsedMessages = parseChatMessagesJson(drawing.chatMessagesJson);
        if (parsedMessages) {
          setMessages(parsedMessages);
        } else {
          clearMessages();
          setSaveStatus({
            type: 'error',
            text: 'Drawing loaded, but chat history could not be restored.',
          });
        }
      } else {
        clearMessages();
      }

      setActiveView('canvas');
    },
    [clearMessages, loadDrawingState, setMessages]
  );

  const openDrawingsView = useCallback(() => {
    setActiveView('drawings');
    if (currentUserId) {
      void loadUserDrawings(currentUserId);
    }
  }, [currentUserId, loadUserDrawings]);

  return {
    currentUser,
    currentUserId,
    isGuest,
    authLoading,
    saveLoading,
    authError,
    saveStatus,
    activeView,
    savedDrawings,
    setActiveView,
    handleRegister,
    handleLogin,
    handleContinueAsGuest,
    handleLogout,
    handleSaveDrawing,
    handleLoadDrawing,
    openDrawingsView,
  };
}
