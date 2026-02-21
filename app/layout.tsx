import type { Metadata } from "next";
import { Geist, Geist_Mono, Ms_Madi } from "next/font/google";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";

const msMadi = Ms_Madi({
  variable: "--font-ms-madi",
  weight: "400",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Ali | Али",
  description: "Frontend Developer, Open Source Enthusiast",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${msMadi.variable} antialiased`}
      >
        <Analytics />
        {children}
      </body>
    </html>
  );
}
