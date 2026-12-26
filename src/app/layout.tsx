import type { Metadata } from "next";
import { Barlow_Condensed, Geist } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const barlowCondensed = Barlow_Condensed({
  variable: "--font-barlow-condensed",
  subsets: ["latin"],
  weight: "700",
});

export const metadata: Metadata = {
  title: "DevOps Concepts",
  description:
    "A practice project for learning DevOps: Git, Docker, Jenkins and AWS.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${barlowCondensed.variable}`}
    >
      <body className="bg-sea font-sans text-ink antialiased">{children}</body>
    </html>
  );
}
