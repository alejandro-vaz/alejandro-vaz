import type { Metadata } from "next";
import { Space_Grotesk } from "next/font/google";
import BubbleBackground from "./bubble-background";
import SiteNav from "./site-nav";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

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
    <html lang="en" className={spaceGrotesk.variable}>
      <body>
        <BubbleBackground />
        <SiteNav />
        {children}
      </body>
    </html>
  );
}
