import React, { useRef, useState } from 'react';
import { AlertCircle, Check, Eye, EyeOff, Loader2, Lock, Mail, UserX, X, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenHackMode?: () => void;
  initialMode?: 'login' | 'register';
  onSuccess?: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onOpenHackMode, initialMode = 'login', onSuccess }) => {
  const { loginWithEmail, registerWithEmail, loginWithGoogle, loginAnonymously, resetPassword } = useAuth();
  const logoTapTimesRef = useRef<number[]>([]);
  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>(initialMode);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [username, setUsername] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const clearStatus = () => {
    setError(null);
    setSuccessMessage(null);
  };

  const complete = () => {
    onClose();
    onSuccess?.();
  };

  const handleBrandLogoTap = () => {
    if (mode !== 'login' || !onOpenHackMode) {
      logoTapTimesRef.current = [];
      return;
    }

    const now = Date.now();
    logoTapTimesRef.current = logoTapTimesRef.current.filter((tapTime) => now - tapTime < 900);
    logoTapTimesRef.current.push(now);

    if (logoTapTimesRef.current.length >= 3) {
      logoTapTimesRef.current = [];
      onOpenHackMode();
    }
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    clearStatus();
    setLoading(true);

    try {
      if (mode === 'login') {
        if (!email.trim() || !password) {
          throw new Error('Enter your email and password.');
        }
        await loginWithEmail(email, password);
        complete();
      } else if (mode === 'register') {
        if (!displayName.trim()) throw new Error('Enter your display name.');
        if (username.trim().length < 3) throw new Error('Username must be at least 3 characters.');
        if (password.length < 6) throw new Error('Password must be at least 6 characters.');
        if (password !== confirmPassword) throw new Error('Passwords do not match.');
        await registerWithEmail(email, password, displayName, username);
        complete();
      } else {
        if (!email.trim()) throw new Error('Enter your account email.');
        await resetPassword(email);
        setSuccessMessage('Password reset link sent. Check your email.');
      }
    } catch (err: any) {
      setError(err.message || 'Authentication failed.');
    } finally {
      setLoading(false);
    }
  };

  const runProvider = async (callback: () => Promise<void>, fallback: string) => {
    clearStatus();
    setLoading(true);
    try {
      await callback();
      complete();
    } catch (err: any) {
      let msg = err.message || fallback;
      if (err.code === 'auth/unauthorized-domain' || msg.includes('unauthorized-domain')) {
        msg = 'Google sign-in domain not authorized in Firebase. Please use Email/Password or Guest login.';
      }
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  const resetForm = () => {
    setError(null);
    setSuccessMessage(null);
    setPassword('');
    setConfirmPassword('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm overflow-hidden" role="presentation" onClick={onClose}>
      <div className="relative w-full max-w-[900px] rounded-2xl overflow-hidden bg-white dark:bg-[#111] shadow-2xl border border-zinc-200 dark:border-zinc-800 grid grid-cols-1 md:grid-cols-2 max-h-[90dvh]" role="dialog" aria-modal="true" aria-labelledby="auth-title" onClick={(e) => e.stopPropagation()}>
        
        {/* Left Brand Panel */}
        <div className="hidden md:flex flex-col justify-between p-10 bg-gradient-to-br from-[#0095F6] to-[#7B2FF7] text-white relative">
          <div className="absolute inset-0 bg-black/10 pointer-events-none" />
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 backdrop-blur-md text-xs font-bold tracking-wider uppercase mb-8">
              ChatPro
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight leading-tight mb-4">
              Welcome back to your best conversations.
            </h2>
            <p className="text-white/80 text-sm leading-relaxed">
              Private rooms, secure messaging, and a cleaner way to connect with your team in real time.
            </p>
          </div>
          <div className="relative z-10 space-y-3 text-sm font-medium text-white/90">
            <div className="flex items-center gap-2.5">
              <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5" />
              </div>
              <span>Private-by-default chat spaces</span>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5" />
              </div>
              <span>Shared rooms and direct messaging</span>
            </div>
            <div className="flex items-center gap-2.5">
              <div className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                <Check className="w-3.5 h-3.5" />
              </div>
              <span>Fast access across devices</span>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="relative p-6 sm:p-8 overflow-y-auto flex flex-col justify-between bg-white dark:bg-[#111] text-zinc-900 dark:text-white">
          <button
            type="button"
            className="absolute top-4 right-4 p-2 rounded-xl text-zinc-400 hover:text-zinc-600 dark:hover:text-white bg-zinc-100 dark:bg-zinc-800 transition-colors"
            onClick={onClose}
            aria-label="Close authentication dialog"
          >
            <X className="w-4 h-4" />
          </button>

          <div>
            <button
              type="button"
              aria-label="ChatPro logo"
              onClick={handleBrandLogoTap}
              className="mb-4 grid h-10 w-10 place-items-center rounded-lg bg-zinc-900 text-sm font-bold text-white dark:bg-white dark:text-black"
            >
              C
            </button>
            <div className="mb-6">
              <h1 id="auth-title" className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-white">
                {mode === 'forgot' ? 'Reset password' : mode === 'register' ? 'Create account' : 'Sign in'}
              </h1>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                {mode === 'forgot' ? 'Enter your email to reset your password' : mode === 'register' ? 'Join ChatPro in seconds' : 'Welcome back! Please enter your details.'}
              </p>
            </div>

            {mode !== 'forgot' && (
              <div className="flex border-b border-zinc-200 dark:border-zinc-800 mb-6">
                <button
                  type="button"
                  className={`flex-1 pb-3 text-sm font-semibold transition-colors text-center border-b-2 ${
                    mode === 'login'
                      ? 'text-zinc-900 dark:text-white border-[#0095F6]'
                      : 'text-zinc-400 border-transparent hover:text-zinc-600 dark:hover:text-zinc-300'
                  }`}
                  onClick={() => { setMode('login'); resetForm(); }}
                >
                  Login
                </button>
                <button
                  type="button"
                  className={`flex-1 pb-3 text-sm font-semibold transition-colors text-center border-b-2 ${
                    mode === 'register'
                      ? 'text-zinc-900 dark:text-white border-[#0095F6]'
                      : 'text-zinc-400 border-transparent hover:text-zinc-600 dark:hover:text-zinc-300'
                  }`}
                  onClick={() => { setMode('register'); resetForm(); }}
                >
                  Register
                </button>
              </div>
            )}

            <form className="space-y-4" onSubmit={handleSubmit}>
              {error && (
                <div className="p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-red-700 dark:text-red-300 text-xs flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {successMessage && (
                <div className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-900 text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2">
                  <Check className="w-4 h-4 shrink-0" />
                  <span>{successMessage}</span>
                </div>
              )}

              {mode === 'register' && (
                <>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block">Display name</label>
                    <input
                      required
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full px-4 py-2.5 bg-[#F0F2F5] dark:bg-white/10 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm text-zinc-900 dark:text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#0095F6]"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block">Username</label>
                    <input
                      required
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="janedoe"
                      className="w-full px-4 py-2.5 bg-[#F0F2F5] dark:bg-white/10 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm font-mono text-zinc-900 dark:text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#0095F6]"
                    />
                  </div>
                </>
              )}

              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block">Email</label>
                <div className="relative">
                  <Mail className="absolute left-3.5 top-3 w-4 h-4 text-zinc-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full pl-10 pr-4 py-2.5 bg-[#F0F2F5] dark:bg-white/10 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm text-zinc-900 dark:text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#0095F6]"
                  />
                </div>
              </div>

              {mode !== 'forgot' && (
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-3 w-4 h-4 text-zinc-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-10 pr-10 py-2.5 bg-[#F0F2F5] dark:bg-white/10 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm text-zinc-900 dark:text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#0095F6]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      className="absolute right-3.5 top-3 text-zinc-400 hover:text-zinc-600 dark:hover:text-white"
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              )}

              {mode === 'register' && (
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-zinc-700 dark:text-zinc-300 block">Confirm password</label>
                  <div className="relative">
                    <Lock className="absolute left-3.5 top-3 w-4 h-4 text-zinc-400" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat password"
                      className="w-full pl-10 pr-10 py-2.5 bg-[#F0F2F5] dark:bg-white/10 border border-zinc-200 dark:border-zinc-700 rounded-xl text-sm text-zinc-900 dark:text-white placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-[#0095F6]"
                    />
                  </div>
                </div>
              )}

              {mode === 'login' && (
                <div className="flex justify-end">
                  <button
                    type="button"
                    className="text-xs text-[#0095F6] hover:underline font-semibold"
                    onClick={() => { setMode('forgot'); resetForm(); }}
                  >
                    Forgot password?
                  </button>
                </div>
              )}

              {mode === 'forgot' && (
                <div>
                  <button
                    type="button"
                    className="text-xs text-[#0095F6] hover:underline font-semibold"
                    onClick={() => { setMode('login'); resetForm(); }}
                  >
                    ← Back to login
                  </button>
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-[#0095F6] hover:bg-[#0084e6] text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2 shadow-md shadow-blue-500/25 transition-all cursor-pointer disabled:opacity-60"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <span>{mode === 'forgot' ? 'Send reset link' : mode === 'register' ? 'Create account' : 'Continue'}</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              {mode !== 'forgot' && (
                <>
                  <div className="flex items-center gap-3 my-4">
                    <div className="flex-1 h-px bg-zinc-200 dark:bg-zinc-800" />
                    <span className="text-xs font-semibold text-zinc-400 uppercase tracking-wider">or continue with</span>
                    <div className="flex-1 h-px bg-zinc-200 dark:bg-zinc-800" />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <button
                      type="button"
                      onClick={() => runProvider(() => loginWithGoogle(), 'Google sign-in failed.')}
                      className="w-full py-2.5 px-4 bg-white dark:bg-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-700 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs font-semibold text-zinc-900 dark:text-white flex items-center justify-center gap-2 shadow-2xs transition-transform hover:-translate-y-0.5"
                    >
                      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
                        <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"/>
                        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.15v3.15C3.13 21.32 7.23 24 12 24z"/>
                        <path fill="#FBBC05" d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.15C.42 8.05 0 9.71 0 12s.42 3.95 1.15 5.42l4.13-3.15z"/>
                        <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.23 0 3.13 2.68 1.15 6.58l4.13 3.15c.95-2.83 3.6-4.98 6.72-4.98z"/>
                      </svg>
                      <span>Google</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => runProvider(() => loginAnonymously(), 'Guest sign-in failed.')}
                      className="w-full py-2.5 px-4 bg-white dark:bg-zinc-800 hover:bg-zinc-50 dark:hover:bg-zinc-700 border border-zinc-200 dark:border-zinc-700 rounded-xl text-xs font-semibold text-zinc-900 dark:text-white flex items-center justify-center gap-2 shadow-2xs transition-transform hover:-translate-y-0.5"
                    >
                      <UserX className="w-4 h-4 shrink-0 text-zinc-500" />
                      <span>Guest</span>
                    </button>
                  </div>
                </>
              )}
            </form>
          </div>

          <div className="pt-4 text-center">
            <p className="text-[11px] text-zinc-400 dark:text-zinc-500">
              Protected • real-time messaging
            </p>
          </div>
        </div>

      </div>
    </div>
  );
};
