import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import MainHeader from "./Common/header/mainHeader";
import MainNavBar from "./Common/header/MainNavBar";
import Footer from "./Common/footer/Footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "MA Constructions | Building Excellence",
    template: "%s | MA Constructions",
  },
  description:
    "Premier construction company delivering quality homes, commercial spaces, and infrastructure with excellence and integrity since 2010.",
  keywords: [
    "Construction",
    "Real Estate",
    "Building Materials",
    "Chennai",
    "Civil Engineering",
    "Home Builders",
  ],
  icons: {
    icon: "/images/logo.jpg",
    shortcut: "/images/logo.jpg",
    apple: "/images/logo.jpg",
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
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <MainHeader />
        <MainNavBar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
