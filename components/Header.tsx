"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLeft, navRight, site } from "@/lib/site";
import { CloseIcon, MenuIcon, PhoneIcon } from "./icons";

function NavLink({ href, label, active }: { href: string; label: string; active: boolean }) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`relative py-2 text-[15px] font-medium tracking-wide transition-colors after:absolute after:inset-x-0 after:-bottom-0.5 after:mx-auto after:h-0.5 after:rounded-full after:bg-brand-600 after:transition-all ${
        active
          ? "text-brand-600 after:w-full"
          : "text-plum-800 after:w-0 hover:text-brand-600 hover:after:w-full"
      }`}
    >
      {label}
    </Link>
  );
}

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const logo = (
    <Link href="/" aria-label={`${site.name} – Home`} className="shrink-0" onClick={() => setOpen(false)}>
      <Image
        src="/logo.webp"
        alt={site.name}
        width={1091}
        height={662}
        preload
        className="h-16 w-auto lg:h-20"
      />
    </Link>
  );

  return (
    <header className="sticky top-0 z-40 border-b border-brand-100 bg-white/95 shadow-[0_6px_24px_-12px_rgba(82,21,69,0.25)] backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6">
        {/* Desktop: links split around the centered logo, like the original site */}
        <ul className="hidden flex-1 items-center justify-end gap-10 pr-12 lg:flex">
          {navLeft.map((l) => (
            <li key={l.href}>
              <NavLink {...l} active={pathname === l.href} />
            </li>
          ))}
        </ul>
        {logo}
        <ul className="hidden flex-1 items-center gap-10 pl-12 lg:flex">
          {navRight.map((l) => (
            <li key={l.href}>
              <NavLink {...l} active={pathname === l.href} />
            </li>
          ))}
        </ul>

        {/* Mobile */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={site.phones[0].href}
            className="inline-flex size-11 items-center justify-center rounded-full bg-brand-50 text-brand-600"
            aria-label="Call us"
          >
            <PhoneIcon className="size-5" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            className="inline-flex size-11 items-center justify-center rounded-full bg-brand-600 text-white"
          >
            {open ? <CloseIcon className="size-5" /> : <MenuIcon className="size-5" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-brand-100 bg-white lg:hidden"
      >
        <ul className="mx-auto flex max-w-7xl flex-col px-4 py-3 sm:px-6">
          {[...navLeft, ...navRight].map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                aria-current={pathname === l.href ? "page" : undefined}
                className={`block rounded-lg px-3 py-3 text-base font-medium ${
                  pathname === l.href ? "bg-brand-50 text-brand-600" : "text-plum-800 hover:bg-brand-50"
                }`}
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
