"use client";

import { useEffect, useRef } from "react";

/**
 * A silent, looping background video. It only plays while on screen (saves battery and data) and does not
 * autoplay at all when the visitor prefers reduced motion; the gold-tint background shows instead.
 * `eager` loads the file straight away (hero); otherwise it is fetched only when it scrolls into view.
 */
export default function LoopVideo({ src, className, eager, desktopOnly }: { src: string; className?: string; eager?: boolean; desktopOnly?: boolean }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const v = ref.current;
    if (!v || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // The large decorative loop is skipped on phones to save data.
    if (desktopOnly && window.matchMedia("(max-width: 767px)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      },
      { threshold: 0.2 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [desktopOnly]);

  return <video ref={ref} src={src} className={className} muted loop playsInline preload={eager ? "auto" : "none"} aria-hidden tabIndex={-1} />;
}
