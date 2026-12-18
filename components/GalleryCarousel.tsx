"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "./icons";
import Lightbox from "./Lightbox";

type Photo = { src: string; alt: string };

export default function GalleryCarousel({ photos }: { photos: Photo[] }) {
  const track = useRef<HTMLUListElement>(null);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const scroll = (dir: number) => {
    const el = track.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <ul
        ref={track}
        className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-4 px-4 pb-2 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:gap-5"
      >
        {photos.map((p, i) => (
          <li key={p.src} className="w-[70%] shrink-0 snap-start sm:w-[42%] md:w-[31%] lg:w-[23.5%]">
            <button
              type="button"
              onClick={() => setLightbox(i)}
              className="group relative block aspect-[3/4] w-full overflow-hidden rounded-2xl bg-brand-100 shadow-md ring-1 ring-brand-100"
              aria-label={`Open photo ${i + 1} of ${photos.length}`}
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes="(min-width: 1024px) 300px, (min-width: 768px) 31vw, (min-width: 640px) 42vw, 70vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-t from-plum-900/50 via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
            </button>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex justify-center gap-3">
        <button
          type="button"
          onClick={() => scroll(-1)}
          aria-label="Scroll gallery left"
          className="inline-flex size-11 items-center justify-center rounded-full border border-brand-200 bg-white text-brand-600 transition hover:bg-brand-600 hover:text-white"
        >
          <ChevronLeftIcon className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => scroll(1)}
          aria-label="Scroll gallery right"
          className="inline-flex size-11 items-center justify-center rounded-full border border-brand-200 bg-white text-brand-600 transition hover:bg-brand-600 hover:text-white"
        >
          <ChevronRightIcon className="size-5" />
        </button>
      </div>

      {lightbox !== null && (
        <Lightbox photos={photos} index={lightbox} onClose={() => setLightbox(null)} onIndex={setLightbox} />
      )}
    </div>
  );
}
