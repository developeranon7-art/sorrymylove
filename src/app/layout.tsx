import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "I'm Sorry, My Love",
  description: "A heartfelt apology from the bottom of my heart",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-rose-50 text-gray-800">{children}</body>
    </html>
  );
}
