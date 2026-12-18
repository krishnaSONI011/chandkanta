import type { Metadata } from "next";
import { Great_Vibes, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import TopBar from "@/components/TopBar";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://chandrakantagirlspg.in"),
  title: {
    default: "Chandrakanta Girls' PG | Premium Girls' PG & Hostel in Vijay Nagar, Indore",
    template: "%s | Chandrakanta Girls' PG",
  },
  description:
    "Chandrakanta is a premium, highly secured and fully furnished girls' PG / hostel in Vijay Nagar, Indore. Home-cooked food, 24×7 security, housekeeping and all modern amenities since 2011.",
  openGraph: {
    title: "Chandrakanta Girls' PG, Vijay Nagar, Indore",
    description:
      "Premium residential accommodation for girls – safe, comfortable and homely, since 2011.",
    images: ["/images/banner-1.webp"],
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${greatVibes.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-sans">
        <TopBar />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
