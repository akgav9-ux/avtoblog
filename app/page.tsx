import type { Metadata } from "next";
import App from "../src/App";

export const metadata: Metadata = {
  title: "Автосалоны России — поиск по городам и маркам автомобилей",
  description:
    "Ищите автосалоны по регионам, городам и маркам автомобилей. Читайте практические инструкции по выбору и покупке машины.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return <App />;
}
