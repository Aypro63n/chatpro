import React, { useEffect, useRef, useState } from 'react';

interface HackModeProps {
  open: boolean;
  onClose: () => void;
}

const SEQUENCE = [
  '> bypassing firewall... OK',
  '> injecting to Global Chat... OK',
  '> access granted_',
];

const SKULL = String.raw`    .-.
   (o.o)
    |=|
   __|__
  //.=|=.\\`;

const makeSimulatedLog = (index: number, sequence: number) => {
  const packetId = sequence.toString(16).padStart(4, '0').toUpperCase();
  const latency = Math.floor(12 + Math.random() * 89);
  const testAddress = `198.51.100.${Math.floor(Math.random() * 254) + 1}`;

  switch (index % 3) {
    case 0:
      return `[SIM] trace ${testAddress} -> localhost  [LOCAL DEMO]`;
    case 1:
      return `[SIM] packet ${packetId} staged             [NO NETWORK]`;
    default:
      return `[SIM] latency ${latency}ms                 [SYNTHETIC]`;
  }
};

export const HackMode: React.FC<HackModeProps> = ({ open, onClose }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const typingTimeoutRef = useRef<number | null>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [isComplete, setIsComplete] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);

  useEffect(() => {
    if (!open) return;

    setDisplayedLines([]);
    setIsComplete(false);

    let lineIndex = 0;
    let characterIndex = 0;
    let audioContext: AudioContext | null = null;

    if (typeof window.AudioContext !== 'undefined') {
      audioContext = new window.AudioContext();
      audioContextRef.current = audioContext;
      void audioContext.resume().catch((error: unknown) => {
        console.warn('Terminal typing audio is unavailable:', error);
      });
    }

    const playTypingTick = () => {
      if (!audioContext || audioContext.state !== 'running') return;

      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.type = 'square';
      oscillator.frequency.value = 720;
      gain.gain.setValueAtTime(0.012, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + 0.018);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start();
      oscillator.stop(audioContext.currentTime + 0.02);
    };

    const typeNextCharacter = () => {
      const currentLineIndex = lineIndex;
      characterIndex += 1;
      const currentCharacterIndex = characterIndex;
      const line = SEQUENCE[currentLineIndex];
      setDisplayedLines((current) => {
        const next = [...current];
        next[currentLineIndex] = line.slice(0, currentCharacterIndex);
        return next;
      });

      if (characterIndex % 2 === 0) playTypingTick();

      if (characterIndex >= line.length) {
        navigator.vibrate?.(45);
        lineIndex += 1;
        characterIndex = 0;

        if (lineIndex >= SEQUENCE.length) {
          setIsComplete(true);
          typingTimeoutRef.current = null;
          return;
        }

        typingTimeoutRef.current = window.setTimeout(typeNextCharacter, 360);
        return;
      }

      typingTimeoutRef.current = window.setTimeout(typeNextCharacter, 22);
    };

    typingTimeoutRef.current = window.setTimeout(typeNextCharacter, 300);

    return () => {
      if (typingTimeoutRef.current !== null) {
        window.clearTimeout(typingTimeoutRef.current);
        typingTimeoutRef.current = null;
      }
      if (audioContext && audioContext.state !== 'closed') {
        void audioContext.close();
      }
      if (audioContextRef.current === audioContext) audioContextRef.current = null;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let frameId = 0;
    let lastFrameAt = 0;
    let drops: number[] = [];
    const fontSize = 14;
    const glyphs = '01アイウエオカキクケコサシスセソ';
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.25);

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * pixelRatio);
      canvas.height = Math.floor(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
      drops = Array.from({ length: Math.ceil(width / fontSize) }, () => Math.random() * -30);
    };

    const drawRain = (timestamp: number) => {
      frameId = window.requestAnimationFrame(drawRain);
      if (timestamp - lastFrameAt < 50) return;
      lastFrameAt = timestamp;

      context.fillStyle = 'rgba(0, 0, 0, 0.13)';
      context.fillRect(0, 0, width, height);
      context.fillStyle = 'rgba(0, 255, 65, 0.72)';
      context.font = `${fontSize}px monospace`;

      drops.forEach((drop, column) => {
        const glyph = glyphs[Math.floor(Math.random() * glyphs.length)];
        context.fillText(glyph, column * fontSize, drop * fontSize);
        if (drop * fontSize > height && Math.random() > 0.975) {
          drops[column] = 0;
        } else {
          drops[column] += 0.42;
        }
      });
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    frameId = window.requestAnimationFrame(drawRain);

    return () => {
      window.cancelAnimationFrame(frameId);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;

    let sequence = 0;
    const intervalId = window.setInterval(() => {
      const line = makeSimulatedLog(sequence % 3, sequence);
      sequence += 1;
      setLogs((current) => [...current.slice(-4), line]);
    }, 650);

    return () => window.clearInterval(intervalId);
  }, [open]);

  const skipTyping = () => {
    if (isComplete) return;
    if (typingTimeoutRef.current !== null) {
      window.clearTimeout(typingTimeoutRef.current);
      typingTimeoutRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
      void audioContextRef.current.close();
      audioContextRef.current = null;
    }
    setDisplayedLines(SEQUENCE);
    setIsComplete(true);
  };

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Simulated terminal easter egg"
      className="hack-terminal fixed inset-0 z-[100] h-[100dvh] overflow-hidden bg-black text-[#00FF41]"
    >
      <canvas ref={canvasRef} aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full opacity-30" />
      <div aria-hidden="true" className="hack-scanlines pointer-events-none absolute inset-0 z-[1]" />

      <div className="relative z-10 flex h-full flex-col px-4 pb-5 sm:px-8 sm:pb-8">
        <header className="flex items-center justify-between border-b border-[#00FF41]/30 py-4 font-mono text-sm shadow-[0_6px_24px_rgba(0,255,65,0.12)]">
          <div className="flex items-center gap-1">
            <span>root@chatpro:~#</span>
            <span className="hack-cursor inline-block h-4 w-2 bg-[#00FF41]" />
          </div>
          <span className="text-[10px] tracking-[0.2em] text-[#00FF41]/60">LOCAL SIMULATION</span>
        </header>

        <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col justify-center overflow-y-auto py-6 font-mono">
          <section className="space-y-2 text-xs leading-relaxed sm:text-sm" aria-live="polite">
            {displayedLines.map((line, index) => (
              <p key={`terminal-line-${index}`} className="hack-glow min-h-5 break-words">
                {line}
                {!isComplete && index === displayedLines.length - 1 && <span className="hack-cursor ml-1 inline-block h-3.5 w-1.5 bg-[#00FF41]" />}
              </p>
            ))}
          </section>

          {!isComplete ? (
            <button
              type="button"
              onClick={skipTyping}
              className="mt-8 min-h-12 self-start border border-[#00FF41]/60 px-5 py-3 text-xs tracking-[0.18em] text-[#00FF41] transition-colors hover:bg-[#00FF41]/10 active:bg-[#00FF41]/20"
            >
              TAP TO SKIP
            </button>
          ) : (
            <section className="mt-7 space-y-5">
              <h1 className="hack-glitch hack-glow text-center text-3xl font-black tracking-[0.08em] sm:text-5xl">
                ACCESS GRANTED
              </h1>

              <pre className="hack-glow mx-auto overflow-hidden text-center text-[11px] leading-tight sm:text-sm" aria-label="ASCII skull">
                {SKULL}
              </pre>

              <div className="border-y border-[#00FF41]/25 py-3" aria-label="Simulated activity logs">
                <p className="mb-2 text-[10px] tracking-[0.16em] text-[#00FF41]/60">SIMULATED ACTIVITY // NO NETWORK ACCESS</p>
                <div className="space-y-1 text-[10px] leading-relaxed sm:text-xs">
                  {logs.map((line, index) => (
                    <p key={`simulated-log-${index}`} className="break-all text-[#00FF41]/80">{line}</p>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="min-h-12 w-full border border-[#00FF41] px-6 py-3 text-sm font-bold tracking-[0.24em] text-[#00FF41] shadow-[0_0_18px_rgba(0,255,65,0.18)] transition-colors hover:bg-[#00FF41] hover:text-black active:bg-[#00FF41]/80 sm:w-auto"
              >
                [ EXIT ]
              </button>
            </section>
          )}
        </main>
      </div>
    </div>
  );
};
