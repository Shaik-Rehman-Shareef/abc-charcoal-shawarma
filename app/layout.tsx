import type { Metadata } from "next";
import { Fraunces, Inter, Noto_Serif_Telugu } from "next/font/google";
import SmoothScroll from "@/components/SmoothScroll";
import "./globals.css";

const serif = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  axes: ["opsz", "SOFT"],
  display: "swap",
});
const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});
const telugu = Noto_Serif_Telugu({
  subsets: ["telugu"],
  variable: "--font-telugu",
  weight: ["400", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ABC Charcoal Shawarma — Sainikpuri",
  description:
    "A women-owned shawarma kitchen in Sainikpuri, slow-grilling marinated chicken over real charcoal.",
  openGraph: {
    title: "ABC Charcoal Shawarma",
    description: "Charcoal-grilled. Hand-rolled. Sainikpuri's own.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${serif.variable} ${sans.variable} ${telugu.variable}`}
    >
      <body className="font-sans bg-cream text-char grain">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
