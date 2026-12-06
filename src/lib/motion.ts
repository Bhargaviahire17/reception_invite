import type { MotionProps, TargetAndTransition, Transition } from "framer-motion";

export const ELEGANT_EASE = [0.25, 0.1, 0.25, 1] as const;
export const REVEAL_VIEWPORT = { once: true, amount: 0.15 } as const;

interface MotionTiming {
  delay?: number;
  duration?: number;
}

interface ScrollRevealOptions extends MotionTiming {
  distance?: number;
  scale?: number;
}

function getTransition({ delay = 0, duration = 0.75 }: MotionTiming = {}): Transition {
  return {
    duration,
    delay,
    ease: ELEGANT_EASE,
  };
}

export function scrollReveal(
  reducedMotion: boolean,
  { delay = 0, duration = 0.75, distance = 16, scale }: ScrollRevealOptions = {},
): MotionProps {
  const visible: TargetAndTransition = { opacity: 1, y: 0 };
  const hidden: TargetAndTransition = { opacity: 0, y: distance };

  if (scale !== undefined) {
    visible.scale = 1;
    hidden.scale = scale;
  }

  return {
    ...(reducedMotion
      ? {
          initial: false,
          animate: visible,
          transition: { duration: 0 },
        }
      : {
          initial: hidden,
          whileInView: visible,
          viewport: REVEAL_VIEWPORT,
          transition: getTransition({ delay, duration }),
        }),
  };
}

export function scrollFade(
  reducedMotion: boolean,
  timing: MotionTiming = {},
): MotionProps {
  return {
    ...(reducedMotion
      ? {
          initial: false,
          animate: { opacity: 1 },
          transition: { duration: 0 },
        }
      : {
          initial: { opacity: 0 },
          whileInView: { opacity: 1 },
          viewport: REVEAL_VIEWPORT,
          transition: getTransition(timing),
        }),
  };
}

export function entrance(
  reducedMotion: boolean,
  initial: TargetAndTransition,
  animate: TargetAndTransition,
  timing: MotionTiming = {},
): MotionProps {
  return {
    ...(reducedMotion
      ? {
          initial: false,
          animate,
          transition: { duration: 0 },
        }
      : {
          initial,
          animate,
          transition: getTransition(timing),
        }),
  };
}
