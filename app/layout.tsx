import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Paul Gelario — Senior DevOps Engineer",
  description:
    "Senior DevOps Engineer at Macquarie Group with 5+ years automating and operating AWS, Azure, GCP, Linux and Oracle middleware environments.",
  openGraph: {
    title: "Paul Gelario — Senior DevOps Engineer",
    description: "DevOps, cloud automation and production operations.",
    images: ["/profile.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
      <body className="font-sans">{children}</body>
    </html>
  );
}
