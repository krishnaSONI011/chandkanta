import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import PageHero from "@/components/PageHero";
import { CheckIcon, MailIcon, PhoneIcon, WhatsAppIcon } from "@/components/icons";
import { answerText, faqGroups } from "@/lib/faq";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "FAQ",
  description:
    "Answers to common questions about Chandrakanta Girls' PG, Indore – amenities, rooms, meals, security, curfew, fees, payment and location.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqGroups.flatMap((g) =>
    g.items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: answerText(f.a) },
    })),
  ),
};

export default function FaqPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <PageHero
        eyebrow="Popular questions"
        title="FAQ"
        subtitle="Everything you need to know about living at Chandrakanta Girls' PG."
      />

      <section className="bg-gradient-to-b from-cream to-white py-14 sm:py-20">
        {/* grid-cols-1 / minmax(0,1fr) keep the scrolling topic strip from widening the page on mobile */}
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14">
          {/* Topic nav */}
          <aside className="min-w-0 lg:sticky lg:top-32 lg:self-start">
            <nav aria-label="FAQ topics">
              <p className="text-xs font-semibold tracking-[0.2em] text-brand-600 uppercase">Topics</p>
              <ul className="no-scrollbar -mx-4 mt-3 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 lg:flex-col lg:flex-nowrap lg:gap-1">
                {faqGroups.map((g) => (
                  <li key={g.id} className="shrink-0">
                    <a
                      href={`#${g.id}`}
                      className="flex items-center justify-between gap-3 rounded-full bg-white px-4 py-2 text-sm font-medium whitespace-nowrap text-plum-800 ring-1 ring-brand-200 transition hover:bg-brand-50 hover:text-brand-600 lg:rounded-xl lg:bg-transparent lg:ring-0"
                    >
                      {g.title}
                      <span className="hidden rounded-full bg-brand-50 px-2 text-xs text-brand-600 tabular-nums lg:inline">
                        {g.items.length}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mt-8 hidden rounded-3xl bg-plum-800 p-6 text-white lg:block">
              <p className="font-serif text-lg font-bold">Still have questions?</p>
              <p className="mt-2 text-sm text-white/75">We&apos;re happy to help.</p>
              <a
                href={site.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#25d366] px-4 py-2 text-sm font-semibold"
              >
                <WhatsAppIcon className="size-4" />
                WhatsApp us
              </a>
            </div>
          </aside>

          {/* Questions */}
          <div className="min-w-0 space-y-12">
            {faqGroups.map((g, gi) => (
              <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-32">
                <h2 id={`${g.id}-title`} className="font-serif text-2xl font-bold text-plum-800 sm:text-3xl">
                  {g.title}
                </h2>
                <span aria-hidden="true" className="mt-3 block h-0.5 w-12 bg-gold-500" />
                <div className="mt-6 space-y-3">
                  {g.items.map((f, i) => (
                    <details
                      key={f.q}
                      open={gi === 0 && i === 0}
                      className="group rounded-2xl bg-white shadow-sm ring-1 ring-brand-100 transition open:shadow-lg open:shadow-plum-900/5 open:ring-brand-200"
                    >
                      <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold text-plum-800 sm:px-6 sm:py-5 sm:text-lg [&::-webkit-details-marker]:hidden">
                        {f.q}
                        <span
                          aria-hidden="true"
                          className="relative inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition group-open:rotate-45 group-open:bg-brand-600 group-open:text-white"
                        >
                          <span className="absolute h-0.5 w-3.5 rounded bg-current" />
                          <span className="absolute h-3.5 w-0.5 rounded bg-current" />
                        </span>
                      </summary>
                      <div className="space-y-4 border-t border-brand-100 px-5 py-5 leading-relaxed text-muted sm:px-6">
                        {f.a.map((block, bi) =>
                          Array.isArray(block) ? (
                            <ul key={bi} className="space-y-2.5">
                              {block.map((li) => (
                                <li key={li} className="flex gap-3">
                                  <CheckIcon className="mt-1 size-4 shrink-0 text-brand-600" strokeWidth={3} />
                                  {li}
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p key={bi}>{block}</p>
                          ),
                        )}
                      </div>
                    </details>
                  ))}
                </div>
              </section>
            ))}

            {/* "How do I contact you if my questions are not answered here?" */}
            <section aria-labelledby="contact-title" className="rounded-3xl bg-blush/70 p-6 ring-1 ring-brand-100 sm:p-8">
              <h2 id="contact-title" className="font-serif text-2xl font-bold text-plum-800">
                Question not answered here?
              </h2>
              <p className="mt-2 text-muted">Call, WhatsApp or email us – we&apos;ll get back to you.</p>
              <ul className="mt-6 grid gap-4 sm:grid-cols-3">
                <li className="flex gap-3">
                  <PhoneIcon className="mt-1 size-5 shrink-0 text-brand-600" />
                  <div className="flex flex-col">
                    {site.phones.map((p) => (
                      <a key={p.href} href={p.href} className="font-medium text-ink hover:text-brand-600">
                        {p.label}
                      </a>
                    ))}
                  </div>
                </li>
                <li className="flex gap-3">
                  <WhatsAppIcon className="mt-1 size-5 shrink-0 text-[#25d366]" />
                  <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="font-medium text-ink hover:text-brand-600">
                    Chat on WhatsApp
                  </a>
                </li>
                <li className="flex gap-3">
                  <MailIcon className="mt-1 size-5 shrink-0 text-brand-600" />
                  <a href={`mailto:${site.email}`} className="font-medium break-all text-ink hover:text-brand-600">
                    {site.email}
                  </a>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
