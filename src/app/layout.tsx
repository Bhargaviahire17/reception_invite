import type { Metadata } from "next";
import { Cormorant_Garamond, Great_Vibes, Poppins, Noto_Serif_Devanagari, Allura } from "next/font/google";
import "./globals.css";
import { invitation } from "@/data/invitation";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  display: "swap",
});

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  display: "swap",
});

const allura = Allura({
  variable: "--font-allura",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const notoDevanagari = Noto_Serif_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  title: invitation.meta.title,
  description: invitation.meta.description,
  icons: {
    icon: "/images/MA.png",
    apple: "/images/MA.png",
  },
  openGraph: {
    title: invitation.meta.title,
    description: invitation.meta.description,
    type: "website",
    locale: "en_IN",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${greatVibes.variable} ${poppins.variable} ${notoDevanagari.variable} ${allura.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
