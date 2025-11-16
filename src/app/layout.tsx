import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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

export const metadata: Metadata = {
  title: "Aman Digital - Perlindungan Digital untuk Keluarga Indonesia",
  description: "Platform perlindungan digital khusus untuk orang tua Indonesia. Edukasi keamanan digital, pencegahan penipuan online, dan panduan praktis melindungi data pribadi.",
  keywords: ["aman digital", "keamanan digital", "penipuan online", "orang tua", "indonesia", "cyber security", "perlindungan data"],
  authors: [{ name: "Aman Digital Team" }],
  formatDetection: {
    telephone: false,
    date: false,
    email: false,
    address: false,
  },
  icons: {
    icon: "/logo.svg",
  },
  openGraph: {
    title: "Aman Digital - Perlindungan Digital untuk Keluarga Indonesia",
    description: "Platform perlindungan digital khusus untuk orang tua Indonesia",
    url: "https://amandigital.com",
    siteName: "Aman Digital",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aman Digital",
    description: "Perlindungan Digital untuk Keluarga Indonesia",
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
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
        suppressHydrationWarning
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
