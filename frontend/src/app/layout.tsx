import type { Metadata } from "next";
import { Inter, Noto_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const notoLabels = Noto_Sans({
  variable: "--font-noto",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "AgriSinyal | Tanam Tepat, Untung Berlipat",
  description: "Digital platform for farmers to solve blind planting and price asymmetry.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body
        className={`${inter.variable} ${notoLabels.variable} antialiased bg-white`}
      >
        <Navbar />
        <main className="min-h-screen w-full">
          {children}
        </main>
      </body>
    </html>
  );
}
