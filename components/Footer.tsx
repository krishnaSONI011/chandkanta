import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import {
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  WhatsAppIcon,
  XIcon,
} from "./icons";

const helpLinks = [
  { label: "About", href: "/about" },
  { label: "Gallery", href: "/gallery" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
];

const socials = [
  { label: "Instagram", href: site.social.instagram, Icon: InstagramIcon },
  { label: "Facebook", href: site.social.facebook, Icon: FacebookIcon },
  { label: "X (Twitter)", href: site.social.x, Icon: XIcon },
];

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-plum-900 text-white/80">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-40 size-96 rounded-full bg-brand-600/20 blur-3xl"
      />
      <div className="relative mx-auto grid max-w-7xl gap-12 px-4 pt-16 pb-10 sm:px-6 md:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_1.1fr_0.9fr]">
        <div>
          <Link href="/" className="inline-block rounded-2xl bg-white p-3 shadow-lg">
            <Image src="/logo.webp" alt={site.name} width={1091} height={662} className="h-24 w-auto" />
          </Link>
          <p className="mt-6 text-sm leading-relaxed">{site.description}</p>
        </div>

        <div>
          <h2 className="font-serif text-lg font-semibold text-white">Help &amp; Information</h2>
          <span aria-hidden="true" className="mt-3 block h-0.5 w-10 bg-gold-400" />
          <ul className="mt-5 space-y-3 text-sm">
            {helpLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="transition-colors hover:text-gold-400">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-serif text-lg font-semibold text-white">Get in Touch</h2>
          <span aria-hidden="true" className="mt-3 block h-0.5 w-10 bg-gold-400" />
          <ul className="mt-5 space-y-4 text-sm">
            <li>
              <a href={site.mapUrl} target="_blank" rel="noopener noreferrer" className="flex gap-3 hover:text-gold-400">
                <PinIcon className="mt-0.5 size-4 shrink-0 text-gold-400" />
                <address className="not-italic leading-relaxed">
                  {site.address.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
              </a>
            </li>
            <li className="flex gap-3">
              <PhoneIcon className="mt-0.5 size-4 shrink-0 text-gold-400" />
              <span className="flex flex-col gap-1">
                {site.phones.map((p) => (
                  <a key={p.href} href={p.href} className="hover:text-gold-400">
                    {p.label}
                  </a>
                ))}
              </span>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex gap-3 break-all hover:text-gold-400">
                <MailIcon className="mt-0.5 size-4 shrink-0 text-gold-400" />
                {site.email}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="font-serif text-lg font-semibold text-white">Follow Us</h2>
          <span aria-hidden="true" className="mt-3 block h-0.5 w-10 bg-gold-400" />
          <ul className="mt-5 flex gap-3">
            {socials.map(({ label, href, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="inline-flex size-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-brand-600"
                >
                  <Icon className="size-[18px]" />
                </a>
              </li>
            ))}
          </ul>
          <a
            href={site.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#25d366] px-5 py-2.5 text-sm font-semibold text-white transition hover:brightness-110"
          >
            <WhatsAppIcon className="size-4" />
            WhatsApp us
          </a>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-white/60 sm:flex-row sm:px-6">
          <p>© 2026 Chandrakanta Girls&apos; PG. All rights reserved.</p>
          <p>Premium Residential Accommodation · Since 2011</p>
        </div>
      </div>
    </footer>
  );
}
