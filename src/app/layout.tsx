import type { Metadata } from "next";
import "@fontsource-variable/manrope/index.css";
import "./globals.css";

import { origin, title, description } from "@/config/site";
const image = {
  url: origin + "/social.png",
  width: 1200,
  height: 630,
  alt: title,
};
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title,
  description,
  authors: [{ name: "Trilok Kumar Harmukh", url: origin }],
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { "max-image-preview": "large", "max-snippet": -1 },
  },
  openGraph: {
    type: "website",
    url: origin + "/",
    title,
    description,
    siteName: "Trilok Harmukh",
    images: [image],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
