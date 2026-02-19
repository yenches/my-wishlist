import type { Metadata } from "next";
import { Manrope } from "next/font/google";
import { Toaster } from "sonner";
import { BackgroundEffects } from "@/components/BackgroundEffects";
import "./globals.css";

const manrope = Manrope({ subsets: ["latin", "cyrillic"] });

export const metadata: Metadata = {
  title: "My Wishlist",
  description: "A simple wishlist app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${manrope.className} antialiased`} suppressHydrationWarning>
        <BackgroundEffects />
        {children}
        <Toaster theme="dark" position="top-right" />
      </body>
    </html>
  );
}
