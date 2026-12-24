"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A silent loop that only plays while it's on screen. Nothing downloads until
 * it's about to scroll into view (preload="none"), so a page full of clips
 * costs only what you actually look at. People who ask for less motion get
 * the poster and a play button instead of autoplay.
 *
 * `paused` holds a clip that is on screen but not in use (the tour stacks
 * several in one phone and plays only the one showing). When it's released
 * it starts again from the top, so each step of the tour plays from its start.
 */
export default function LoopVideo({
  src,
  small,
  poster,
  label,
  className = "",
  paused = false,
  onReady,
}: {
  src: string;
  /** Optional lighter file for narrow screens. */
  small?: string;
  poster: string;
  label: string;
  className?: string;
  paused?: boolean;
  onReady?: (v: HTMLVideoElement) => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const visible = useRef(false);
  const held = useRef(paused);
  const [still, setStill] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    onReady?.(v);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from the browser after mount
      setStill(true);
      return;
    }
    const io = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting;
        if (e.isIntersecting && !held.current) v.play().catch(() => {});
        else v.pause();
      },
      { rootMargin: "240px 0px", threshold: 0.01 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, [onReady]);

  useEffect(() => {
    const v = ref.current;
    const was = held.current;
    held.current = paused;
    if (!v || still || was === paused) return;
    if (paused) v.pause();
    else if (visible.current) {
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  }, [paused, still]);

  return (
    <video
      ref={ref}
      muted
      playsInline
      loop
      preload="none"
      poster={poster}
      aria-label={label}
      aria-hidden={paused || undefined}
      controls={still && !paused}
      className={className}
    >
      {small ? <source src={small} type="video/mp4" media="(max-width: 900px)" /> : null}
      <source src={src} type="video/mp4" />
    </video>
  );
}
