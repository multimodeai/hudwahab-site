import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const TITLE = "Hud Wahab: ML engineer";
const DESCRIPTION =
  "Hud Wahab is an ML engineer in Colorado who builds ML and LLM systems that hold up on real data, and the checks that show whether they do.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    "Hud Wahab",
    "ML engineer",
    "machine learning",
    "LLM evaluation",
    "Colorado",
  ],
  metadataBase: new URL("https://hudwahab.com"),
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://hudwahab.com",
    siteName: "Hud Wahab",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: TITLE,
    description: DESCRIPTION,
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {/* Adobe Fonts (Typekit) — brand/logo script "wreath" (Medium 500) */}
        <link rel="stylesheet" href="https://use.typekit.net/kia8fkx.css" />
      </head>
      <body className={`${jakarta.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
