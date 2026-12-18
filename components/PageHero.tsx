import Link from "next/link";

type Props = { eyebrow: string; title: string; subtitle?: string };

/** Banner at the top of inner pages, with breadcrumb. */
export default function PageHero({ eyebrow, title, subtitle }: Props) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-600 via-brand-700 to-plum-800 text-white">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -bottom-32 size-[28rem] rounded-full border-[48px] border-white/5" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-20 left-10 size-72 rounded-full bg-gold-400/15 blur-3xl" />
      <div className="relative mx-auto max-w-7xl px-4 py-16 text-center sm:px-6 sm:py-20">
        <p className="font-script text-3xl text-gold-200 sm:text-4xl">{eyebrow}</p>
        <h1 className="mt-2 font-serif text-4xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        <div className="mt-4 flex items-center justify-center gap-3" aria-hidden="true">
          <span className="h-px w-14 bg-gradient-to-r from-transparent to-gold-400" />
          <span className="size-2 rotate-45 bg-gold-400" />
          <span className="h-px w-14 bg-gradient-to-l from-transparent to-gold-400" />
        </div>
        {subtitle && <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-white/85">{subtitle}</p>}
        <nav aria-label="Breadcrumb" className="mt-6 text-sm text-white/75">
          <ol className="inline-flex items-center gap-2">
            <li>
              <Link href="/" className="hover:text-gold-200">
                Home
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="font-medium text-white">
              {title}
            </li>
          </ol>
        </nav>
      </div>
    </section>
  );
}
