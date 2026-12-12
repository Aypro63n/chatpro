import React, { useEffect, useState } from "react";
import { useAuth } from "./context/AuthContext";
import ChatLayout from "./components/Chat/ChatLayout";
import { AuthModal } from "./components/AuthModal";
import { LandingPage } from "./components/LandingPage";
import { LegalPage } from "./components/LegalPage";
import { NotFound } from "./components/NotFound";
import LiquidGlassDemo from "./components/liquid-glass-demo";
import { HackMode } from "./components/HackMode";
import { PWAUpdateToast } from "./components/PWAUpdateToast";

export default function App() {
  const { currentUser, loading } = useAuth();
  const [authOpen, setAuthOpen] = useState(false);
  const [hackModeOpen, setHackModeOpen] = useState(false);
  const [route, setRoute] = useState(() => window.location.pathname);

  useEffect(() => {
    const sync = () => setRoute(window.location.pathname);
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const navigate = (path: string) => {
    window.history.pushState({}, "", path);
    setRoute(path);
    window.scrollTo({ top: 0 });
  };

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black">
        <span className="h-6 w-6 animate-spin rounded-full border-2 border-white/15 border-t-white" />
      </div>
    );
  }

  if (route === "/privacy") return <LegalPage kind="privacy" onHome={() => navigate("/")} />;
  if (route === "/terms") return <LegalPage kind="terms" onHome={() => navigate("/")} />;
  if (route === "/glass-demo") {
    return (
      <div className="relative min-h-screen bg-neutral-900 text-white">
        <div className="absolute top-4 left-4 z-50">
          <button
            onClick={() => navigate("/")}
            className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 backdrop-blur-md text-xs font-semibold transition-colors cursor-pointer"
          >
            ← Back to Home
          </button>
        </div>
        <LiquidGlassDemo />
      </div>
    );
  }
  if (route !== "/" && route !== "/chat" && route !== "/glass-demo") return <NotFound />;

  if (currentUser) {
    return (
      <>
        <ChatLayout onOpenHackMode={() => setHackModeOpen(true)} />
        <HackMode open={hackModeOpen} onClose={() => setHackModeOpen(false)} />
        <PWAUpdateToast />
      </>
    );
  }

  return (
    <>
      <LandingPage onGetStarted={() => setAuthOpen(true)} onLogin={() => setAuthOpen(true)} onNavigate={navigate} />
      <AuthModal
        isOpen={authOpen}
        onClose={() => setAuthOpen(false)}
        initialMode="login"
        onOpenHackMode={() => setHackModeOpen(true)}
        onSuccess={() => {
          setAuthOpen(false);
          navigate('/chat');
        }}
      />
      <HackMode open={hackModeOpen} onClose={() => setHackModeOpen(false)} />
      <PWAUpdateToast />
    </>
  );
}
