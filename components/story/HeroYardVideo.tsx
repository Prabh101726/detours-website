"use client";

import { useEffect, useRef } from "react";

/**
 * Muted looping plant-yard clip for the homepage hero.
 * Poster lives in the server markup; this only mounts the video after paint
 * and stays off when the user prefers reduced motion.
 *
 * iOS Safari will not autoplay unless the muted/playsInline DOM *properties*
 * are set (the React attributes alone are not enough) and play() is retried
 * after the first user gesture / visibility change.
 */
export default function HeroYardVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    el.defaultMuted = true;
    el.muted = true;
    el.playsInline = true;
    el.setAttribute("playsinline", "");
    el.setAttribute("webkit-playsinline", "");
    el.src = "/media/yard-sideload.mp4";

    const tryPlay = () => {
      if (el.paused) {
        void el.play().catch(() => {
          /* Autoplay can still fail; poster remains until a gesture. */
        });
      }
    };

    el.addEventListener("loadeddata", tryPlay);
    el.addEventListener("canplay", tryPlay);
    document.addEventListener("visibilitychange", tryPlay);
    window.addEventListener("pageshow", tryPlay);
    // One-shot unlock for iOS if autoplay was blocked until a touch.
    const unlock = () => {
      tryPlay();
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("pointerdown", unlock);
    };
    window.addEventListener("touchstart", unlock, { once: true, passive: true });
    window.addEventListener("pointerdown", unlock, { once: true });

    el.load();
    tryPlay();

    return () => {
      el.removeEventListener("loadeddata", tryPlay);
      el.removeEventListener("canplay", tryPlay);
      document.removeEventListener("visibilitychange", tryPlay);
      window.removeEventListener("pageshow", tryPlay);
      window.removeEventListener("touchstart", unlock);
      window.removeEventListener("pointerdown", unlock);
    };
  }, []);

  return (
    <video
      ref={ref}
      className="hero-yard-video"
      muted
      loop
      playsInline
      preload="auto"
      aria-hidden="true"
    />
  );
}
