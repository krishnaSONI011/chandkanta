"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "./icons";

const slides = [
  {
    src: "/images/banner-1.webp",
    alt: "Facilities & Safety – highly secured & fully furnished rooms, clean & hygienic environment",
  },
  {
    src: "/images/banner-2.webp",
    alt: "Amenities – fitted with all modern amenities, nutritious & delicious food",
  },
];

const INTERVAL = 5500;

export default function HeroSlider() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const go = useCallback((dir: number) => {
    setIndex((i) => (i + dir + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => go(1), INTERVAL);
    return () => window.clearInterval(id);
  }, [paused, go, index]);

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Highlights"
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative aspect-[1280/666] w-full overflow-hidden rounded-2xl bg-brand-600 shadow-2xl shadow-plum-900/25 ring-1 ring-white/60 sm:rounded-3xl">
        {slides.map((s, i) => (
          <div
            key={s.src}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${slides.length}`}
            aria-hidden={i !== index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          >
            <Image
              src={s.src}
              alt={s.alt}
              fill
              sizes="(min-width: 1280px) 1232px, 100vw"
              preload={i === 0}
              fetchPriority={i === 0 ? "high" : "auto"}
              className="object-cover"
            />
          </div>
        ))}

        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous slide"
          className="absolute top-1/2 left-3 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-plum-800 shadow-md backdrop-blur transition hover:bg-white sm:flex"
        >
          <ChevronLeftIcon className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next slide"
          className="absolute top-1/2 right-3 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-plum-800 shadow-md backdrop-blur transition hover:bg-white sm:flex"
        >
          <ChevronRightIcon className="size-5" />
        </button>
      </div>

      <div className="mt-4 flex justify-center gap-2">
        {slides.map((s, i) => (
          <button
            key={s.src}
            type="button"
            onClick={() => setIndex(i)}
            aria-label={`Show slide ${i + 1}`}
            aria-current={i === index}
            className={`h-2.5 rounded-full transition-all ${
              i === index ? "w-8 bg-brand-600" : "w-2.5 bg-brand-200 hover:bg-brand-400"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
