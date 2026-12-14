import type { Metadata } from "next";
import { Assistant, Cormorant_Garamond, Frank_Ruhl_Libre } from "next/font/google";
import "./globals.css";

const assistant = Assistant({
  variable: "--font-body",
  subsets: ["hebrew", "latin"],
});

const frankRuhl = Frank_Ruhl_Libre({
  variable: "--font-heading-he",
  subsets: ["hebrew", "latin"],
});

const cormorant = Cormorant_Garamond({
  variable: "--font-heading-en",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "MASTEWAL",
  description: " פאות בהתאמה אישית והזמנה בוואטסאפ",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="he" dir="rtl" className={`${assistant.variable} ${frankRuhl.variable} ${cormorant.variable}`}>
      <body>{children}</body>
    </html>
  );
}
