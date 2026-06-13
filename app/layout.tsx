import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pure Taste",
  description: "A vibrant product landing page for organic wellness drinks."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
