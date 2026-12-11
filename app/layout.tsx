import type { Metadata } from "next";
import SiteNav from "./site-nav";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alejandro Vaz",
  description: "",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-theme="dark">
      <body>
        <SiteNav />
        {children}
      </body>
    </html>
  );
}
