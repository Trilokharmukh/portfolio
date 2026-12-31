import type { Metadata } from "next";
import "@fontsource-variable/manrope/index.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Trilok Harmukh | Senior Frontend Engineer",
  description:
    "Trilok Kumar Harmukh, a Mumbai-based frontend engineer building fast e-commerce experiences with React, Next.js and TypeScript. Explore my work at Zilo and JSW One.",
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
