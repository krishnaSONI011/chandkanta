import Link from "next/link";
import { site } from "@/lib/site";
import { PhoneIcon, WhatsAppIcon } from "./icons";

/** Closing call-to-action used at the bottom of inner pages. */
export default function CtaBand() {
  return (
    <section className="bg-white px-4 py-16 sm:px-6 sm:py-20">
      <div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl bg-plum-800 px-6 py-12 text-center text-white shadow-2xl shadow-plum-900/30 sm:px-12">
        <div aria-hidden="true" className="pointer-events-none absolute -top-20 -left-20 size-64 rounded-full bg-brand-600/40 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -right-16 -bottom-24 size-64 rounded-full bg-gold-400/20 blur-3xl" />
        <p className="relative font-script text-3xl text-gold-200">Your second home awaits</p>
        <h2 className="relative mt-2 font-serif text-3xl font-bold sm:text-4xl">Looking for a safe stay in Indore?</h2>
        <p className="relative mx-auto mt-4 max-w-xl text-white/80">
          Visit Chandrakanta Girls&apos; PG in Vijay Nagar, or talk to us to check room availability.
        </p>
        <div className="relative mt-8 flex flex-wrap justify-center gap-4">
          <Link
            href="/contact"
            className="inline-flex items-center rounded-full bg-brand-600 px-7 py-3.5 font-semibold text-white shadow-lg transition hover:bg-brand-500"
          >
            Book Your Stay
          </Link>
          <a
            href={site.phones[0].href}
            className="inline-flex items-center gap-2 rounded-full border border-white/40 px-7 py-3.5 font-semibold transition hover:bg-white/10"
          >
            <PhoneIcon className="size-4" />
            {site.phones[0].label}
          </a>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#25d366] px-7 py-3.5 font-semibold transition hover:brightness-110"
          >
            <WhatsAppIcon className="size-4" />
            WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
