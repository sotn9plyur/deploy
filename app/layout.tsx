import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Andrew from "./Andrew/page";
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
  title: "Андрей",
  description: "Это страница Андрея",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      > <Andrew />
        {children}
      </body>
    </html>
  );
}
