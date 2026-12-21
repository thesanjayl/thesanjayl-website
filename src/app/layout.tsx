import type { Metadata, Viewport } from "next";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { Host_Grotesk } from "next/font/google";
import Script from "next/script";

const hostGrotesk = Host_Grotesk({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-host-grotesk",
});

export const metadata: Metadata = {
  title: {
    default: "Sanjay L — Digital Marketing & Software Development",
    template: "%s — Sanjay L",
  },
  description:
    "Personal website of Sanjay L — bridging performance digital marketing, growth strategy, and modern software engineering.",
  keywords: [
    "Sanjay L",
    "thesanjayl",
    "Digital Marketing",
    "Software Development",
    "Growth Engineering",
    "Full-Stack Developer",
    "Next.js",
  ],
  authors: [{ name: "Sanjay L", url: "https://thesanjayl.com" }],
  creator: "Sanjay L",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Sanjay L — Digital Marketing & Software Development",
    description:
      "Bridging performance digital marketing, growth systems, and clean software architecture.",
    siteName: "Sanjay L",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanjay L — Digital Marketing & Software Development",
    description:
      "Bridging performance digital marketing, growth systems, and clean software architecture.",
    creator: "@thesanjayl",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbfbfa" },
    { media: "(prefers-color-scheme: dark)", color: "#111113" },
  ],
  width: "device-width",
  initialScale: 1,
};

const themeInitScript = `
(function() {
  try {
    var stored = localStorage.getItem('thesanjayl-theme');
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (stored === 'dark' || (!stored && prefersDark)) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${hostGrotesk.variable} font-sans`}
    >
      <head>
        <Script
          id="theme-init"
          strategy="beforeInteractive"
        >
          {themeInitScript}
        </Script>
      </head>
      <body className="min-h-screen bg-background text-foreground">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-md focus:bg-foreground focus:px-4 focus:py-2 focus:text-xs focus:font-mono focus:uppercase focus:tracking-widest focus:text-background"
        >
          Skip to content
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
