import type { Metadata } from "next";
import Image from "next/image";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import SectionHeading from "@/components/SectionHeading";
import { iconMap } from "@/components/icons";
import { about } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Since 2011, Chandrakanta has been a professionally run, premium girls' PG in Vijay Nagar, Indore – modern branded amenities, perfect hygiene and a safe, homely environment.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="Our story"
        title="About Us"
        subtitle="Premium residential accommodation for girls in Vijay Nagar, Indore – since 2011."
      />

      {/* Intro */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="font-script text-3xl text-brand-600 sm:text-4xl">Welcome to</p>
            <h2 className="mt-1 font-serif text-3xl font-bold text-plum-800 sm:text-4xl">
              Chandrakanta Girls&apos; PG
            </h2>
            <span aria-hidden="true" className="mt-4 block h-0.5 w-16 bg-gold-500" />
            <div className="mt-6 space-y-5 text-[17px] leading-relaxed text-muted">
              {about.intro.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>

          <div className="relative">
            <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-brand-100 to-cream" />
            <div className="grid grid-cols-2 gap-4">
              <div className="relative row-span-2 aspect-[3/4] overflow-hidden rounded-3xl shadow-xl sm:aspect-auto">
                <Image
                  src={about.photos[0]}
                  alt="Inside Chandrakanta Girls' PG"
                  fill
                  sizes="(min-width: 1024px) 290px, 50vw"
                  className="object-cover"
                />
              </div>
              {about.photos.slice(1).map((src, i) => (
                <div key={src} className="relative aspect-[3/4] overflow-hidden rounded-3xl shadow-xl">
                  <Image
                    src={src}
                    alt={`Chandrakanta Girls' PG – photo ${i + 2}`}
                    fill
                    sizes="(min-width: 1024px) 290px, 50vw"
                    className="object-cover"
                  />
                </div>
              ))}
            </div>
            <div className="absolute -bottom-6 left-1/2 flex size-28 -translate-x-1/2 flex-col items-center justify-center rounded-full border-4 border-gold-400 bg-plum-800 text-center text-white shadow-xl">
              <span className="font-serif text-xs tracking-widest text-gold-200">SINCE</span>
              <span className="font-serif text-2xl font-bold text-gold-200">2011</span>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-cream py-14">
        <ul className="mx-auto grid max-w-7xl gap-6 px-4 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {about.values.map((v) => {
            const Icon = iconMap[v.icon];
            return (
              <li key={v.title} className="flex gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-brand-100">
                <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand-600 text-white">
                  <Icon className="size-6" />
                </span>
                <div>
                  <h3 className="font-serif text-lg font-bold text-plum-800">{v.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{v.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Mission */}
      <section className="relative overflow-hidden bg-gradient-to-b from-white to-blush py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="What drives us" title="Our Mission" />
          <p className="mx-auto mt-8 max-w-3xl text-center text-lg leading-relaxed text-ink sm:text-xl">
            {about.missionLead}
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {about.mission.map((m) => {
              const Icon = iconMap[m.icon];
              return (
                <article
                  key={m.title}
                  className="rounded-3xl bg-white p-7 shadow-lg shadow-plum-900/5 ring-1 ring-brand-100 sm:p-8"
                >
                  <div className="flex items-center gap-4">
                    <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                      <Icon className="size-6" />
                    </span>
                    <h3 className="font-serif text-xl font-bold text-plum-800">{m.title}</h3>
                  </div>
                  <p className="mt-4 leading-relaxed text-muted">{m.text}</p>
                </article>
              );
            })}
          </div>

          <blockquote className="mx-auto mt-14 max-w-3xl text-center">
            <p className="font-serif text-2xl leading-snug text-plum-800 italic sm:text-3xl">
              “{about.missionClose}”
            </p>
          </blockquote>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
