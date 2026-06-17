import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { FloatingActions } from "@/components/FloatingActions";
import { LoadingScreen } from "@/components/LoadingScreen";
import { cn } from "@/lib/utils";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Saktimax Energy | Premium Lithium LiFePO4 Batteries in India",
  description:
    "Saktimax Energy manufactures premium LiFePO4 lithium batteries for EV Scooty, E-Rickshaw, Home Inverter, and Solar — 48V, 60V, 72V. Based in Amroha, UP. Ek Charge Pura Bharosa.",
  keywords: [
    "lithium battery India",
    "LiFePO4 battery",
    "EV scooty battery",
    "e-rickshaw lithium battery",
    "solar battery UP",
    "Saktimax Energy",
    "60V 30Ah battery",
    "inverter lithium battery",
  ],
  openGraph: {
    title: "Saktimax Energy — Ek Charge, Pura Bharosa",
    description:
      "Premium LiFePO4 lithium batteries for EVs, E-Rickshaws, Inverters and Solar in India.",
    url: "https://Saktimax.energy",
    siteName: "Saktimax Energy",
    locale: "en_IN",
    type: "website",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  alternates: { canonical: "https://Saktimax.energy" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={cn(
          inter.variable,
          spaceGrotesk.variable,
          "min-h-screen bg-background font-sans antialiased",
        )}
      >
        <LoadingScreen />
        <div className="relative flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingActions />
        </div>
      </body>
    </html>
  );
}
