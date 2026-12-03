"use client";

import React, { useEffect, useRef } from "react";

interface ScrollVideoProps {
  /** MP4/WebM URL. When empty the still `poster` is shown (the "slot" stays ready). */
  src?: string;
  poster: string;
  alt: string;
  className?: string;
  /** Scrub playback with scroll position instead of looping. Best for short architectural fly-throughs. */
  scrub?: boolean;
  /** Subtle parallax drift on the still image. */
  parallax?: boolean;
}

/**
 * Scroll-video stage. Plays (or scrubs) a video while visible; with no video
 * it renders the poster with a gentle scroll parallax.
 */
export function ScrollVideo({ src, poster, alt, className = "", scrub = false, parallax = true }: ScrollVideoProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const video = videoRef.current;

    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = wrap.getBoundingClientRect();
        const vh = window.innerHeight;
        const progress = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
        if (video && scrub && video.duration) {
          video.currentTime = progress * video.duration;
        } else if (!video && parallax && imgRef.current && !reduce) {
          imgRef.current.style.transform = `translate3d(0, ${(progress - 0.5) * -36}px, 0) scale(1.08)`;
        }
      });
    };

    let io: IntersectionObserver | undefined;
    if (video && !scrub && !reduce) {
      io = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting) video.play().catch(() => undefined);
          else video.pause();
        },
        { threshold: 0.25 }
      );
      io.observe(wrap);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      io?.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [scrub, parallax, src]);

  return (
    <div ref={wrapRef} className={`relative overflow-hidden bg-[var(--onr-light-blue)] ${className}`}>
      {src ? (
        <video
          ref={videoRef}
          src={src}
          poster={poster}
          muted
          playsInline
          loop={!scrub}
          preload="metadata"
          aria-label={alt}
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          ref={imgRef}
          src={poster}
          alt={alt}
          className="absolute inset-0 h-full w-full scale-[1.08] object-cover will-change-transform"
        />
      )}
    </div>
  );
}
