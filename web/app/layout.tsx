import type { Metadata } from "next";
import { Fredoka, Geist } from "next/font/google";
import "./globals.css";

const judul = Fredoka({ variable: "--font-judul", subsets: ["latin"] });

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "EggCheck",
  description: "Foto satu tray, lihat hasilnya",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${geistSans.variable} ${judul.variable} h-full antialiased`}>
      <body className="min-h-full">{children}</body>
    </html>
  );
}
