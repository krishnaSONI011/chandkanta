import type { Metadata } from "next";
import CtaBand from "@/components/CtaBand";
import GalleryGrid from "@/components/GalleryGrid";
import PageHero from "@/components/PageHero";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Photos of Chandrakanta Girls' PG, Vijay Nagar, Indore – rooms, kitchen, dining area, food, washrooms, CCTV, security and secured parking.",
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        eyebrow="Glimpses of home"
        title="Gallery"
        subtitle="Take a look around – rooms, kitchen, dining, food, security and more."
      />
      <section className="bg-gradient-to-b from-cream to-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <GalleryGrid />
        </div>
      </section>
      <CtaBand />
    </>
  );
}
