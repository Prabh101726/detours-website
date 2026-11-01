"use client";

import { useEffect, useRef } from "react";

/**
 * Muted looping plant-yard clip for the homepage hero.
 * Poster lives in the server markup; this only mounts the video after paint
 * and stays off when the user prefers reduced motion.
 */
export default function HeroYardVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    el.src = "/media/yard-sideload.mp4";
    const play = () => {
      void el.play().catch(() => {
        /* Autoplay can fail on some browsers; poster remains. */
      });
    };
    el.addEventListener("canplay", play, { once: true });
    el.load();
    return () => el.removeEventListener("canplay", play);
  }, []);

  return (
    <video
      ref={ref}
      className="hero-yard-video"
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
    />
  );
}
