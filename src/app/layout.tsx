import type { Metadata } from "next";
import "./globals.css";
import { Geist, Geist_Mono } from "next/font/google";
import { AosInit } from "./_components/aos-init";
import React from "react";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Clínica Veterinária em Uberlândia | Lúmine",
  description:
    "Clínica veterinária em Uberlândia/MG. Consultas, exames e cirurgias. Fale com a Lúmine pelo WhatsApp.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt" className="scroll-smooth">
      <head>
    <script async src="https://wa.luminevet.com.br/t.js"></script>
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`}
      >
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-NB7L38LQ"
            height="0"
            width="0"
          ></iframe>
        </noscript>


        {children}
        <AosInit />
      </body>
    </html>
  );
}
