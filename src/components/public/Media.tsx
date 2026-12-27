import React from "react";

/** A photograph, or a muted looping film when a video URL is set in the CMS. */
export function Media({
  image,
  video,
  alt,
  className = "",
  priority = false,
}: {
  image: string;
  video?: string;
  alt: string;
  className?: string;
  priority?: boolean;
}) {
  const cls = `block w-full bg-[var(--onr-soft-bg)] object-cover ${className}`;
  if (video) {
    return <video src={video} poster={image || undefined} autoPlay muted loop playsInline aria-label={alt} className={cls} />;
  }
  if (!image) return null;
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={image} alt={alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} className={cls} />;
}
