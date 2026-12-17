import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import { restaurant } from "@/content";
import "./globals.css";

const display = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const sans = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: restaurant.pageTitle,
  description: restaurant.pageDescription,
  openGraph: {
    title: restaurant.pageTitle,
    description: restaurant.pageDescription,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable}`}>
      <body className="bg-cream font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
