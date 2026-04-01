import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import { Analytics } from "@vercel/analytics/next"
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "RehabX AI — India's First AI Physiotherapy Advisor",
  description: "RehabX AI Assistant - Your partner in physiotherapy and rehabilitation. Co-powered by Physio AI.",
  icons: {
    icon: "/rehabx-logo.jpeg",
    apple: "/rehabx-logo.jpeg",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${dmSans.variable} font-sans antialiased text-navy-blue bg-white selection:bg-electric-blue/10 selection:text-electric-blue`}>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
