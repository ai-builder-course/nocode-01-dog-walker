import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Marlow Bindery",
  description: "Hand-bound notebooks and book repairs in Leeds.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-look="clay" style={{ "--accent": "#2f5d62" } as React.CSSProperties}>
      <body>{children}</body>
    </html>
  );
}
