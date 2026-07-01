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

/** Ambient background track — loops the supplied MP3 with a soft fade in/out. */
const AMBIENT_SRC = "/assets/audio/ambient.mp3";
const AMBIENT_VOLUME = 0.45;

function useAmbientAudio(enabled: boolean): void {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRef = useRef<number | null>(null);

  // Create the audio element once.
  useEffect(() => {
    if (typeof window === "undefined") return;
    const audio = new Audio(AMBIENT_SRC);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0;
    audioRef.current = audio;
    return () => {
      if (fadeRef.current !== null) window.clearInterval(fadeRef.current);
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (fadeRef.current !== null) {
      window.clearInterval(fadeRef.current);
      fadeRef.current = null;
    }

    const fadeTo = (target: number, onDone?: () => void) => {
      const step = 0.03;
      fadeRef.current = window.setInterval(() => {
        const next =
          target > audio.volume
            ? Math.min(target, audio.volume + step)
            : Math.max(target, audio.volume - step);
        audio.volume = next;
        if (Math.abs(next - target) < 0.001) {
          audio.volume = target;
          if (fadeRef.current !== null) {
            window.clearInterval(fadeRef.current);
            fadeRef.current = null;
          }
          onDone?.();
        }
      }, 60);
    };

    if (enabled) {
      // play() must resolve from a user gesture; the toggle click provides it.
      void audio.play().then(
        () => fadeTo(AMBIENT_VOLUME),
        () => {
          /* autoplay blocked — will start on next toggle/gesture */
        },
      );
    } else {
      fadeTo(0, () => audio.pause());
    }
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
