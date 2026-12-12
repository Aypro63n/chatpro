import React, { useState } from 'react';
import { AlertCircle, Check, CheckCheck, Eye, Key, LogOut, Palette, Shield, User, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { unblockUser } from '../../services/chatService';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SettingsModal: React.FC<SettingsModalProps> = ({ isOpen, onClose }) => {
  const { userProfile, updateProfileData, resetPassword, logout, currentUser } = useAuth();
  const { theme, toggleTheme, potatoMode, togglePotatoMode } = useTheme();
  const [activeTab, setActiveTab] = useState<'account' | 'appearance' | 'privacy' | 'security'>('account');
  const [displayName, setDisplayName] = useState(userProfile?.displayName || '');
  const [username, setUsername] = useState(userProfile?.username || '');
  const [bio, setBio] = useState(userProfile?.bio || '');
  const [photoURL, setPhotoURL] = useState(userProfile?.photoURL || '');
  const [showOnlineStatus, setShowOnlineStatus] = useState(userProfile?.showOnlineStatus !== false);
  const [readReceipts, setReadReceipts] = useState(userProfile?.readReceipts !== false);
  const [saving, setSaving] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [resetSent, setResetSent] = useState(false);

  if (!isOpen) return null;

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);
    setSavedSuccess(false);
    try {
      await updateProfileData({
        displayName: displayName.trim(),
        username: username.trim().toLowerCase(),
        bio: bio.trim(),
        photoURL: photoURL.trim(),
        showOnlineStatus,
        readReceipts
      });
      setSavedSuccess(true);
      window.setTimeout(() => setSavedSuccess(false), 2500);
    } catch (err: any) {
      setError(err.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handlePasswordReset = async () => {
    if (!currentUser?.email) return;
    setError(null);
    try {
      await resetPassword(currentUser.email);
      setResetSent(true);
      window.setTimeout(() => setResetSent(false), 4000);
    } catch (err: any) {
      setError(err.message || 'Failed to send password reset');
    }
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    setError(null);
    try {
      await logout();
      onClose();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Failed to sign out. Please try again.');
    } finally {
      setLoggingOut(false);
    }
  };

  const tabs = [
    ['account', User, 'Account'],
    ['appearance', Palette, 'Appearance'],
    ['privacy', Shield, 'Privacy'],
    ['security', Key, 'Security']
  ] as const;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm">
      <div className="relative w-full max-w-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[85vh]">
        <div className="w-full md:w-56 p-4 border-b md:border-b-0 md:border-r border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-4 px-2">
              <h3 className="font-bold text-base text-zinc-900 dark:text-white">Settings</h3>
              <button type="button" onClick={onClose} className="p-1.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>
            <nav className="space-y-1">
              {tabs.map(([id, Icon, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-xs font-semibold transition-colors text-left ${
                    activeTab === id
                      ? 'bg-[#0095F6] text-white shadow-sm'
                      : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200/60 dark:hover:bg-zinc-800/80'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{label}</span>
                </button>
              ))}
            </nav>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="flex items-center gap-2 mt-4 md:mt-0 px-3 py-2 text-xs font-semibold text-red-600 dark:text-red-400 text-left hover:bg-red-50 dark:hover:bg-red-950/30 rounded-xl transition-colors disabled:cursor-wait"
          >
            <LogOut className="w-4 h-4" />
            {loggingOut ? 'Signing out…' : 'Sign out'}
          </button>
        </div>

        <div className="flex-1 p-6 overflow-y-auto">
          <div className="flex justify-end mb-4">
            <button type="button" onClick={onClose} className="p-1.5 text-zinc-400">
              <X className="w-5 h-5" />
            </button>
          </div>

          {error && (
            <div className="mb-4 p-3 border border-red-300 text-red-700 dark:text-red-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}

          {savedSuccess && (
            <div className="mb-4 p-3 border border-emerald-300 text-emerald-700 dark:text-emerald-300 text-xs flex items-center gap-2">
              <Check className="w-4 h-4" />
              Changes saved successfully.
            </div>
          )}

          {activeTab === 'account' && (
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                Display name
                <input
                  required
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                  className="mt-1 w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-white rounded-xl"
                />
              </label>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                Username
                <input
                  required
                  value={username}
                  onChange={(e) => setUsername(e.target.value.toLowerCase().replace(/[^a-z0-9_]/g, ''))}
                  className="mt-1 w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm font-mono text-zinc-900 dark:text-white rounded-xl"
                />
              </label>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                Avatar image URL
                <input
                  type="url"
                  value={photoURL}
                  onChange={(e) => setPhotoURL(e.target.value)}
                  placeholder="https://..."
                  className="mt-1 w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-white rounded-xl"
                />
              </label>
              <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300">
                Bio
                <textarea
                  rows={2}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  className="mt-1 w-full px-4 py-2 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-sm text-zinc-900 dark:text-white rounded-xl resize-none"
                />
              </label>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2.5 bg-[#0095F6] hover:bg-blue-600 text-white text-xs font-bold rounded-xl shadow-md"
              >
                {saving ? 'Saving…' : 'Save changes'}
              </button>
            </form>
          )}

          {activeTab === 'appearance' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-zinc-900 dark:text-white">Interface mode</h4>
                  <p className="text-xs text-zinc-500">Switch between light and dark surfaces.</p>
                </div>
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="px-4 py-2 bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 border border-zinc-300 dark:border-zinc-700 text-xs font-semibold text-zinc-900 dark:text-white rounded-xl transition-colors"
                >
                  {theme === 'dark' ? 'Use light mode' : 'Use dark mode'}
                </button>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-zinc-200 dark:border-zinc-800">
                <div>
                  <h4 className="text-sm font-bold text-zinc-900 dark:text-white">🥔 Potato Mode (Low-End Device)</h4>
                  <p className="text-xs text-zinc-500">Disables all animations, blur effects, and shadows for maximum speed.</p>
                </div>
                <button
                  type="button"
                  onClick={togglePotatoMode}
                  className={`px-4 py-2 border text-xs font-semibold rounded-xl transition-colors ${
                    potatoMode
                      ? 'bg-amber-500 text-black border-amber-600 font-bold'
                      : 'bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 border-zinc-300 dark:border-zinc-700 text-zinc-900 dark:text-white'
                  }`}
                >
                  {potatoMode ? 'Potato Mode: ON 🥔' : 'Potato Mode: OFF'}
                </button>
              </div>
            </div>
          )}

          {activeTab === 'privacy' && (
            <div className="space-y-4">
              <div className="p-4 border border-zinc-200 dark:border-zinc-700 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Eye className="w-5 h-5 text-zinc-500" />
                  <div>
                    <p className="text-sm font-bold text-zinc-900 dark:text-white">Online presence</p>
                    <p className="text-xs text-zinc-500">Allow contacts to see when you are active.</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={showOnlineStatus}
                  onChange={(e) => {
                    setShowOnlineStatus(e.target.checked);
                    void updateProfileData({ showOnlineStatus: e.target.checked });
                  }}
                  className="w-5 h-5 accent-[#0095F6]"
                />
              </div>

              <div className="p-4 border border-zinc-200 dark:border-zinc-700 rounded-xl flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <CheckCheck className="w-5 h-5 text-zinc-500" />
                  <div>
                    <p className="text-sm font-bold text-zinc-900 dark:text-white">Read receipts</p>
                    <p className="text-xs text-zinc-500">Show when messages have been read.</p>
                  </div>
                </div>
                <input
                  type="checkbox"
                  checked={readReceipts}
                  onChange={(e) => {
                    setReadReceipts(e.target.checked);
                    void updateProfileData({ readReceipts: e.target.checked });
                  }}
                  className="w-5 h-5 accent-[#0095F6]"
                />
              </div>

              {userProfile?.blockedUsers?.length ? (
                <div className="p-4 border border-zinc-200 dark:border-zinc-700 rounded-xl">
                  <h4 className="text-sm font-bold text-zinc-900 dark:text-white mb-2">Blocked contacts</h4>
                  {userProfile.blockedUsers.map((uid) => (
                    <div key={uid} className="flex items-center justify-between p-2 border-b border-zinc-200 dark:border-zinc-700 text-xs">
                      <span className="font-mono truncate">UID: {uid}</span>
                      <button
                        type="button"
                        onClick={() => void unblockUser(userProfile.uid, uid)}
                        className="text-xs font-semibold text-red-500 hover:underline"
                      >
                        Unblock
                      </button>
                    </div>
                  ))}
                </div>
              ) : null}
            </div>
          )}

          {activeTab === 'security' && (
            <div className="p-4 border border-zinc-200 dark:border-zinc-700 rounded-xl">
              <h4 className="text-sm font-bold text-zinc-900 dark:text-white mb-1">Password management</h4>
              <p className="text-xs text-zinc-500 mb-3">Send a reset link to {currentUser?.email}.</p>
              <button
                type="button"
                onClick={handlePasswordReset}
                className="px-4 py-2 bg-[#0095F6] hover:bg-blue-600 text-white text-xs font-bold rounded-xl shadow-md"
              >
                Send reset link
              </button>
              {resetSent && <p className="mt-2 text-xs text-emerald-600">Reset link sent.</p>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
