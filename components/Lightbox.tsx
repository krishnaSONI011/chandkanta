"use client";

import Image from "next/image";
import { useEffect } from "react";
import { ChevronLeftIcon, ChevronRightIcon, CloseIcon } from "./icons";

export type LightboxPhoto = { src: string; alt: string; caption?: string };

type Props = {
  photos: LightboxPhoto[];
  index: number;
  onClose: () => void;
  onIndex: (index: number) => void;
};

/** Full-screen photo viewer with keyboard (←, →, Esc) support. */
export default function Lightbox({ photos, index, onClose, onIndex }: Props) {
  const count = photos.length;
  const photo = photos[index];

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndex((index + 1) % count);
      if (e.key === "ArrowLeft") onIndex((index - 1 + count) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, count, onClose, onIndex]);

  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);

  if (!photo) return null;

  const btn =
    "absolute inline-flex items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Photo ${index + 1} of ${count}`}
      className="fixed inset-0 z-[60] flex items-center justify-center bg-plum-900/90 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div className="relative h-[80vh] w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 896px) 896px, 100vw" className="object-contain" />
      </div>

      <p className="absolute top-5 left-1/2 -translate-x-1/2 text-center text-sm text-white/80">
        {photo.caption && <span className="mr-2 font-medium text-gold-200">{photo.caption}</span>}
        <span className="tabular-nums">
          {index + 1} / {count}
        </span>
      </p>

      <button type="button" autoFocus onClick={onClose} aria-label="Close" className={`${btn} top-4 right-4 size-11`}>
        <CloseIcon className="size-6" />
      </button>
      {count > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onIndex((index - 1 + count) % count);
            }}
            aria-label="Previous photo"
            className={`${btn} left-3 size-12 sm:left-6`}
          >
            <ChevronLeftIcon className="size-6" />
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onIndex((index + 1) % count);
            }}
            aria-label="Next photo"
            className={`${btn} right-3 size-12 sm:right-6`}
          >
            <ChevronRightIcon className="size-6" />
          </button>
        </>
      )}
    </div>
  );
}
