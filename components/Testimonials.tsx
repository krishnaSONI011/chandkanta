"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "./icons";

type Testimonial = { name: string; photo: string; quote: string };

export default function Testimonials({ items }: { items: Testimonial[] }) {
  const [index, setIndex] = useState(0);
  const [auto, setAuto] = useState(true);
  const t = items[index];

  useEffect(() => {
    if (!auto || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Give longer reviews more reading time.
    const delay = Math.min(6000 + t.quote.length * 25, 20000);
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % items.length), delay);
    return () => window.clearTimeout(id);
  }, [auto, index, items.length, t.quote.length]);

  const pick = (i: number) => {
    setAuto(false);
    setIndex((i + items.length) % items.length);
  };

  return (
    <div className="mx-auto max-w-4xl">
      <figure
        key={t.name}
        aria-live="polite"
        className="animate-fade-up relative rounded-3xl bg-white px-6 pt-14 pb-10 text-center shadow-xl shadow-plum-900/10 ring-1 ring-brand-100 sm:px-14"
      >
        <span
          aria-hidden="true"
          className="absolute top-2 left-6 font-serif text-8xl leading-none text-brand-200 select-none sm:left-10"
        >
          “
        </span>
        <div className="mx-auto -mt-24 mb-6 size-24 overflow-hidden rounded-full border-4 border-white shadow-lg ring-2 ring-gold-400">
          <Image src={t.photo} alt={t.name} width={96} height={96} className="size-full object-cover" />
        </div>
        <blockquote className="text-base leading-relaxed text-muted sm:text-lg">{t.quote}</blockquote>
        <figcaption className="mt-6">
          <span className="block font-serif text-xl font-bold text-plum-800">{t.name}</span>
          <span aria-hidden="true" className="mx-auto mt-2 block h-0.5 w-10 bg-gold-400" />
        </figcaption>
      </figure>

      <div className="mt-8 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => pick(index - 1)}
          aria-label="Previous review"
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-brand-200 bg-white text-brand-600 transition hover:bg-brand-600 hover:text-white"
        >
          <ChevronLeftIcon className="size-5" />
        </button>
        <ul className="flex flex-wrap justify-center gap-2">
          {items.map((item, i) => (
            <li key={item.name}>
              <button
                type="button"
                onClick={() => pick(i)}
                aria-label={`Read review by ${item.name}`}
                aria-current={i === index}
                className={`block size-10 overflow-hidden rounded-full transition sm:size-11 ${
                  i === index
                    ? "scale-110 ring-2 ring-brand-600 ring-offset-2"
                    : "opacity-60 grayscale hover:opacity-100 hover:grayscale-0"
                }`}
              >
                <Image src={item.photo} alt="" width={44} height={44} className="size-full object-cover" />
              </button>
            </li>
          ))}
        </ul>
        <button
          type="button"
          onClick={() => pick(index + 1)}
          aria-label="Next review"
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-brand-200 bg-white text-brand-600 transition hover:bg-brand-600 hover:text-white"
        >
          <ChevronRightIcon className="size-5" />
        </button>
      </div>
    </div>
  );
}
