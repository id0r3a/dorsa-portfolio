import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Dorsa Moradi | Full Stack Developer",
    template: "%s | Dorsa Moradi",
  },
  description:
    "Full Stack Developer specializing in .NET, C#, ASP.NET Core, React and TypeScript. Based in Stockholm, Sweden. Open to Full Stack, Backend and .NET Developer roles.",
  keywords: [
    "Dorsa Moradi",
    "Full Stack Developer",
    ".NET Developer",
    "React Developer",
    "ASP.NET Core",
    "C#",
    "TypeScript",
    "Stockholm",
    "Sweden",
    "Software Developer",
    "Backend Developer",
  ],
  authors: [{ name: "Dorsa Moradi", url: "https://github.com/dorsa-moradi" }],
  creator: "Dorsa Moradi",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Dorsa Moradi | Full Stack Developer",
    description:
      "Full Stack Developer specializing in .NET, C#, ASP.NET Core, React and TypeScript. Based in Stockholm, Sweden.",
    siteName: "Dorsa Moradi Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Dorsa Moradi | Full Stack Developer",
    description:
      "Full Stack Developer specializing in .NET, C#, ASP.NET Core, React and TypeScript.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#07090f",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable}`}
    >
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
