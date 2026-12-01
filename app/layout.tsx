import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "JACHO | Janpal Community Healthcare Outreach Organization",
  description: "Bridging the gap between formal health systems and rural communities in the Lake Victoria basin. Where health meets heart.",
  openGraph: {
    title: "JACHO | Janpal Community Healthcare Outreach Organization",
    description: "Bridging the gap between formal health systems and rural communities in the Lake Victoria basin. Where health meets heart.",
    url: "https://jacho.org", // Replace with your actual domain later
    siteName: "JACHO",
    images: [
      {
        url: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200",
        width: 1200,
        height: 630,
        alt: "JACHO Community Healthcare Outreach",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JACHO | Janpal Community Healthcare Outreach Organization",
    description: "Bridging the gap between formal health systems and rural communities in the Lake Victoria basin.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-50 text-gray-800 antialiased`}>
        <Navbar />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}