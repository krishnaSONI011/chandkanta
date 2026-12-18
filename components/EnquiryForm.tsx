"use client";

import type { FormEvent } from "react";
import { site } from "@/lib/site";
import { WhatsAppIcon } from "./icons";

const field =
  "mt-1.5 block w-full rounded-xl border border-brand-200 bg-white px-4 py-3 text-ink placeholder:text-muted/60 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/20 focus:outline-none";

/**
 * There's no backend yet, so the enquiry opens WhatsApp with the details
 * pre-filled; the visitor only has to press send.
 */
export default function EnquiryForm() {
  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "").trim();

    const lines = [
      "Hello Chandrakanta Girls' PG, I'd like to enquire about a stay.",
      "",
      `Name: ${get("name")}`,
      `Phone: ${get("phone")}`,
      `I am a: ${get("type")}`,
      get("moveIn") ? `Planned move-in: ${get("moveIn")}` : null,
      get("message") ? `Message: ${get("message")}` : null,
    ].filter((l) => l !== null);

    const url = `${site.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form onSubmit={onSubmit} className="grid gap-5 sm:grid-cols-2">
      <label className="block text-sm font-medium text-plum-800">
        Your name *
        <input name="name" required autoComplete="name" className={field} placeholder="Full name" />
      </label>
      <label className="block text-sm font-medium text-plum-800">
        Phone number *
        <input
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          inputMode="tel"
          pattern="[0-9+\-\s]{10,15}"
          title="Enter a valid phone number"
          className={field}
          placeholder="+91 98XXX XXXXX"
        />
      </label>
      <label className="block text-sm font-medium text-plum-800">
        I am a
        <select name="type" className={field} defaultValue="Student">
          <option>Student</option>
          <option>Working professional</option>
          <option>Parent / Guardian</option>
        </select>
      </label>
      <label className="block text-sm font-medium text-plum-800">
        Planned move-in
        <input name="moveIn" type="month" className={field} />
      </label>
      <label className="block text-sm font-medium text-plum-800 sm:col-span-2">
        Message
        <textarea
          name="message"
          rows={4}
          className={field}
          placeholder="Room type, sharing preference, questions about food or facilities…"
        />
      </label>
      <div className="flex flex-col items-start gap-3 sm:col-span-2 sm:flex-row sm:items-center">
        <button
          type="submit"
          className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 font-semibold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700"
        >
          <WhatsAppIcon className="size-5" />
          Send enquiry on WhatsApp
        </button>
        <p className="text-sm text-muted">Opens WhatsApp with your details filled in.</p>
      </div>
    </form>
  );
}
