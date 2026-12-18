import { site } from "@/lib/site";
import {
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  XIcon,
} from "./icons";

export default function TopBar() {
  return (
    <div className="bg-plum-900 text-[13px] text-white/85">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-2 sm:px-6">
        <div className="flex items-center gap-5">
          <a
            href={site.phones[0].href}
            className="inline-flex items-center gap-1.5 transition-colors hover:text-gold-400"
          >
            <PhoneIcon className="size-3.5 text-gold-400" />
            {site.phones[0].label}
          </a>
          <a
            href={`mailto:${site.email}`}
            className="hidden items-center gap-1.5 transition-colors hover:text-gold-400 md:inline-flex"
          >
            <MailIcon className="size-3.5 text-gold-400" />
            {site.email}
          </a>
          <span className="hidden items-center gap-1.5 lg:inline-flex">
            <PinIcon className="size-3.5 text-gold-400" />
            Vijay Nagar, Indore
          </span>
        </div>
        <div className="flex items-center gap-3">
          <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="transition-colors hover:text-gold-400">
            <InstagramIcon className="size-4" />
          </a>
          <a href={site.social.facebook} target="_blank" rel="noopener noreferrer" aria-label="Facebook" className="transition-colors hover:text-gold-400">
            <FacebookIcon className="size-4" />
          </a>
          <a href={site.social.x} target="_blank" rel="noopener noreferrer" aria-label="X (Twitter)" className="transition-colors hover:text-gold-400">
            <XIcon className="size-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
