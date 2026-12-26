import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Space_Grotesk } from "next/font/google";
import Ambient from "./components/ambient";
import Navbar from "./components/navbar";
import Newsletter from "./components/newsletter";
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
                <Ambient />
                <Navbar />
                {children}
                <Newsletter />
                <Analytics />
            </body>
        </html>
    );
}
