import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "AI Pulse - Trending AI News & Research",
  description: "Aggregating the latest AI papers, models, and news from Arxiv, Hugging Face, and top tech blogs.",
  icons: {
    icon: '/logo.png',
    shortcut: '/logo.png',
    apple: '/logo.png',
  },
  // Emits <link rel="alternate" type="application/rss+xml" href="/feed.xml">.
  // This is how feed readers — and anything else consuming the site — discover
  // the feed without being told its address.
  alternates: {
    types: {
      'application/rss+xml': [
        { url: '/feed.xml', title: 'AI Pulse - Trending AI News & Research' },
      ],
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
