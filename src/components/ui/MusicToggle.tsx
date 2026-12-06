"use client";

import { Pause, Play } from "lucide-react";
import { useBackgroundMusic } from "@/components/providers/BackgroundMusicProvider";

export default function MusicToggle() {
  const {
    isPlaying,
    error,
    autoplayBlocked,
    togglePlayback,
  } = useBackgroundMusic();

  return (
    <div className="music-player-dock" data-music-player>
      {autoplayBlocked && !isPlaying && (
        <button
          type="button"
          onClick={togglePlayback}
          className="music-player-prompt"
          aria-label="Tap to play music"
        >
          Tap to play music
        </button>
      )}
      <button
        type="button"
        onClick={togglePlayback}
        aria-label={
          isPlaying ? "Pause background music" : "Play background music"
        }
        aria-pressed={isPlaying}
        aria-describedby={error ? "background-music-status" : undefined}
        title={error ?? (isPlaying ? "Pause music" : "Play music")}
        className={`music-player${isPlaying ? " music-player--playing" : ""}`}
      >
        {isPlaying ? (
          <Pause
            size={17}
            strokeWidth={2}
            aria-hidden="true"
            className="music-player__icon"
          />
        ) : (
          <Play
            size={17}
            strokeWidth={2}
            aria-hidden="true"
            className="music-player__icon music-player__icon--play"
          />
        )}
      </button>
      {error && (
        <span id="background-music-status" role="status" className="sr-only">
          {error}
        </span>
      )}
    </div>
  );
}
