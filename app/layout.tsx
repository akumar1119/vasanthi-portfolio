import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import type { Metadata } from "next";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Vasanthi A | Data Products & Healthcare Analytics",
  description:
    "Tech Consultant at ZS with 6 years leading complex, multi-disciplinary product initiatives across healthcare and technology. Data-driven product strategy, cross-functional leadership, and scalable analytics solutions.",
  keywords: ["Vasanthi A", "Tech Consultant", "ZS", "Product Management", "Healthcare Analytics", "portfolio"],
  openGraph: {
    title: "Vasanthi A | Portfolio",
    description:
      "Data-driven product leader in healthcare & technology. 6 years delivering scalable analytics solutions.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Vasanthi A | Portfolio",
    description:
      "Data-driven product leader in healthcare & technology. 6 years delivering scalable analytics solutions.",
  },
  other: { "theme-color": "#ffffff" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <head>
        <link
          href="https://cdn.jsdelivr.net/npm/@fontsource/cal-sans@5.0.1/index.css"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
