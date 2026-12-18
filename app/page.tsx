import Image from "next/image";
import Link from "next/link";
import Counter from "@/components/Counter";
import GalleryCarousel from "@/components/GalleryCarousel";
import HeroSlider from "@/components/HeroSlider";
import SectionHeading from "@/components/SectionHeading";
import Testimonials from "@/components/Testimonials";
import { CheckIcon, iconMap, PhoneIcon, UtensilsIcon } from "@/components/icons";
import { facilities, features, gallery, highlights, kitchen, site, testimonials } from "@/lib/site";

export default function Home() {
  return (
    <>
      {/* Hero banners */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blush via-brand-50 to-white">
        <div aria-hidden="true" className="pointer-events-none absolute -top-32 -left-32 size-96 rounded-full bg-brand-400/15 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute top-20 -right-24 size-80 rounded-full bg-gold-400/15 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 pt-6 pb-10 sm:px-6 sm:pt-10 sm:pb-14">
          <HeroSlider />
        </div>
      </section>

      {/* Features */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Why choose us"
            title="Features"
            subtitle="A safe, comfortable and homely place to stay in the heart of Vijay Nagar, Indore."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {features.map((f, i) => (
              <article
                key={f.title}
                className="group overflow-hidden rounded-3xl bg-white shadow-lg shadow-plum-900/5 ring-1 ring-brand-100 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-600/15"
              >
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={f.image}
                    alt={f.title}
                    fill
                    sizes="(min-width: 1280px) 395px, (min-width: 768px) 31vw, 100vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 inline-flex size-10 items-center justify-center rounded-full bg-white/90 font-serif text-sm font-bold text-brand-600 shadow">
                    0{i + 1}
                  </span>
                </div>
                <div className="border-t-4 border-brand-600 p-6 sm:p-7">
                  <h3 className="font-serif text-2xl font-bold text-plum-800">{f.title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{f.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted by thousands */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-600 via-brand-700 to-plum-800 py-16 text-white sm:py-20">
        <div aria-hidden="true" className="pointer-events-none absolute -right-20 -bottom-24 size-96 rounded-full border-[40px] border-white/5" />
        <div aria-hidden="true" className="pointer-events-none absolute -top-16 left-1/3 size-64 rounded-full bg-gold-400/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2">
          <div>
            <p className="font-script text-3xl text-gold-200 sm:text-4xl">A home away from home</p>
            <h2 className="mt-2 font-serif text-3xl font-bold sm:text-5xl">Trusted by Thousands</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/85">
              Thousands of students and working professionals have visited Chandrakanta Girls&apos; PG to find a
              safe, comfortable and homely place to stay.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/contact"
                className="inline-flex items-center rounded-full bg-white px-7 py-3.5 font-semibold text-brand-600 shadow-lg shadow-plum-900/30 transition hover:bg-gold-200 hover:text-plum-800"
              >
                Book Your Stay
              </Link>
              <a
                href={site.phones[0].href}
                className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 font-semibold text-white transition hover:bg-white/10"
              >
                <PhoneIcon className="size-4" />
                Call {site.phones[0].label}
              </a>
            </div>
          </div>
          <dl className="grid grid-cols-2 gap-4 sm:gap-6">
            <div className="rounded-3xl bg-white/10 p-6 text-center ring-1 ring-white/20 backdrop-blur sm:p-8">
              <dt className="sr-only">Girls who have stayed with us</dt>
              <dd className="font-serif text-5xl font-bold text-white sm:text-6xl">
                <Counter to={775} suffix="+" />
              </dd>
              <dd className="mt-2 text-sm tracking-wide text-white/80">Happy residents</dd>
            </div>
            <div className="rounded-3xl bg-white/10 p-6 text-center ring-1 ring-white/20 backdrop-blur sm:p-8">
              <dt className="sr-only">Established</dt>
              <dd className="font-serif text-5xl font-bold text-gold-200 sm:text-6xl">2011</dd>
              <dd className="mt-2 text-sm tracking-wide text-white/80">Serving since</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Glimpses of home" title="Our Gallery" />
          <div className="mt-12">
            <GalleryCarousel photos={gallery} />
          </div>
          <div className="mt-6 text-center">
            <Link href="/gallery" className="font-semibold text-brand-600 underline-offset-4 hover:underline">
              View full gallery →
            </Link>
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Everything you need"
            title="Our Facilities"
            subtitle="Only for girls, with no brokerage charges – in our own spacious, newly constructed property."
          />

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            <div className="rounded-3xl bg-blush/70 p-6 ring-1 ring-brand-100 sm:p-10 lg:col-span-2">
              <h3 className="font-serif text-2xl font-bold text-plum-800">Facilities</h3>
              <ul className="mt-6 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
                {facilities.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-snug text-ink">
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-600 text-white">
                      <CheckIcon className="size-3" strokeWidth={3} />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative overflow-hidden rounded-3xl bg-plum-800 p-6 text-white sm:p-10">
              <div aria-hidden="true" className="pointer-events-none absolute -top-16 -right-16 size-48 rounded-full bg-brand-600/40 blur-2xl" />
              <span className="relative inline-flex size-12 items-center justify-center rounded-2xl bg-gold-400 text-plum-900">
                <UtensilsIcon className="size-6" />
              </span>
              <h3 className="relative mt-5 font-serif text-2xl font-bold">Kitchen Specifications</h3>
              <ul className="relative mt-6 space-y-4">
                {kitchen.map((item) => (
                  <li key={item} className="flex gap-3 text-[15px] leading-snug text-white/90">
                    <CheckIcon className="mt-0.5 size-4 shrink-0 text-gold-400" strokeWidth={3} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((h) => {
              const Icon = iconMap[h.icon];
              return (
                <article
                  key={h.title}
                  className="rounded-3xl bg-white p-7 shadow-lg shadow-plum-900/5 ring-1 ring-brand-100 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-brand-600/10"
                >
                  <span className="inline-flex size-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                    <Icon className="size-6" />
                  </span>
                  <h3 className="mt-5 font-serif text-xl font-bold text-plum-800">{h.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-muted">{h.text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="bg-gradient-to-b from-cream to-blush py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="Words from our girls" title="What Our Residents Say" />
          <div className="mt-24">
            <Testimonials items={testimonials} />
          </div>
        </div>
      </section>
    </>
  );
}
