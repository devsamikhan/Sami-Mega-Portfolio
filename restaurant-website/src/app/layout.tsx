import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "La Maison Dorée | Fine Dining Restaurant",
  description:
    "Experience culinary excellence at La Maison Dorée. Discover our exquisite menu crafted by world-class chefs, reserve your table, and enjoy an unforgettable dining experience.",
  keywords: [
    "La Maison Dorée",
    "fine dining",
    "restaurant",
    "gourmet",
    "French cuisine",
    "reservations",
    "private dining",
  ],
  authors: [{ name: "La Maison Dorée" }],
  openGraph: {
    title: "La Maison Dorée | Fine Dining Restaurant",
    description:
      "Experience culinary excellence at La Maison Dorée. Reserve your table today.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfair.variable} antialiased bg-background text-foreground`}
        suppressHydrationWarning
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
