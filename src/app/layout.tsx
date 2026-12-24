import type { Metadata } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import { site } from "@/config/site";
import "./globals.css";

const inter = localFont({
  src: [
    { path: "./fonts/Inter_400Regular.ttf", weight: "400" },
    { path: "./fonts/Inter_700Bold.ttf", weight: "700" },
  ],
  variable: "--font-inter",
  display: "swap",
});

const barlow = localFont({
  src: "./fonts/BarlowCondensed_700Bold.ttf",
  weight: "700",
  variable: "--font-barlow",
  display: "swap",
});

export const metadata: Metadata = {
  title: { default: site.name, template: `%s | ${site.name}` },
  description: site.description,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="es" className={`${inter.variable} ${barlow.variable}`}><body>{children}</body></html>;
}
