import React, { useEffect, useState } from 'react';
import { Sparkles, RefreshCw } from 'lucide-react';
import { registerSW } from 'virtual:pwa-register';

export const PWAUpdateToast: React.FC = () => {
  const [needRefresh, setNeedRefresh] = useState(false);
  const [updateSW, setUpdateSW] = useState<(() => Promise<void>) | null>(null);

  useEffect(() => {
    const update = registerSW({
      onNeedRefresh() {
        setNeedRefresh(true);
        setUpdateSW(() => async () => {
          await update(true);
        });
      },
      onOfflineReady() {
        console.log('App ready to work offline');
      },
    });
  }, []);

  if (!needRefresh) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[200] bg-slate-900 border border-indigo-500/50 shadow-2xl rounded-2xl p-4 text-white flex items-center gap-4 animate-in slide-in-from-bottom-5">
      <div className="w-10 h-10 rounded-xl bg-indigo-600/20 text-indigo-400 flex items-center justify-center shrink-0">
        <Sparkles className="w-5 h-5 animate-pulse" />
      </div>
      <div>
        <h4 className="font-bold text-sm">Update Available!</h4>
        <p className="text-xs text-slate-400">A new version of ChatPro is ready.</p>
      </div>
      <button
        onClick={() => updateSW && updateSW()}
        className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-600/30 flex items-center gap-1.5 transition-all cursor-pointer"
      >
        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
        <span>Update Now</span>
      </button>
    </div>
  );
};
