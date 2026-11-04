"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { scrollBus, yardCover } from "@/components/three/scrollBus";

const SceneCanvas = dynamic(() => import("@/components/three/SceneCanvas"), {
  ssr: false,
});

export const HOME_STORY_ID = "home-story";

const SERVER_REDUCED = false;
let reducedCache: boolean | null = null;

function readReduced(): boolean {
  if (reducedCache !== null) return reducedCache;
  reducedCache = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return reducedCache;
}

/**
 * Client-only layer: Lenis/GSAP scroll choreography, plus the 3D scene
 * after the hero. The yard photo stays opaque over the canvas until
 * yardCover() falls, so the grid never paints on the truck. No ScrollTrigger
 * pin — pinning the hero crashed hydration (insertBefore).
 */
export default function HomeEnhancer() {
  const reduced = useSyncExternalStore(
    () => () => {},
    readReduced,
    () => SERVER_REDUCED,
  );
  const [showScene, setShowScene] = useState(false);
  const [lowPower, setLowPower] = useState(false);

  useEffect(() => {
    if (reduced) return;
    // Phones: skip WebGL. It freezes Safari / Android Chrome and the yard
    // loop + GSAP are the motion that actually shows up on a handset.
    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const narrow = window.matchMedia("(max-width: 767px)").matches;
    if (coarse || narrow) return;

    const cores = navigator.hardwareConcurrency ?? 8;
    const memory = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
    const low = cores <= 4 || (memory != null && memory <= 4);
    const id = window.setTimeout(() => {
      setLowPower(low);
      setShowScene(true);
    }, 0);
    return () => window.clearTimeout(id);
  }, [reduced]);

  useEffect(() => {
    const root = document.getElementById(HOME_STORY_ID);
    if (!root || reduced) return;

    const coarse = window.matchMedia("(pointer: coarse)").matches;
    const narrow = window.matchMedia("(max-width: 767px)").matches;
    const mobile = coarse || narrow;

    const applyHandoff = (page: number) => {
      scrollBus.p = page;
      // On mobile there is no 3D scene — keep the yard photo up the whole way.
      const cover = mobile ? 1 : yardCover(page);
      const yard = root.querySelector<HTMLElement>(".hero-yard");
      if (yard) {
        yard.style.opacity = String(cover);
        yard.style.visibility = cover < 0.02 ? "hidden" : "";
      }
      root.style.setProperty("--story-veil", cover.toFixed(3));
      const video = root.querySelector("video.hero-yard-video");
      if (video instanceof HTMLVideoElement && video.readyState >= 2) {
        if (cover < 0.02) {
          if (!video.paused) video.pause();
        } else if (video.paused) {
          void video.play().catch(() => {});
        }
      }
    };

    gsap.registerPlugin(ScrollTrigger);

    // Lenis smooth-scroll fights touch scrolling and ScrollTrigger on iOS.
    // Native scroll on phones; Lenis only on desktop.
    let lenis: Lenis | null = null;
    let raf: ((time: number) => void) | null = null;
    if (!mobile) {
      lenis = new Lenis({ lerp: 0.09 });
      lenis.on("scroll", ScrollTrigger.update);
      raf = (time: number) => lenis!.raf(time * 1000);
      gsap.ticker.add(raf);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      const handoff = ScrollTrigger.create({
        trigger: root,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          applyHandoff(self.progress);
        },
      });

      applyHandoff(handoff.progress);

      root.querySelectorAll<HTMLElement>("[data-stagger]").forEach((el) => {
        gsap.from(el.querySelectorAll(".sw"), {
          yPercent: 115,
          duration: 0.95,
          ease: "power3.out",
          stagger: 0.055,
          immediateRender: false,
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            toggleActions: "play none none none",
          },
        });
      });

      root.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          y: 34,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          delay: parseFloat(el.dataset.delay ?? "0"),
          immediateRender: false,
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            toggleActions: "play none none none",
          },
        });
      });

      root.querySelectorAll<HTMLElement>("[data-ticker]").forEach((el) => {
        const value = parseFloat(el.dataset.value ?? "0");
        const decimals = parseInt(el.dataset.decimals ?? "0", 10);
        const prefix = el.dataset.prefix ?? "";
        const suffix = el.dataset.suffix ?? "";
        const state = { v: 0 };
        gsap.to(state, {
          v: value,
          duration: 1.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 90%",
            toggleActions: "play none none none",
          },
          onUpdate: () => {
            el.textContent = `${prefix}${state.v.toFixed(decimals)}${suffix}`;
          },
        });
      });

      requestAnimationFrame(() => ScrollTrigger.refresh());
      // Second refresh after fonts/layout — mobile Safari often measures early.
      window.setTimeout(() => ScrollTrigger.refresh(), 400);
    }, root);

    return () => {
      ctx.revert();
      if (raf) gsap.ticker.remove(raf);
      lenis?.destroy();
      scrollBus.p = 0;
      root.style.removeProperty("--story-veil");
      const yard = root.querySelector<HTMLElement>(".hero-yard");
      if (yard) {
        yard.style.opacity = "";
        yard.style.visibility = "";
      }
    };
  }, [reduced]);

  if (reduced || !showScene) return null;
  return <SceneCanvas reduced={false} lowPower={lowPower} />;
}
