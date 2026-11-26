import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  // Per-page <title>/description are set in each route's own `metadata`.
  metadataBase: new URL("http://localhost:3000"),
  title: "Stodio",
  icons: {
    icon: "/assets/699465fe4a4df88051bc58e1_favicon_7507eaea.png",
    apple: "/assets/699465dec15e389ac95ebc14_Favicon_Big_5189232b.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    // `w-mod-js` mirrors Webflow's runtime class so reset styles that key off
    // it apply on first paint (no FOUC). `data-wf-*` ids are set per-page by
    // WebflowRuntime before webflow.js runs.
    <html lang="en" className="w-mod-js">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link rel="preconnect" href="https://cdn.prod.website-files.com" />
      </head>
      <body>{children}</body>
    </html>
  );
}
