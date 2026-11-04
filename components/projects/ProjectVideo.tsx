"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import type { ProjectVideo as Video } from "@/lib/types";

/** Extrait l'identifiant d'une vidéo YouTube depuis un lien (watch, youtu.be, shorts, embed) ou un identifiant seul. */
function youtubeId(input: string): string | null {
  const trimmed = input.trim();
  if (/^[\w-]{11}$/.test(trimmed)) return trimmed;
  const match = trimmed.match(/(?:youtu\.be\/|[?&]v=|\/embed\/|\/shorts\/)([\w-]{11})/);
  return match?.[1] ?? null;
}

/**
 * Lecteur de la vidéo de présentation d'un projet.
 * YouTube : seule une image est chargée au départ ; le lecteur (domaine youtube-nocookie)
 * ne se charge qu'au clic, ce qui garde la page rapide et sans cookie avant lecture.
 * Fichier local : lecteur vidéo natif du navigateur.
 */
export function ProjectVideo({ video }: { video: Video }) {
  const [playing, setPlaying] = useState(false);
  const id = video.youtube ? youtubeId(video.youtube) : null;
  const frame = "relative aspect-video w-full overflow-hidden rounded-xl border border-line bg-night shadow-[0_20px_50px_-24px_rgba(11,20,38,0.6)]";

  if (id) {
    const poster = video.poster ?? `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
    return (
      <figure>
        <div className={frame}>
          {playing ? (
            <iframe
              className="absolute inset-0 size-full"
              src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0&modestbranding=1&vq=hd1080`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="group absolute inset-0 flex size-full items-center justify-center"
              aria-label={`Lire la vidéo : ${video.title}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={poster}
                alt=""
                loading="lazy"
                className="absolute inset-0 size-full object-cover opacity-80 transition duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-night/80 via-night/10 to-transparent" />
              <span className="ping relative flex size-20 items-center justify-center rounded-full bg-electric text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
                <Play aria-hidden="true" size={30} className="ml-1" fill="currentColor" />
              </span>
              <span className="absolute bottom-4 left-5 right-5 text-left font-medium text-paper">{video.title}</span>
            </button>
          )}
        </div>
        {video.caption && <figcaption className="mt-3 text-sm text-ink-3">{video.caption}</figcaption>}
      </figure>
    );
  }

  if (video.src) {
    return (
      <figure>
        <div className={frame}>
          <video
            className="absolute inset-0 size-full"
            controls
            preload="metadata"
            playsInline
            poster={video.poster}
            aria-label={video.title}
          >
            <source src={video.src} />
            Votre navigateur ne peut pas lire cette vidéo.
          </video>
        </div>
        {video.caption && <figcaption className="mt-3 text-sm text-ink-3">{video.caption}</figcaption>}
      </figure>
    );
  }

  return null;
}
