"use client";

import { useEffect, useRef } from "react";

/**
 * Muted looping plant-yard clip for the homepage hero (desktop).
 * Phones and reduced-motion get the poster still only — Instagram/iOS
 * autoplay + wash tradeoffs were not reliable enough to keep fighting.
 */
export default function HeroYardVideo() {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const skipVideo =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      window.matchMedia("(max-width: 767px)").matches ||
      window.matchMedia("(pointer: coarse)").matches;

    if (skipVideo) {
      el.removeAttribute("src");
      el.load();
      return;
    }

    el.defaultMuted = true;
    el.muted = true;
    el.playsInline = true;
    el.setAttribute("playsinline", "");
    el.setAttribute("webkit-playsinline", "");

    const tryPlay = () => {
      if (!el.paused) return;
      void el.play().catch(() => {});
    };

    el.addEventListener("loadeddata", tryPlay);
    el.addEventListener("canplay", tryPlay);
    document.addEventListener("visibilitychange", tryPlay);
    window.addEventListener("pageshow", tryPlay);

    tryPlay();

    return () => {
      el.removeEventListener("loadeddata", tryPlay);
      el.removeEventListener("canplay", tryPlay);
      document.removeEventListener("visibilitychange", tryPlay);
      window.removeEventListener("pageshow", tryPlay);
    };
  }, []);

  return (
    <video
      ref={ref}
      className="hero-yard-video"
      src="/media/yard-sideload.mp4"
      poster="/media/yard-sideload.jpg"
      muted
      loop
      playsInline
      autoPlay
      preload="metadata"
      aria-hidden="true"
    />
  );
}
