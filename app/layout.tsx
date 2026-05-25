import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "APEXA — The Future of Immersive Sports",
  description: "The next generation of live motorsport experiences in spatial computing and VR.",
  openGraph: {
    title: "APEXA — The Future of Immersive Sports",
    description: "The next generation of live motorsport experiences.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <meta name="theme-color" content="#0a0908" />
      </head>
      <body className="noise">
        {children}
      </body>
    </html>
  );
}
