import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/data/home";

export const metadata: Metadata = {
  title: `${site.name} | Thiết kế Website / Landing Page chuyên nghiệp`,
  description:
    "Quân Web Studio nhận thiết kế website, landing page, website bán hàng, website khách sạn, homestay, cafe, spa và dịch vụ địa phương. Tối ưu mobile, Zalo, Google Map, form liên hệ và có thể nâng cấp admin.",
  keywords: [
    "thiết kế website",
    "thiết kế landing page",
    "website bán hàng",
    "website khách sạn",
    "website homestay",
    "website có admin",
    "Quân Web Studio",
  ],
  authors: [{ name: "Quân Web Studio" }],
  creator: "Quân Web Studio",
  publisher: "Quân Web Studio",
  metadataBase: new URL("https://quan-web-studio.vercel.app"),
  openGraph: {
    title: `${site.name} | ${site.slogan}`,
    description:
      "Thiết kế website / landing page cho shop, khách sạn, homestay, cafe, spa và dịch vụ địa phương. Tối ưu mobile, Zalo, Google Map, form đặt hàng / đặt phòng.",
    url: "https://quan-web-studio.vercel.app",
    siteName: site.name,
    locale: "vi_VN",
    type: "website",
    images: [
      {
        url: "/images/brand/cover-quan-web.png",
        width: 1600,
        height: 640,
        alt: "Quân Web Studio - Thiết kế Website / Landing Page",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | ${site.slogan}`,
    description:
      "Thiết kế website / landing page cho shop, khách sạn, homestay, cafe, spa và dịch vụ địa phương.",
    images: ["/images/brand/cover-quan-web.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
  themeColor: "#2563eb",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="vi" suppressHydrationWarning data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}