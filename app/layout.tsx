import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "NZMAI Level 6 Portfolio",
  description: "Portfolio showcasing my Level 6 NZMAI full stack development project.",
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