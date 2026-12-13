import { useMemo, useState } from "react";
import { X } from "lucide-react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import BrandsRow from "./components/BrandsRow";
import SectionTitle from "./components/SectionTitle";
import DealerCard from "./components/DealerCard";
import Sidebar from "./components/Sidebar";
import NewsSection from "./components/NewsSection";
import Footer from "./components/Footer";
import { brandOptions, cityOptions, dealers, regionOptions } from "./data";

export default function App() {
  const [brand, setBrand] = useState("Любая марка");

  const visibleDealers = useMemo(
    () => (brand === "Любая марка" ? dealers : dealers.filter((d) => d.brand === brand)),
    [brand],
  );

  const pickBrand = (b: string) => {
    setBrand(b);
    document.getElementById("dealers")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="min-h-screen bg-page">
      <Header />

      <Hero
        brand={brand}
        onBrand={setBrand}
        onSearch={pickBrand}
        regionOptions={regionOptions}
        cityOptions={cityOptions}
        brandOptions={brandOptions}
      />

      <main className="mx-auto w-full max-w-[1280px] px-6 pb-16">
        <BrandsRow onPick={pickBrand} />

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_330px]">
          <div className="min-w-0">
            <section id="dealers" className="scroll-mt-24">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="h-7 w-1.5 rounded-full bg-brand-500" />
                  <h2 className="text-[24px] font-extrabold tracking-tight text-ink-900">
                    Популярные автосалоны
                  </h2>
                  {brand !== "Любая марка" && (
                    <button
                      onClick={() => setBrand("Любая марка")}
                      className="flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-[12.5px] font-extrabold text-brand-600 transition hover:bg-brand-100"
                    >
                      {brand} <X size={13} strokeWidth={3} />
                    </button>
                  )}
                </div>
                <a
                  href="#dealers"
                  className="flex shrink-0 items-center gap-1 text-[14.5px] font-extrabold text-brand-500 transition hover:text-brand-600"
                >
                  Все автосалоны
                  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </a>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {visibleDealers.map((d) => (
                  <DealerCard key={d.name} dealer={d} />
                ))}
              </div>
            </section>

            <section className="mt-11">
              <SectionTitle title="Новости и обзоры автомобилей" link="Все новости" />
              <NewsSection />
            </section>
          </div>

          <Sidebar />
        </div>
      </main>

      <Footer />
    </div>
  );
}
