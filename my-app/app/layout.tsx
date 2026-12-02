import type { Metadata } from "next";
import localFont from "next/font/local";
import { SiteHeader } from "./site-header";
import "./globals.css";

const inter = localFont({
  src: "./fonts/inter-variable.woff2",
  weight: "100 900",
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Konnex PH | Create, connect, collaborate",
  description: "Meet Konnex PH, an Antipolo creative and community group bringing people together through live events, film, and outreach.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} antialiased`}>
      <body className="bg-white font-sans text-stone-900">
        <SiteHeader />
        {children}
      </body>
    </html>
  );
}
