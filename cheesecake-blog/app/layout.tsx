import type { Metadata } from "next";
import { Playfair_Display, Lato } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";

const playfair = Playfair_Display({
  subsets: ["latin"],
  style: ['normal', 'italic'],
  variable: '--font-playfair'
});

const lato = Lato({
  weight: ['300', '400', '700'],
  subsets: ["latin"],
  variable: '--font-lato'
});

export const metadata: Metadata = {
  title: "The Cheesecake Diaries",
  description: "A dark, moody, and candlelit obsession with cheesecake.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${playfair.variable} ${lato.variable} min-h-screen flex flex-col`}>
        <Navbar />
        <main className="w-full flex-grow">
          {children}
        </main>
      </body>
    </html>
  );
}
