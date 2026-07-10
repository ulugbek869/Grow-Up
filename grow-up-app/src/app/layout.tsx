import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "cyrillic"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Grow Up — AI Ta'lim Platformasi",
  description:
    "O'quvchi, O'qituvchi, Ota-Ona va Adminlarni yagona platformada birlashtiruvchi zamonaviy AI ta'lim ekotizimi",
  keywords: ["ta'lim", "education", "AI", "o'zbek", "grow up", "maktab"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="uz" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
