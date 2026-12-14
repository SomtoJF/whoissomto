import type { Metadata } from "next";
import type { ReactNode } from "react";
import localFont from "next/font/local";
import { SITE_URL } from "@/lib/site";
import "@/index.css";
import "@/site.css";
import previewImage from "../../public/footer_image.jpeg";

const dmSans = localFont({
  src: "../assets/dm-sans/dmsans.woff2",
  weight: "100 900",
  variable: "--dm-sans",
});

const restoreTheme = `
  try {
    if (localStorage.getItem("theme") === "light") {
      document.documentElement.dataset.theme = "light";
    }
  } catch {}
`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Somtochukwu Francis",
    template: "%s — Somto",
  },
  description: "an introduction",
  icons: {
    icon: "/icon.png",
  },
  openGraph: {
    title: "Somtochukwu Francis",
    description: "an introduction",
    url: SITE_URL,
    type: "website",
    siteName: "Somto",
    images: [{ url: previewImage.src }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Somtochukwu Francis",
    description: "an introduction",
    site: "@somtochukwu.com",
    creator: "@somtochukwu",
    images: [{ url: previewImage.src }],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={dmSans.variable} data-theme="dark" suppressHydrationWarning>
      <head>
        <script id="restore-theme" dangerouslySetInnerHTML={{ __html: restoreTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
