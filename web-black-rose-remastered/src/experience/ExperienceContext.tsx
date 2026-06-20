import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";

/**
 * Global experience settings — Music, Motion, Narration, Theme.
 * Persisted to localStorage and wired so toggles actually change behaviour:
 *  - music: drives the ambient audio loop
 *  - motion: adds a `motion-off` class that calms animations app-wide
 *  - narration: gates narration controls on poem pages
 *  - theme: switches the cosmic (dark) / ivory palette
 */

export type ThemeMode = "cosmic" | "ivory";

type ExperienceState = {
  music: boolean;
  motion: boolean;
  narration: boolean;
  theme: ThemeMode;
};

const STORAGE_KEY = "black-rose-experience";

const DEFAULTS: ExperienceState = {
  music: false,
  motion: true,
  narration: true,
  theme: "cosmic",
};

type ExperienceContextValue = ExperienceState & {
  toggleMusic: () => void;
  setMusic: (value: boolean) => void;
  toggleMotion: () => void;
  toggleNarration: () => void;
  setTheme: (mode: ThemeMode) => void;
};

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

function loadState(): ExperienceState {
  if (typeof window === "undefined") return DEFAULTS;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULTS;
    const parsed = JSON.parse(raw) as Partial<ExperienceState>;
    return { ...DEFAULTS, ...parsed };
  } catch {
    return DEFAULTS;
  }
}

/** Soft ambient drone synthesized via Web Audio — no external asset needed. */
function useAmbientAudio(enabled: boolean): void {
  const ctxRef = useRef<AudioContext | null>(null);
  const nodesRef = useRef<{ gain: GainNode; oscillators: OscillatorNode[] } | null>(null);

  useEffect(() => {
    if (!enabled) {
      const nodes = nodesRef.current;
      const ctx = ctxRef.current;
      if (nodes && ctx) {
        nodes.gain.gain.cancelScheduledValues(ctx.currentTime);
        nodes.gain.gain.setValueAtTime(nodes.gain.gain.value, ctx.currentTime);
        nodes.gain.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + 1.2);
        const stopAt = ctx.currentTime + 1.4;
        nodes.oscillators.forEach((osc) => osc.stop(stopAt));
        nodesRef.current = null;
      }
      return;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = ctxRef.current ?? new AudioCtx();
    ctxRef.current = ctx;
    void ctx.resume();

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.06, ctx.currentTime + 2.5);
    gain.connect(ctx.destination);

    // Two detuned low oscillators + a fifth for a warm, slow cosmic pad.
    const freqs = [110, 110.4, 164.81];
    const oscillators = freqs.map((freq, i) => {
      const osc = ctx.createOscillator();
      osc.type = i === 2 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      const voiceGain = ctx.createGain();
      voiceGain.gain.setValueAtTime(i === 2 ? 0.4 : 1, ctx.currentTime);
      osc.connect(voiceGain);
      voiceGain.connect(gain);
      osc.start();
      return osc;
    });

    nodesRef.current = { gain, oscillators };

    return () => {
      const nodes = nodesRef.current;
      if (nodes) {
        try {
          nodes.oscillators.forEach((osc) => osc.stop());
        } catch {
          /* already stopped */
        }
        nodesRef.current = null;
      }
    };
  }, [enabled]);
}

export function ExperienceProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<ExperienceState>(loadState);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      /* ignore persistence errors */
    }
  }, [state]);

  // Apply theme + motion classes to <html> so they affect the whole app.
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle("theme-ivory", state.theme === "ivory");
    root.classList.toggle("motion-off", !state.motion);
  }, [state.theme, state.motion]);

  useAmbientAudio(state.music);

  const toggleMusic = useCallback(() => setState((s) => ({ ...s, music: !s.music })), []);
  const setMusic = useCallback((value: boolean) => setState((s) => ({ ...s, music: value })), []);
  const toggleMotion = useCallback(() => setState((s) => ({ ...s, motion: !s.motion })), []);
  const toggleNarration = useCallback(
    () => setState((s) => ({ ...s, narration: !s.narration })),
    [],
  );
  const setTheme = useCallback((mode: ThemeMode) => setState((s) => ({ ...s, theme: mode })), []);

  const value = useMemo<ExperienceContextValue>(
    () => ({ ...state, toggleMusic, setMusic, toggleMotion, toggleNarration, setTheme }),
    [state, toggleMusic, setMusic, toggleMotion, toggleNarration, setTheme],
  );

  return <ExperienceContext.Provider value={value}>{children}</ExperienceContext.Provider>;
}

export function useExperience(): ExperienceContextValue {
  const ctx = useContext(ExperienceContext);
  if (!ctx) throw new Error("useExperience must be used within ExperienceProvider");
  return ctx;
}
