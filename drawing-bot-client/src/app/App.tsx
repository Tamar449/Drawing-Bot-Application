import { AuthPanel } from '../components/AuthPanel/AuthPanel';
import { CanvasBoard } from '../components/CanvasBoard/CanvasBoard';
import { CanvasToolbar } from '../components/CanvasToolbar/CanvasToolbar';
import { ChatPanel } from '../components/ChatPanel/ChatPanel';
import { DrawingsGallery } from '../components/DrawingsGallery/DrawingsGallery';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { useDrawingBotChat } from './hooks/useDrawingBotChat';
import { useUserDrawingSession } from './hooks/useUserDrawingSession';
import '../App.css';

function App() {
  const navigate = useNavigate();
  const { handleSendPrompt } = useDrawingBotChat();
  const {
    currentUser,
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
  } = useUserDrawingSession();

  return (
    <Routes>
      <Route
        path="/login"
        element={
          currentUser ? (
            <Navigate to="/drawing" replace />
          ) : (
            <div className="app app--auth">
              <AuthPanel
                mode="login"
                onSwitchMode={(mode) => navigate(mode === 'login' ? '/login' : '/register')}
                loading={authLoading}
                error={authError}
                onRegister={handleRegister}
                onLogin={handleLogin}
                onContinueAsGuest={handleContinueAsGuest}
              />
            </div>
          )
        }
      />
      <Route
        path="/register"
        element={
          currentUser ? (
            <Navigate to="/drawing" replace />
          ) : (
            <div className="app app--auth">
              <AuthPanel
                mode="register"
                onSwitchMode={(mode) => navigate(mode === 'login' ? '/login' : '/register')}
                loading={authLoading}
                error={authError}
                onRegister={handleRegister}
                onLogin={handleLogin}
                onContinueAsGuest={handleContinueAsGuest}
              />
            </div>
          )
        }
      />
      <Route
        path="/drawing"
        element={
          !currentUser ? (
            <Navigate to="/login" replace />
          ) : (
            <div className="app">
              <div className="app__chat-sidebar">
                <ChatPanel onSend={handleSendPrompt} />
              </div>
              <div className="app__main">
                <div className="app__canvas-layout">
                  <CanvasToolbar
                    currentUser={currentUser}
                    isGuest={isGuest}
                    isDrawingsView={activeView === 'drawings'}
                    saveLoading={saveLoading}
                    saveStatus={saveStatus}
                    onSaveToAccount={handleSaveDrawing}
                    onLogout={handleLogout}
                    onOpenMyDrawings={openDrawingsView}
                    onOpenCanvas={() => setActiveView('canvas')}
                  />
                  {activeView === 'drawings' ? (
                    <DrawingsGallery drawings={savedDrawings} onLoadDrawing={handleLoadDrawing} />
                  ) : (
                    <CanvasBoard />
                  )}
                </div>
              </div>
            </div>
          )
        }
      />
      <Route path="*" element={<Navigate to={currentUser ? '/drawing' : '/login'} replace />} />
    </Routes>
  );
}

export default App;
