import type { Metadata } from "next";
import Image from "next/image";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import { testimonials } from "@/lib/site";

export const metadata: Metadata = {
  title: "Testimonials",
  description:
    "Read what girls and parents say about staying at Chandrakanta Girls' PG in Vijay Nagar, Indore – safety, home food, caring owners and a true home away from home.",
};

export default function TestimonialsPage() {
  return (
    <>
      <PageHero
        eyebrow="Words from our girls"
        title="Testimonials"
        subtitle="Girls and parents share what it's like to call Chandrakanta home."
      />

      <section className="bg-gradient-to-b from-cream to-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <ul className="gap-6 md:columns-2 lg:columns-3">
            {testimonials.map((t) => (
              <li key={t.name} className="mb-6 break-inside-avoid">
                <figure className="relative rounded-3xl bg-white p-7 shadow-lg shadow-plum-900/5 ring-1 ring-brand-100 transition hover:shadow-xl hover:shadow-brand-600/10">
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-6 font-serif text-7xl leading-none text-brand-100 select-none"
                  >
                    ”
                  </span>
                  <figcaption className="relative flex items-center gap-4">
                    <Image
                      src={t.photo}
                      alt={t.name}
                      width={64}
                      height={64}
                      className="size-16 rounded-full object-cover ring-2 ring-gold-400 ring-offset-2"
                    />
                    <div>
                      <span className="block font-serif text-lg font-bold text-plum-800">{t.name}</span>
                      <span className="text-sm text-brand-600">
                        {t.name.startsWith("Mr.") ? "Parent" : "Resident"}
                      </span>
                    </div>
                  </figcaption>
                  <blockquote className="relative mt-5 leading-relaxed text-muted">{t.long ?? t.quote}</blockquote>
                </figure>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
