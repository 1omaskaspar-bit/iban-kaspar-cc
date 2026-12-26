import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Script from "next/script";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "IBAN-Rechner",
  description: "IBAN aus Bankleitzahl und Kontonummer berechnen",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="de"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}<Script src="https://stats.kaspar.cc/s.js" data-website-id="7a6d5279-e0d7-4b09-acc5-0e46499b7f93" data-domains="iban.kaspar.cc" data-do-not-track="true" strategy="afterInteractive" /></body>
    </html>
  );
}
