import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Footer from "@/components/layout/Footer/Footer";
import Navbar from "@/components/layout/Navbar/Navbar";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://santiago-fares-porfolio.vercel.app";
const siteTitle = "Santiago Fares | Nutricionista Deportivo";
const siteDescription = "Nutrición deportiva personalizada para mejorar rendimiento, composición corporal y hábitos sostenibles.";
const siteImage = "/santiFares.png";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: siteTitle,
    template: "%s | Santiago Fares",
  },
  description: siteDescription,
  applicationName: "Santiago Fares",
  keywords: [
    "nutricionista deportivo",
    "nutricion deportiva",
    "plan alimentario",
    "rendimiento deportivo",
    "nutricionista online",
    "Santiago Fares",
  ],
  authors: [{ name: "Santiago Fares" }],
  creator: "Santiago Fares",
  publisher: "Santiago Fares",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "es_AR",
    url: siteUrl,
    title: siteTitle,
    description: siteDescription,
    siteName: "Santiago Fares",
    images: [
      {
        url: siteImage,
        width: 1200,
        height: 630,
        alt: "Santiago Fares, nutricionista deportivo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
    images: [siteImage],
  },
  icons: {
    icon: siteImage,
    shortcut: siteImage,
    apple: siteImage,
  },
  category: "health",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`${inter.variable} ${spaceGrotesk.variable}`}>
      <body suppressHydrationWarning>
        <Navbar />
        {children}
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
