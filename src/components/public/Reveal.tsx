"use client";

import React, { useEffect, useRef, useState } from "react";

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  /** "fade" lifts content in; "curtain" wipes an image plate open. */
  variant?: "fade" | "curtain";
  delay?: number;
  as?: "div" | "section" | "li" | "article";
}

/**
 * Scroll-triggered reveal. Content is fully visible on the server and for
 * no-JS / reduced-motion users; it is only hidden on the client when it starts
 * below the fold, then revealed as it enters the viewport.
 */
export function Reveal({ children, className = "", variant = "fade", delay = 0, as = "div" }: RevealProps) {
  const ref = useRef<HTMLElement | null>(null);
  const [state, setState] = useState<"shown" | "hidden">("shown");

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;
    setState("hidden");
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setState("shown");
          io.disconnect();
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Tag = as as React.ElementType;
  return (
    <Tag
      ref={ref}
      data-state={state}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`${variant === "curtain" ? "curtain" : "reveal"} ${className}`}
    >
      {children}
    </Tag>
  );
}
