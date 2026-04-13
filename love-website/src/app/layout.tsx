import type { Metadata } from "next";
import { Great_Vibes, Playfair_Display } from "next/font/google";
import "./globals.css";

const greatVibes = Great_Vibes({
  variable: "--font-great-vibes",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

const playfairDisplay = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "To My Love 💕",
  description: "The most important question of my life...",
  icons: {
    icon: "/images/rose.png",
  },
  openGraph: {
    title: "To My Love 💕",
    description: "A love story written in the stars",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth" suppressHydrationWarning>
      <body
        className={`${greatVibes.variable} ${playfairDisplay.variable} antialiased`}
        style={{
          background: "#1a0a0a",
          color: "#ffffff",
        }}
      >
        {children}
      </body>
    </html>
  );
}
