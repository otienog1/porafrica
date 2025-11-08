import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "../globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Por Africa Safaris - Discover East Africa's Hidden Treasures",
  description: "Experience the thundering hooves of the Great Migration, the gentle giants of Rwanda's mountains, and the crystal waters of Zanzibar with Kenya's most experienced bilingual guide.",
};

export default async function LocaleLayout({
  children,
  params
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <html lang={locale}>
      <body className={`${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}