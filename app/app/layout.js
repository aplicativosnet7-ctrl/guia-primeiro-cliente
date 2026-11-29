import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import CookieConsent from "./components/CookieConsent";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Guia Gratuito | Do Zero ao Primeiro Cliente",
  description:
    "Aprenda os primeiros passos para conquistar seu primeiro cliente e começar no marketing digital para negócios locais.",
};

export default function RootLayout({ children }) {
  return (
<html
lang="pt-BR" className={`${geistSans.variable} ${geistMono.variable}`}
>
<body>
  {children}
  <CookieConsent />
</body>
    </html>
  );
}
