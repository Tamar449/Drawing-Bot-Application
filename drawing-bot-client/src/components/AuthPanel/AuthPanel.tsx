import { useState } from 'react';
import './AuthPanel.css';

interface AuthPanelProps {
  loading: boolean;
  error: string | null;
  onLogin: (email: string) => Promise<void>;
  onRegister: (username: string, email: string) => Promise<void>;
  onContinueAsGuest: () => void;
  mode: AuthMode;
  onSwitchMode: (mode: AuthMode) => void;
}

export type AuthMode = 'login' | 'register';

export function AuthPanel({
  loading,
  error,
  onLogin,
  onRegister,
  onContinueAsGuest,
  mode,
  onSwitchMode,
}: AuthPanelProps) {
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');

  const isLoginMode = mode === 'login';

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedEmail = email.trim();
    const trimmedUsername = username.trim();

    if (!trimmedEmail) {
      return;
    }

    if (isLoginMode) {
      await onLogin(trimmedEmail);
      return;
    }

    if (!trimmedUsername) {
      return;
    }

    await onRegister(trimmedUsername, trimmedEmail);
  };

  return (
    <section className="auth-panel">
      <div className="auth-panel__tabs">
        <button
          type="button"
          className={`auth-panel__tab ${isLoginMode ? 'auth-panel__tab--active' : ''}`}
          onClick={() => onSwitchMode('login')}
        >
          התחברות
        </button>
        <button
          type="button"
          className={`auth-panel__tab ${!isLoginMode ? 'auth-panel__tab--active' : ''}`}
          onClick={() => onSwitchMode('register')}
        >
          הרשמה
        </button>
      </div>

      <form className="auth-panel__form" onSubmit={(event) => void handleSubmit(event)}>
        {!isLoginMode && (
          <label className="auth-panel__field">
            <span>שם משתמש</span>
            <input
              type="text"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              placeholder="הקלד/י שם משתמש"
              disabled={loading}
            />
          </label>
        )}

        <label className="auth-panel__field">
          <span>אימייל</span>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="name@example.com"
            disabled={loading}
          />
        </label>

        {error && <p className="auth-panel__error">{error}</p>}

        <button type="submit" className="auth-panel__submit" disabled={loading}>
          {loading ? 'אנא המתן/י...' : isLoginMode ? 'התחברות' : 'יצירת חשבון'}
        </button>
        <button
          type="button"
          className="auth-panel__guest"
          onClick={onContinueAsGuest}
          disabled={loading}
        >
          כניסה כאורח
        </button>
      </form>
    </section>
  );
}
