type Props = {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  tone?: "light" | "dark";
  className?: string;
};

/** Script eyebrow + serif title + the gold ornament line from the logo. */
export default function SectionHeading({ eyebrow, title, subtitle, tone = "dark", className = "" }: Props) {
  const dark = tone === "dark";
  return (
    <div className={`mx-auto max-w-2xl text-center ${className}`}>
      {eyebrow && (
        <p className={`font-script text-3xl leading-none sm:text-4xl ${dark ? "text-brand-600" : "text-gold-200"}`}>
          {eyebrow}
        </p>
      )}
      <h2
        className={`mt-2 font-serif text-3xl font-bold tracking-tight sm:text-4xl ${dark ? "text-plum-800" : "text-white"}`}
      >
        {title}
      </h2>
      <div className="mt-4 flex items-center justify-center gap-3" aria-hidden="true">
        <span className="h-px w-14 bg-gradient-to-r from-transparent to-gold-500" />
        <span className="size-2 rotate-45 bg-gold-500" />
        <span className="h-px w-14 bg-gradient-to-l from-transparent to-gold-500" />
      </div>
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed ${dark ? "text-muted" : "text-white/85"}`}>{subtitle}</p>
      )}
    </div>
  );
}
