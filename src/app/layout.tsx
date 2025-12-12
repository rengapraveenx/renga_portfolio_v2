import clsx from "clsx";
import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const outfit = Outfit({ subsets: ["latin"], variable: "--font-outfit" });

export const metadata: Metadata = {
  title: "Renga Praveen | Flutter Developer",
  description: "Portfolio of Renga Praveen, a passionate Flutter Developer building seamless mobile experiences.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={clsx(inter.variable, outfit.variable, "bg-background text-foreground antialiased")}>
        {children}
      </body>
    </html>
  );
}
