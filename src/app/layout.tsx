import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Cool Day HVAC Technology",
  description:
    "Premier importer and supplier of industrial HVAC, cold room, and refrigeration solutions in Ethiopia.",
  verification: {
    google: "HzGDndtjzsQI8uab_lcuvPgZCNZcaBe0aFxcDmarnpU",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
