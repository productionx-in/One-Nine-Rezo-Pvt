"use client";

import React, { useEffect, useRef, useState } from "react";

interface SignatureProps {
  name: string;
  role: string;
}

/** Handwritten signature that writes itself when scrolled into view. */
export function Signature({ name, role }: SignatureProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"hidden" | "shown">("hidden");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setState("shown");
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref}>
      <p
        data-state={state}
        className="signature-ink select-none whitespace-nowrap pr-4 text-[3rem] leading-[1.15] text-[var(--onr-deep-blue)]"
        aria-hidden
      >
        {name}
      </p>
      <p className="mt-2 font-semibold">{name}</p>
      <p className="text-[0.9375rem] text-[var(--onr-secondary-text)]">{role}</p>
    </div>
  );
}
