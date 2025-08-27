import type { Metadata } from "next";
import { Roboto } from "next/font/google";
import localFont from "next/font/local";
import "./globals.css";

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
});

const bebasNeue = localFont({
  src: '../../public/fonts/BebasNeue-Regular.ttf',
  variable: '--font-bebas-neue',
});

export const metadata: Metadata = {
  title: "Lorenzo Morelli - Frontend Engineer",
  description: "Portfolio of Lorenzo Morelli - Frontend Engineer with experience in React, Next.js and modern web development",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${roboto.variable} ${bebasNeue.variable} antialiased !font-roboto`}
      >
        {children}
      </body>
    </html>
  );
}
