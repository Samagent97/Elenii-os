import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Elenii OS",
  description: "AI-powered institutional operating system for Project Elenii LTD"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
