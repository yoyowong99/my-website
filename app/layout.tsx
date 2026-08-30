import type { Metadata } from "next";
import "./globals.css";

const title = "FlowPilot HK｜Facebook 香港直播營運中心";
const description = "集中管理香港 Facebook 直播場次、直播主、商品庫存、訂單與 HKD 銷售成效。";
const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://yoyowong99.github.io/my-website/",
);
const imageUrl = new URL("og-hk-live.png", siteUrl).toString();

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title,
  description,
  openGraph: {
    title,
    description,
    type: "website",
    locale: "zh_TW",
    url: siteUrl,
    images: [{ url: imageUrl, width: 1733, height: 907, alt: "FlowPilot Facebook 香港直播營運中心" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [imageUrl],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh-Hant">
      <body>{children}</body>
    </html>
  );
}
