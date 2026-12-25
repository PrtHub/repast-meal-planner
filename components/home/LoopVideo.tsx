"use client";

import { useEffect, useRef, useState } from "react";

/**
 * A silent loop that only plays while it's on screen.
 *
 * HTML `<video poster>` cannot be lazy-loaded, so the poster is rendered as a
 * native `loading="lazy"` `<img>` behind the video, and `<source>` elements are
 * only attached once the clip approaches the viewport and is active. On initial
 * page load, below-the-fold clips (and hidden responsive duplicates) download
 * zero bytes.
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
  const [attached, setAttached] = useState(false);

  useEffect(() => {
    const v = ref.current;
    if (!v) return;
    v.muted = true;
    onReady?.(v);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- read once from the browser after mount
      setStill(true);
    }
    const io = new IntersectionObserver(
      ([e]) => {
        visible.current = e.isIntersecting;
        if (e.isIntersecting) {
          if (!held.current || reduced) setAttached(true);
          if (!reduced && !held.current) v.play().catch(() => {});
        } else {
          v.pause();
        }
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
    if (paused) {
      v.pause();
    } else if (visible.current) {
      setAttached(true);
      v.currentTime = 0;
      v.play().catch(() => {});
    }
  }, [paused, still]);

  useEffect(() => {
    const v = ref.current;
    if (!v || !attached) return;
    v.load();
    if (!still && !held.current && visible.current) {
      v.play().catch(() => {});
    }
  }, [attached, still]);

  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element -- native lazy poster behind video */}
      <img
        src={poster}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className={className}
      />
      <video
        ref={ref}
        muted
        playsInline
        loop
        preload="none"
        aria-label={label}
        aria-hidden={paused || undefined}
        controls={still && !paused}
        className={className}
      >
        {attached ? (
          <>
            {small ? <source src={small} type="video/mp4" media="(max-width: 900px)" /> : null}
            <source src={src} type="video/mp4" />
          </>
        ) : null}
      </video>
    </>
  );
}
