import type { Metadata } from "next";
import { Geist, Playfair_Display } from "next/font/google";
import { RouteAwareThemeProvider } from "@/components/route-aware-theme-provider";
import { PersistentCatalogSync } from "@/components/persistent-catalog-sync";
import "./globals.css";

const defaultUrl = process.env.VERCEL_URL
  ? `https://${process.env.VERCEL_URL}`
  : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(defaultUrl),
  title: "CRAFTS — Event Decorations & Celebration Styling",
  description:
    "Elegant birthday decorations, wedding welcome boards, floral table styling, baby shower setups, and personalized celebration details.",
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  display: "swap",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  display: "swap",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${playfair.variable} font-sans antialiased`}
      >
        <RouteAwareThemeProvider>
          <PersistentCatalogSync />
          {children}
        </RouteAwareThemeProvider>
      </body>
    </html>
  );
}
