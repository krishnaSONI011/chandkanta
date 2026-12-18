"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { galleryCategories, galleryPhotos, type GalleryCategory } from "@/lib/gallery";
import Lightbox from "./Lightbox";

const PAGE_SIZE = 24;
const labelOf = Object.fromEntries(galleryCategories.map((c) => [c.slug, c.label])) as Record<GalleryCategory, string>;

/** "All" view: alternate between categories so one room type doesn't fill the first screen. */
function interleave() {
  const buckets = galleryCategories.map((c) => galleryPhotos.filter((p) => p.category === c.slug));
  const out = [];
  for (let i = 0; out.length < galleryPhotos.length; i++) {
    for (const b of buckets) if (b[i]) out.push(b[i]);
  }
  return out;
}

const allPhotos = interleave();

export default function GalleryGrid() {
  const [active, setActive] = useState<GalleryCategory | "all">("all");
  const [visible, setVisible] = useState(PAGE_SIZE);
  const [lightbox, setLightbox] = useState<number | null>(null);

  const photos = useMemo(
    () => (active === "all" ? allPhotos : galleryPhotos.filter((p) => p.category === active)),
    [active],
  );
  const shown = photos.slice(0, visible);
  const lightboxPhotos = useMemo(
    () => photos.map((p) => ({ src: p.src, alt: `${labelOf[p.category]} at Chandrakanta Girls' PG`, caption: labelOf[p.category] })),
    [photos],
  );

  const select = (c: GalleryCategory | "all") => {
    setActive(c);
    setVisible(PAGE_SIZE);
  };

  const pill = (isActive: boolean) =>
    `inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm font-medium whitespace-nowrap transition ${
      isActive
        ? "bg-brand-600 text-white shadow-md shadow-brand-600/30"
        : "bg-white text-plum-800 ring-1 ring-brand-200 hover:bg-brand-50"
    }`;
  const badge = (isActive: boolean) =>
    `rounded-full px-1.5 text-xs tabular-nums ${isActive ? "bg-white/25" : "bg-brand-50 text-brand-600"}`;

  return (
    <div>
      <div role="group" aria-label="Filter photos by area" className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
        <button type="button" onClick={() => select("all")} aria-pressed={active === "all"} className={pill(active === "all")}>
          All <span className={badge(active === "all")}>{galleryPhotos.length}</span>
        </button>
        {galleryCategories.map((c) => {
          const isActive = active === c.slug;
          const count = galleryPhotos.filter((p) => p.category === c.slug).length;
          return (
            <button key={c.slug} type="button" onClick={() => select(c.slug)} aria-pressed={isActive} className={pill(isActive)}>
              {c.label} <span className={badge(isActive)}>{count}</span>
            </button>
          );
        })}
      </div>

      <p className="mt-6 text-center text-sm text-muted" aria-live="polite">
        Showing {shown.length} of {photos.length} photos{active !== "all" && ` in ${labelOf[active]}`}
      </p>

      <ul className="mt-8 columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
        {shown.map((p, i) => (
          <li key={p.src} className="mb-3 break-inside-avoid sm:mb-4">
            <button
              type="button"
              onClick={() => setLightbox(i)}
              aria-label={`Open ${labelOf[p.category]} photo`}
              className="group relative block w-full overflow-hidden rounded-2xl bg-brand-100 shadow-md ring-1 ring-brand-100"
            >
              <Image
                src={p.src}
                alt={`${labelOf[p.category]} at Chandrakanta Girls' PG`}
                width={p.width}
                height={p.height}
                sizes="(min-width: 1280px) 300px, (min-width: 1024px) 24vw, (min-width: 768px) 32vw, 50vw"
                className="h-auto w-full transition-transform duration-500 group-hover:scale-105"
              />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-plum-900/80 to-transparent px-3 pt-8 pb-2.5 text-left text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                {labelOf[p.category]}
              </span>
            </button>
          </li>
        ))}
      </ul>

      {visible < photos.length && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setVisible((v) => v + PAGE_SIZE)}
            className="inline-flex items-center rounded-full bg-brand-600 px-8 py-3.5 font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700"
          >
            Load more photos
          </button>
        </div>
      )}

      {lightbox !== null && (
        <Lightbox photos={lightboxPhotos} index={lightbox} onClose={() => setLightbox(null)} onIndex={setLightbox} />
      )}
    </div>
  );
}
