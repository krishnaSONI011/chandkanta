import type { Metadata } from "next";
import EnquiryForm from "@/components/EnquiryForm";
import PageHero from "@/components/PageHero";
import { MailIcon, PhoneIcon, PinIcon, WhatsAppIcon } from "@/components/icons";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Chandrakanta Girls' PG, FH-29, Scheme No. 54, Vijay Nagar, Indore. Call +91 98931 80936 / +91 94068 57176 or WhatsApp us to book your stay.",
};

const MAP_EMBED =
  "https://maps.google.com/maps?q=Chandrakanta%20Girls%27%20PG%20%2F%20Hostel&t=m&z=16&output=embed&iwloc=near";

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="We'd love to hear from you"
        title="Contact Us"
        subtitle="Call, WhatsApp or visit us in Vijay Nagar, Indore to check room availability and book your stay."
      />

      {/* Contact cards */}
      <section className="relative bg-white pt-16 sm:pt-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-3">
          <div className="rounded-3xl bg-white p-7 text-center shadow-lg shadow-plum-900/5 ring-1 ring-brand-100">
            <span className="mx-auto inline-flex size-14 items-center justify-center rounded-2xl bg-brand-600 text-white">
              <PhoneIcon className="size-6" />
            </span>
            <h2 className="mt-5 font-serif text-xl font-bold text-plum-800">Call Us</h2>
            <ul className="mt-3 space-y-1">
              {site.phones.map((p) => (
                <li key={p.href}>
                  <a href={p.href} className="text-lg font-medium text-ink hover:text-brand-600">
                    {p.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl bg-white p-7 text-center shadow-lg shadow-plum-900/5 ring-1 ring-brand-100">
            <span className="mx-auto inline-flex size-14 items-center justify-center rounded-2xl bg-brand-600 text-white">
              <MailIcon className="size-6" />
            </span>
            <h2 className="mt-5 font-serif text-xl font-bold text-plum-800">Email Us</h2>
            <a href={`mailto:${site.email}`} className="mt-3 block font-medium break-all text-ink hover:text-brand-600">
              {site.email}
            </a>
            <a
              href={site.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-[#128c4b] hover:underline"
            >
              <WhatsAppIcon className="size-4" />
              Or chat on WhatsApp
            </a>
          </div>

          <div className="rounded-3xl bg-white p-7 text-center shadow-lg shadow-plum-900/5 ring-1 ring-brand-100">
            <span className="mx-auto inline-flex size-14 items-center justify-center rounded-2xl bg-brand-600 text-white">
              <PinIcon className="size-6" />
            </span>
            <h2 className="mt-5 font-serif text-xl font-bold text-plum-800">Visit Us</h2>
            <address className="mt-3 leading-relaxed text-ink not-italic">
              {site.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a
              href={site.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 inline-block text-sm font-semibold text-brand-600 hover:underline"
            >
              Get directions →
            </a>
          </div>
        </div>
      </section>

      {/* Form + map */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-2">
          <div className="rounded-3xl bg-blush/60 p-6 ring-1 ring-brand-100 sm:p-10">
            <p className="font-script text-3xl text-brand-600">Book your stay</p>
            <h2 className="mt-1 font-serif text-3xl font-bold text-plum-800">Send us an enquiry</h2>
            <p className="mt-3 text-muted">
              Tell us a little about yourself and we&apos;ll get back to you with availability.
            </p>
            <div className="mt-8">
              <EnquiryForm />
            </div>
          </div>

          <div className="min-h-96 overflow-hidden rounded-3xl shadow-lg ring-1 ring-brand-100">
            <iframe
              src={MAP_EMBED}
              title="Map showing Chandrakanta Girls' PG, Vijay Nagar, Indore"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="size-full min-h-96 border-0"
            />
          </div>
        </div>
      </section>
    </>
  );
}
