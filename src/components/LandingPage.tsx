import React, { useState } from 'react';
import { Menu, X, MessageSquare, Shield, Zap, Globe, Lock, Smartphone, ArrowRight, Github, Twitter, Disc as Discord, CheckCircle2, Download } from 'lucide-react';
import { Capacitor } from '@capacitor/core';

interface LandingPageProps {
  onGetStarted: () => void;
  onLogin: () => void;
  onNavigate: (path: string) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onGetStarted, onLogin, onNavigate }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  const scrollTo = (id: string) => {
    closeMenu();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen bg-[#000000] text-white font-sans selection:bg-[#0095F6] selection:text-white">
      {/* 1. NAVBAR */}
      <header className="sticky top-0 z-50 backdrop-blur-xl bg-black/80 border-b border-white/10 px-6 lg:px-12 h-20 flex items-center justify-between">
        <a className="flex items-center gap-2.5 font-bold text-lg tracking-tight group" href="/" onClick={(e) => { e.preventDefault(); onNavigate('/'); }}>
          <div className="w-9 h-9 rounded-xl bg-[#0095F6] text-white flex items-center justify-center font-black shadow-lg shadow-[#0095F6]/30 group-hover:scale-105 transition-transform">
            C
          </div>
          <span className="text-xl font-extrabold tracking-tight">ChatPro</span>
        </a>

        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
          <button onClick={() => scrollTo('features')} className="hover:text-white transition-colors cursor-pointer">Features</button>
          <button onClick={() => scrollTo('live-chat')} className="hover:text-white transition-colors cursor-pointer">Live Chat</button>
          <button onClick={() => scrollTo('about')} className="hover:text-white transition-colors cursor-pointer">About</button>
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <button
            type="button"
            onClick={onLogin}
            className="px-5 py-2.5 rounded-full text-sm font-semibold text-slate-300 hover:text-white hover:bg-white/5 transition-all cursor-pointer"
          >
            Login
          </button>
          <button
            type="button"
            onClick={onGetStarted}
            className="px-6 py-2.5 rounded-full text-sm font-bold bg-[#0095F6] hover:bg-blue-600 text-white shadow-lg shadow-[#0095F6]/25 hover:shadow-[#0095F6]/40 transition-all cursor-pointer hover:scale-105"
          >
            Get Started
          </button>
        </div>

        <button
          type="button"
          className="md:hidden p-2 text-slate-300 hover:text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {menuOpen && (
          <div className="absolute top-20 left-0 right-0 bg-black/95 border-b border-white/10 p-6 flex flex-col gap-4 md:hidden backdrop-blur-2xl">
            <button onClick={() => scrollTo('features')} className="text-left py-2 font-medium text-slate-300">Features</button>
            <button onClick={() => scrollTo('live-chat')} className="text-left py-2 font-medium text-slate-300">Live Chat</button>
            <button onClick={() => scrollTo('about')} className="text-left py-2 font-medium text-slate-300">About</button>
            <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
              <button onClick={() => { closeMenu(); onLogin(); }} className="w-full py-3 rounded-xl bg-white/10 font-semibold text-white">Login</button>
              <button onClick={() => { closeMenu(); onGetStarted(); }} className="w-full py-3 rounded-xl bg-[#0095F6] font-bold text-white">Get Started</button>
            </div>
          </div>
        )}
      </header>

      {/* 2. HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center px-6 lg:px-12 py-20 overflow-hidden bg-[#0A0A0A]">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="absolute -top-32 -left-32 w-96 h-96 bg-[#0095F6]/25 rounded-full blur-[100px]" />
          <div className="absolute top-1/2 -right-32 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px]" />
          <div className="absolute -bottom-32 left-1/4 w-96 h-96 bg-cyan-500/15 rounded-full blur-[110px]" />
        </div>

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          <div className="lg:col-span-7 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0095F6]/10 border border-[#0095F6]/30 text-[#0095F6] text-xs font-bold uppercase tracking-wider animate-pulse">
              <span className="w-2 h-2 rounded-full bg-[#0095F6]" />
              <span>Global Chat Online</span>
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black tracking-tight leading-[1.08]">
              Chat at the <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0095F6] to-cyan-400">Speed of Now.</span>
            </h1>

            <p className="text-lg sm:text-xl text-slate-400 max-w-2xl mx-auto lg:mx-0 font-normal leading-relaxed">
              Join Global Chat - real-time messaging with everyone. Experience lightning-fast conversation rooms, instant DMs, and secure cloud sync.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2 flex-wrap">
              <button
                type="button"
                onClick={onLogin}
                className="w-full sm:w-auto px-8 py-4 rounded-full text-base font-bold bg-[#0095F6] hover:bg-blue-600 text-white shadow-xl shadow-[#0095F6]/30 transition-all hover:scale-105 cursor-pointer flex items-center justify-center gap-2"
              >
                <span>Start Chatting Now</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() => scrollTo('live-chat')}
                className="w-full sm:w-auto px-8 py-4 rounded-full text-base font-semibold bg-white/10 hover:bg-white/15 text-white border border-white/15 transition-all cursor-pointer"
              >
                View Live Demo
              </button>

              {!Capacitor.isNativePlatform() && (
                <a
                  href="/app-debug.apk"
                  download="ChatPro.apk"
                  className="w-full sm:w-auto px-8 py-4 rounded-full text-base font-bold bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-xl shadow-emerald-600/30 transition-all hover:scale-105 cursor-pointer flex items-center justify-center gap-2"
                >
                  <Download className="w-5 h-5" />
                  <span>Download Android APK</span>
                </a>
              )}
            </div>

            <div className="flex items-center justify-center lg:justify-start gap-6 pt-4 text-xs font-medium text-slate-400">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0095F6]" />
                <span>No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0095F6]" />
                <span>Instant Firebase sync</span>
              </div>
            </div>
          </div>

          {/* Right side live chat mockup card */}
          <div className="lg:col-span-5">
            <div className="relative rounded-3xl bg-neutral-900/90 border border-white/15 shadow-2xl p-6 backdrop-blur-xl">
              <div className="absolute -top-4 -right-4 px-4 py-2 rounded-2xl bg-[#0095F6] text-white text-xs font-bold shadow-lg shadow-[#0095F6]/30 flex items-center gap-2 animate-bounce">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <span>2.4k online</span>
              </div>

              <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-[#0095F6] flex items-center justify-center font-bold">
                    <Globe className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-sm text-white">Global Chat</h3>
                    <p className="text-[10px] text-slate-400">Public community room • Active now</p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-mono">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Live</span>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-start gap-3">
                  <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=100&q=80" alt="Sarah" className="w-8 h-8 rounded-full object-cover" />
                  <div className="p-3 rounded-2xl bg-white/10 text-xs text-slate-200 rounded-bl-xs">
                    Hey everyone! Welcome to ChatPro Global Chat! 👋
                  </div>
                </div>

                <div className="flex items-start justify-end gap-3">
                  <div className="p-3 rounded-2xl bg-[#0095F6] text-xs text-white rounded-br-xs shadow-md">
                    Testing the new real-time WebSockets & Firebase sync. Incredible speed! ⚡
                  </div>
                  <div className="w-8 h-8 rounded-full bg-indigo-600 flex items-center justify-center text-xs font-bold">You</div>
                </div>

                <div className="flex items-start gap-3">
                  <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=100&q=80" alt="Alex" className="w-8 h-8 rounded-full object-cover" />
                  <div className="p-3 rounded-2xl bg-white/10 text-xs text-slate-200 rounded-bl-xs flex items-center gap-2">
                    <span>Typing...</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-bounce [animation-delay:0.2s]" />
                  </div>
                </div>
              </div>

              <div className="p-3 rounded-full bg-black/60 border border-white/10 flex items-center justify-between">
                <span className="text-xs text-slate-500 pl-2">Type a message...</span>
                <button type="button" className="px-4 py-1.5 rounded-full bg-[#0095F6] text-white text-xs font-bold">Send</button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SOCIAL PROOF STRIP */}
      <div className="border-y border-white/10 bg-black py-6 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap items-center justify-around gap-8 text-sm font-semibold tracking-wide text-slate-400 uppercase">
          <div className="flex items-center gap-2 text-[#0095F6]">
            <Zap className="w-4 h-4" />
            <span>⚡ Real-time Messages</span>
          </div>
          <div className="flex items-center gap-2 text-emerald-400">
            <Lock className="w-4 h-4" />
            <span>🔒 Secure Authentication</span>
          </div>
          <div className="flex items-center gap-2 text-cyan-400">
            <Globe className="w-4 h-4" />
            <span>🌍 Global Chat Rooms</span>
          </div>
          <div className="flex items-center gap-2 text-indigo-400">
            <Smartphone className="w-4 h-4" />
            <span>📱 Lightning Fast UI</span>
          </div>
        </div>
      </div>

      {/* 4. FEATURES GRID */}
      <section className="py-24 px-6 lg:px-12 bg-[#0A0A0A]" id="features">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
            <h2 className="text-xs font-bold text-[#0095F6] uppercase tracking-widest">Core Capabilities</h2>
            <h3 className="text-3xl sm:text-5xl font-black tracking-tight">Clarity without the ceremony.</h3>
            <p className="text-slate-400 text-base">Designed for creators and teams who need context, instant sync, and zero friction.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Globe, title: 'Global Live Room', desc: 'Participate in the public community space where messages sync instantly across all active users.' },
              { icon: MessageSquare, title: 'Instant DMs', desc: 'Initiate 1-on-1 conversations with verified members with rich presence and read receipts.' },
              { icon: Zap, title: 'Lightning Fast', desc: 'Built on Firebase Firestore real-time snapshots with optimized sub-100ms message delivery.' },
              { icon: Shield, title: 'Safe & Clean', desc: 'Robust moderation tools, reporting, blocking, and secure role-based access control.' }
            ].map((feat, idx) => (
              <div key={idx} className="p-8 rounded-3xl bg-neutral-900/60 border border-white/10 hover:border-[#0095F6]/50 transition-all group hover:-translate-y-1">
                <div className="w-12 h-12 rounded-2xl bg-[#0095F6]/10 text-[#0095F6] flex items-center justify-center mb-6 group-hover:bg-[#0095F6] group-hover:text-white transition-colors">
                  <feat.icon className="w-6 h-6" />
                </div>
                <h4 className="font-bold text-lg text-white mb-2">{feat.title}</h4>
                <p className="text-sm text-slate-400 leading-relaxed">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. LIVE PREVIEW SECTION */}
      <section className="py-24 px-6 lg:px-12 bg-black border-t border-white/10" id="live-chat">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-xs font-bold text-[#0095F6] uppercase tracking-widest">See it in action</h2>
            <h3 className="text-3xl sm:text-5xl font-black tracking-tight">Built for real conversations.</h3>
            <p className="text-slate-400 text-base leading-relaxed">
              Whether you are coordinating with teammates or chatting in Global Chat, ChatPro keeps everything responsive, clean, and beautifully styled in Instagram Web DM dark mode.
            </p>

            <div className="grid grid-cols-3 gap-6 pt-4">
              <div className="p-4 rounded-2xl bg-neutral-900 border border-white/10 text-center">
                <div className="text-2xl font-black text-[#0095F6] mb-1">10k+</div>
                <div className="text-xs text-slate-400">Messages/day</div>
              </div>
              <div className="p-4 rounded-2xl bg-neutral-900 border border-white/10 text-center">
                <div className="text-2xl font-black text-emerald-400 mb-1">&lt;100ms</div>
                <div className="text-xs text-slate-400">Latency</div>
              </div>
              <div className="p-4 rounded-2xl bg-neutral-900 border border-white/10 text-center">
                <div className="text-2xl font-black text-cyan-400 mb-1">100%</div>
                <div className="text-xs text-slate-400">Real-time</div>
              </div>
            </div>
          </div>

          <div className="relative rounded-3xl overflow-hidden border border-white/15 bg-neutral-900 shadow-2xl p-6">
            <div className="flex items-center justify-between pb-4 border-b border-white/10 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-500 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-500 inline-block" />
              </div>
              <span className="text-xs font-mono text-slate-400">ChatPro Workspace v2.4</span>
            </div>
            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80"
              alt="Workspace preview"
              className="w-full h-72 object-cover rounded-2xl opacity-80"
            />
          </div>
        </div>
      </section>

      {/* 6. CTA BANNER */}
      <section className="py-20 px-6 lg:px-12 bg-[#0A0A0A] border-t border-white/10" id="about">
        <div className="max-w-5xl mx-auto rounded-3xl bg-gradient-to-r from-blue-950 via-[#0095F6]/20 to-neutral-900 border border-[#0095F6]/40 p-10 sm:p-16 text-center relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-grid-pattern opacity-10 pointer-events-none" />
          <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight">Ready to join the conversation?</h2>
            <p className="text-slate-300 text-base">
              Start with a free private account and connect instantly with the ChatPro community.
            </p>
            <button
              type="button"
              onClick={onLogin}
              className="px-8 py-4 rounded-full text-base font-bold bg-[#0095F6] hover:bg-blue-600 text-white shadow-xl shadow-[#0095F6]/40 transition-all hover:scale-105 cursor-pointer inline-flex items-center gap-2"
            >
              <span>Join Global Chat</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </section>

      {/* 7. FOOTER */}
      <footer className="border-t border-white/10 bg-black py-12 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2.5 font-bold text-lg tracking-tight">
            <div className="w-8 h-8 rounded-xl bg-[#0095F6] text-white flex items-center justify-center font-black">
              C
            </div>
            <span className="text-white font-extrabold">ChatPro</span>
          </div>

          <div className="flex items-center gap-6 text-slate-400 text-sm">
            <button onClick={() => onNavigate('/privacy')} className="hover:text-white transition-colors">Privacy</button>
            <button onClick={() => onNavigate('/terms')} className="hover:text-white transition-colors">Terms</button>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors"><Github size={18} /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors"><Twitter size={18} /></a>
            <a href="https://discord.com" target="_blank" rel="noreferrer" className="hover:text-white transition-colors"><Discord size={18} /></a>
          </div>

          <p className="text-xs text-slate-500">© {new Date().getFullYear()} ChatPro. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
