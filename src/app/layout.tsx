import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cool Day HVAC Technology | Addis Ababa",
  description: "Premier importer of cold rooms, commercial ACs, compressors, and refrigerant gases in Ethiopia.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
