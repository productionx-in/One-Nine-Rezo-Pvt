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
      <div className="relative aspect-video overflow-hidden bg-[var(--onr-soft-bg)]">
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
            <span className="relative flex h-14 w-14 items-center justify-center bg-black/60 text-white">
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
export function ClientFilms({ films }: { films: ClientFilm[] }) {
  return (
    <div className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-4" tabIndex={0} aria-label="Client films">
      {films.map((f, i) => (
        <FilmCard key={f.video_url + i} film={f} />
      ))}
    </div>
  );
}
