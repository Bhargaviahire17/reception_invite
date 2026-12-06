"use client";

import { useState, useEffect } from "react";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const EMPTY_TIME_LEFT: TimeLeft = {
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
};

function calculateTimeLeft(targetDate: string): TimeLeft {
  const targetTime = new Date(targetDate).getTime();
  if (!Number.isFinite(targetTime)) return EMPTY_TIME_LEFT;

  const diff = targetTime - Date.now();
  if (diff <= 0) return EMPTY_TIME_LEFT;

  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export function useCountdown(targetDate: string): TimeLeft {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(EMPTY_TIME_LEFT);

  useEffect(() => {
    const updateCountdown = () =>
      setTimeLeft(calculateTimeLeft(targetDate));

    updateCountdown();
    const id = window.setInterval(updateCountdown, 1000);
    return () => clearInterval(id);
  }, [targetDate]);

  return timeLeft;
}
