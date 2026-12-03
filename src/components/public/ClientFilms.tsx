"use client";

import React, { useState } from "react";
import { Play } from "lucide-react";

export interface ClientFilm {
  title: string;
  video_url: string;
  poster?: string;
}

function youtubeId(url: string): string | null {
  const m = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  return m ? m[1] : null;
}

function FilmCard({ film }: { film: ClientFilm }) {
  const [playing, setPlaying] = useState(false);
  const yt = youtubeId(film.video_url);
  const poster = film.poster || (yt ? `https://i.ytimg.com/vi/${yt}/hqdefault.jpg` : "");

  return (
    <figure className="w-[78vw] shrink-0 snap-start sm:w-[26rem]">
      <div className="relative aspect-video overflow-hidden rounded-2xl border border-[var(--onr-hairline)] bg-[var(--onr-light-blue)]">
        {playing ? (
          yt ? (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${yt}?autoplay=1&rel=0`}
              title={film.title}
              allow="autoplay; encrypted-media; picture-in-picture"
              allowFullScreen
              className="absolute inset-0 h-full w-full"
            />
          ) : (
            <video src={film.video_url} poster={poster} controls autoPlay playsInline className="absolute inset-0 h-full w-full object-cover" />
          )
        ) : (
          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label={`Play film: ${film.title}`}
            className="group absolute inset-0 flex items-center justify-center"
          >
            {poster && (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={poster} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            )}
            <span className="relative flex h-14 w-14 items-center justify-center rounded-full border border-white/80 bg-black/25 text-white backdrop-blur-sm transition-transform group-hover:scale-105">
              <Play className="ml-0.5 h-5 w-5" strokeWidth={1.5} fill="currentColor" />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-sm text-[var(--onr-dark-text)]">{film.title}</figcaption>
    </figure>
  );
}

/** Horizontal, snap-scrolling row sized for 10–20 client films managed from the CMS. */
export function ClientFilms({ films, emptyNote }: { films: ClientFilm[]; emptyNote?: string }) {
  if (films.length === 0) {
    return (
      <div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-3" aria-hidden>
          {[0, 1, 2].map((i) => (
            <div key={i} className="flex aspect-video items-center justify-center rounded-2xl border border-dashed border-[var(--onr-hairline)]">
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-[var(--onr-hairline)] text-[var(--onr-secondary-text)]/60">
                <Play className="ml-0.5 h-4 w-4" strokeWidth={1.4} />
              </span>
            </div>
          ))}
        </div>
        {emptyNote && <p className="mt-5 text-sm text-[var(--onr-secondary-text)]">{emptyNote}</p>}
      </div>
    );
  }
  return (
    <div className="-mx-5 flex snap-x snap-mandatory gap-6 overflow-x-auto px-5 pb-4 sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12" tabIndex={0} aria-label="Client films">
      {films.map((f, i) => (
        <FilmCard key={f.video_url + i} film={f} />
      ))}
    </div>
  );
}
