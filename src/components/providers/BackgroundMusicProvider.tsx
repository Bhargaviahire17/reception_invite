"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

interface BackgroundMusicContextValue {
  isPlaying: boolean;
  error: string | null;
  autoplayBlocked: boolean;
  togglePlayback: () => void;
}

const BackgroundMusicContext =
  createContext<BackgroundMusicContextValue | null>(null);

const MUSIC_SRC = "/music/song.mpeg";
const PLAYBACK_ERROR =
  "Background music could not be played. Press Play to try again.";

interface BackgroundMusicProviderProps {
  children: ReactNode;
}

export function BackgroundMusicProvider({
  children,
}: BackgroundMusicProviderProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const firstInteractionHandled = useRef(false);
  const playAttemptRef = useRef(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [autoplayBlocked, setAutoplayBlocked] = useState(false);

  const startPlayback = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    const playAttempt = ++playAttemptRef.current;
    try {
      setError(null);
      await audio.play();
    } catch {
      if (playAttempt !== playAttemptRef.current || !audio.paused) return;
      setIsPlaying(false);
      setError(PLAYBACK_ERROR);
      setAutoplayBlocked(true);
    }
  }, []);

  const togglePlayback = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      void startPlayback();
    } else {
      playAttemptRef.current += 1;
      audio.pause();
    }
  }, [startPlayback]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handlePlay = () => {
      setIsPlaying(true);
      setError(null);
      setAutoplayBlocked(false);
    };
    const handlePause = () => setIsPlaying(false);
    const handleError = () => {
      setIsPlaying(false);
      setError(PLAYBACK_ERROR);
    };

    audio.addEventListener("play", handlePlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("error", handleError);

    const handleFirstInteraction = (event: Event) => {
      if (firstInteractionHandled.current) return;

      const target = event.target;
      if (
        target instanceof Element &&
        target.closest("[data-music-player]")
      ) {
        firstInteractionHandled.current = true;
        return;
      }

      firstInteractionHandled.current = true;
      void startPlayback();
    };

    document.addEventListener("pointerdown", handleFirstInteraction, true);
    document.addEventListener("keydown", handleFirstInteraction, true);
    void startPlayback();

    return () => {
      audio.removeEventListener("play", handlePlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("error", handleError);
      document.removeEventListener("pointerdown", handleFirstInteraction, true);
      document.removeEventListener("keydown", handleFirstInteraction, true);
      playAttemptRef.current += 1;
      audio.pause();
    };
  }, [startPlayback]);

  return (
    <BackgroundMusicContext.Provider
      value={{
        isPlaying,
        error,
        autoplayBlocked,
        togglePlayback,
      }}
    >
      <audio
        ref={audioRef}
        src={MUSIC_SRC}
        loop
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        className="sr-only"
      />
      {children}
    </BackgroundMusicContext.Provider>
  );
}

export function useBackgroundMusic() {
  const context = useContext(BackgroundMusicContext);
  if (!context) {
    throw new Error(
      "useBackgroundMusic must be used within a BackgroundMusicProvider",
    );
  }
  return context;
}
