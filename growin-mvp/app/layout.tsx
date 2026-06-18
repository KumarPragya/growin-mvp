import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GrowIn — Build. Connect. Share. Grow.",
  description: "The fresher's platform to build real experience and get hired.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans">{children}</body>
    </html>
  );
}
