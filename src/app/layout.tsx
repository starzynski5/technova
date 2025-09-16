import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.scss";
import Navbar from "./components/layouts/Navbar";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pl">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
