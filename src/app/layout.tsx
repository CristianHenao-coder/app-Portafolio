import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Footer from "@/components/footer/footer";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
      
        // antialiased → mejora la suavidad del texto (mejor renderizado de fuentes)
      >
        {children}
         <Footer />
      </body>
    </html>
  );
}