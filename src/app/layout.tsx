import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ProLearn Edu | Strategic Learning & Development",
  description:
    "A modern portfolio for ProLearn Edu, an enterprise learning and development partner for workforce transformation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
