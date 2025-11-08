import type React from "react";
import type { Metadata } from "next";
import { Inter, Geist_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-mono" });

export const metadata: Metadata = {
  title: "QRStudio Pro - Enterprise QR Code Generator",
  description: "The Enterprise-Grade QR Code Platform for Modern Businesses",
  generator: "v0.app",
  icons: {
    icon: [
      { url: "/favicon.gif", type: "image/gif" }, // ✅ Your animated favicon
      { url: "/favicon.gif", type: "image/gif" },
      { url: "/favicon.gif", type: "image/gif" },
    ],
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.variable} ${geistMono.variable} font-sans antialiased`}
      >
        {children}
        <Analytics />
      </body>
    </html>
  );
}
