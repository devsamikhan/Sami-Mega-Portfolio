import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "next-themes";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Alex Chen | Creative Developer Portfolio",
  description: "Creative developer specializing in 3D web experiences, interactive design, and immersive digital products. Building at the intersection of design and technology.",
  keywords: ["creative developer", "3D web", "Three.js", "portfolio", "interactive", "WebGL", "React", "Next.js", "frontend developer"],
  authors: [{ name: "Alex Chen" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Alex Chen | Creative Developer Portfolio",
    description: "Building immersive digital experiences at the intersection of design and technology.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Alex Chen | Creative Developer Portfolio",
    description: "Building immersive digital experiences at the intersection of design and technology.",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
