import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Bricolage_Grotesque, Inter } from "next/font/google";
import { MotionProvider } from "@/components/shared/MotionProvider";
import { ThemeProvider } from "@/components/shared/ThemeProvider";
import { HOMEPAGE_META } from "@/data/homepage";
import "./globals.css";

const bricolageGrotesque = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-bricolage-grotesque",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${HOMEPAGE_META.brandName} — ${HOMEPAGE_META.tagline}`,
  description:
    "Paris Media Lab blends bold technology with creative media to build experiences that spark change and forge genuine connections.",
  icons: {
    icon: "/images/pml-monogram.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolageGrotesque.variable} ${inter.variable}`}
    >
      <body>
        <ThemeProvider>
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
