import type { Metadata } from "next";
import { Fragment, type ReactNode } from "react";
import PageHero from "@/components/PageHero";
import { MailIcon, PhoneIcon, PinIcon } from "@/components/icons";
import {
  grievanceOfficer,
  policyIntro,
  policyLastUpdated,
  policySections,
  type PolicyBlock,
} from "@/lib/privacy";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Chandrakanta Girls' PG collects, uses and protects the information you share through our website.",
};

const linkClass = "font-medium text-brand-600 underline decoration-brand-200 underline-offset-2 hover:decoration-brand-600";

/** Turn email addresses and the site URL inside policy text into links. */
function linkify(text: string): ReactNode {
  const parts = text.split(/([\w.+-]+@[\w-]+\.[\w.]+|https:\/\/chandrakantagirlspg\.in)/g);
  return parts.map((part, i) => {
    if (i % 2 === 0) return <Fragment key={i}>{part}</Fragment>;
    const href = part.includes("@") ? `mailto:${part}` : "/";
    return (
      <a key={i} href={href} className={`${linkClass} break-all`}>
        {part}
      </a>
    );
  });
}

function Block({ block }: { block: PolicyBlock }) {
  if (typeof block === "string") return <p>{linkify(block)}</p>;
  if ("list" in block) {
    return (
      <ol className="list-decimal space-y-2 pl-6 marker:font-semibold marker:text-brand-600">
        {block.list.map((item) => (
          <li key={item} className="pl-1">
            {linkify(item)}
          </li>
        ))}
      </ol>
    );
  }
  return (
    <p>
      <strong className="font-semibold text-plum-800">{block.label}</strong> {linkify(block.text)}
    </p>
  );
}

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero eyebrow="Your privacy matters" title="Privacy Policy" subtitle={`Last updated on ${policyLastUpdated}`} />

      <section className="bg-gradient-to-b from-cream to-white py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-14">
          {/* Table of contents */}
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <nav aria-label="Contents" className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-brand-100">
              <p className="text-xs font-semibold tracking-[0.2em] text-brand-600 uppercase">Contents</p>
              <ol className="mt-4 space-y-1 text-sm">
                {policySections.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="flex gap-2 rounded-lg px-2 py-1.5 text-plum-800 transition hover:bg-brand-50 hover:text-brand-600"
                    >
                      <span className="w-5 shrink-0 text-brand-600 tabular-nums">{i + 1}.</span>
                      {s.title}
                    </a>
                  </li>
                ))}
                <li>
                  <a
                    href="#grievance-officer"
                    className="flex gap-2 rounded-lg px-2 py-1.5 text-plum-800 transition hover:bg-brand-50 hover:text-brand-600"
                  >
                    <span className="w-5 shrink-0" />
                    Grievance Officer
                  </a>
                </li>
              </ol>
            </nav>
          </aside>

          {/* Policy text */}
          <article className="min-w-0 rounded-3xl bg-white p-6 text-[15.5px] leading-relaxed text-muted shadow-sm ring-1 ring-brand-100 sm:p-10 lg:p-12">
            <div className="space-y-4 border-b border-brand-100 pb-8 text-ink">
              {policyIntro.map((b, i) => (
                <Block key={i} block={b} />
              ))}
            </div>

            {policySections.map((s, i) => (
              <section key={s.id} id={s.id} aria-labelledby={`${s.id}-title`} className="scroll-mt-32 pt-10">
                <h2 id={`${s.id}-title`} className="flex items-baseline gap-3 font-serif text-2xl font-bold text-plum-800">
                  <span className="text-lg text-brand-600 tabular-nums">{i + 1}.</span>
                  {s.title}
                </h2>
                <div className="mt-4 space-y-4">
                  {s.blocks.map((b, bi) => (
                    <Block key={bi} block={b} />
                  ))}
                </div>
              </section>
            ))}

            <section
              id="grievance-officer"
              aria-labelledby="grievance-title"
              className="mt-10 scroll-mt-32 rounded-2xl bg-blush/70 p-6 ring-1 ring-brand-100 sm:p-8"
            >
              <p className="text-xs font-semibold tracking-[0.2em] text-brand-600 uppercase">Grievance Officer</p>
              <h2 id="grievance-title" className="mt-2 font-serif text-xl font-bold text-plum-800">
                {grievanceOfficer.name}
              </h2>
              <ul className="mt-5 grid gap-4 text-ink sm:grid-cols-2">
                <li className="flex gap-3">
                  <PinIcon className="mt-1 size-4 shrink-0 text-brand-600" />
                  <address className="not-italic">
                    {grievanceOfficer.address.map((l) => (
                      <span key={l} className="block">
                        {l}
                      </span>
                    ))}
                  </address>
                </li>
                <li className="space-y-3">
                  <a href={grievanceOfficer.phone.href} className="flex gap-3 hover:text-brand-600">
                    <PhoneIcon className="mt-1 size-4 shrink-0 text-brand-600" />
                    {grievanceOfficer.phone.label}
                  </a>
                  <a href={`mailto:${grievanceOfficer.email}`} className="flex gap-3 break-all hover:text-brand-600">
                    <MailIcon className="mt-1 size-4 shrink-0 text-brand-600" />
                    {grievanceOfficer.email}
                  </a>
                  <p className="pl-7 text-sm text-muted">{grievanceOfficer.hours}</p>
                </li>
              </ul>
            </section>
          </article>
        </div>
      </section>
    </>
  );
}
