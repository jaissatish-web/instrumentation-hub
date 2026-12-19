import type { Metadata } from "next";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BottomNav from "@/components/BottomNav";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], variable: "--font-space", display: "swap" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: { default: "Smart Instrument Hub — Measure. Control. Commission.", template: "%s – Smart Instrument Hub" },
  description:
    "Smart Instrument Hub — Measure. Control. Commission. Free instrumentation field tools and clear learning by Satish Kumar Jaiswal, Senior/Lead I&C commissioning and maintenance engineer with 15+ years in GCC and Asia: 26 calculators, 21 articles, live simulators.",
  keywords: ["instrumentation", "4-20 mA", "calibration", "loop check", "ICSS", "commissioning", "DCS", "SIS", "I&C"],
  openGraph: {
    title: "Smart Instrument Hub",
    description: "Measure. Control. Commission. 26 free field tools, 21 clear articles and live instrument simulators — built by a working I&C engineer.",
    type: "website",
    siteName: "Smart Instrument Hub",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}>
      <body className="antialiased">
        <Navbar />
        <main className="min-h-screen pt-[72px]">{children}</main>
        <Footer />
        <BottomNav />
      </body>
    </html>
  );
}
