import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Automation Flow Demo",
  description: "A standalone demo of the Automation Flow component",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
