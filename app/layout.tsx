import type { Metadata, Viewport } from "next";
import "../src/index.css";

const siteName = "АвтоБлог";
const description =
  "Автомобильный каталог России с поиском по регионам, городам, районам и маркам. Проверенные автосалоны и редакционные материалы.";

export const metadata: Metadata = {
  metadataBase: process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined,
  title: {
    default: "АвтоБлог — автосалоны и полезные материалы об автомобилях",
    template: "%s | АвтоБлог",
  },
  description,
  applicationName: siteName,
  keywords: [
    "автосалоны России",
    "выбор автомобиля",
    "покупка автомобиля",
    "автомобили с пробегом",
    "советы автомобилистам",
  ],
  openGraph: {
    type: "website",
    locale: "ru_RU",
    siteName,
    title: "АвтоБлог — автосалоны и полезные материалы об автомобилях",
    description,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
