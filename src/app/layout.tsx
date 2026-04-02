import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Thai AI Document Intelligence | API Playground",
  description: "Extract structured data from Thai ID cards, receipts, and invoices with high precision.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="th">
      <body>
        <div className="glass-bg"></div>
        {children}
      </body>
    </html>
  );
}
