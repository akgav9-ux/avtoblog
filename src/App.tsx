"use client";

import { useMemo, useState } from "react";
import { X } from "lucide-react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import BrandsRow from "./components/BrandsRow";
import DealerCard from "./components/DealerCard";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import { brandOptions, cityOptions, dealers, regionOptions } from "./data";

export default function App() {
  const [region, setRegion] = useState("");
  const [city, setCity] = useState("");
  const [brand, setBrand] = useState("Любая марка");
  const [hasSearched, setHasSearched] = useState(false);

  const visibleDealers = useMemo(
    () =>
      dealers.filter((dealer) => {
        const matchesRegion = !region || dealer.region === region;
        const matchesCity = !city || dealer.city === city;
        const matchesBrand = brand === "Любая марка" || dealer.brand === brand;
        return matchesRegion && matchesCity && matchesBrand;
      }),
    [region, city, brand],
  );

  const runSearch = () => {
    setHasSearched(true);
    document.getElementById("dealers")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const pickBrand = (value: string) => {
    setBrand(value);
    setHasSearched(true);
    document.getElementById("dealers")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const changeRegion = (value: string) => {
    setRegion(value);
    setCity("");
  };

  const pickRegion = (value: string) => {
    changeRegion(value);
    setHasSearched(true);
    document.getElementById("dealers")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const clearFilters = () => {
    setRegion("");
    setCity("");
    setBrand("Любая марка");
    setHasSearched(false);
  };

  return (
    <div id="top" className="min-h-screen bg-page">
      <Header />
      <Hero
        region={region}
        city={city}
        brand={brand}
        onRegion={changeRegion}
        onCity={setCity}
        onBrand={setBrand}
        onSearch={runSearch}
        regionOptions={regionOptions}
        cityOptions={cityOptions}
        brandOptions={brandOptions}
      />

      <main className="mx-auto w-full max-w-[1280px] px-6 pb-16">
        <div id="brands">
          <BrandsRow onPick={pickBrand} />
        </div>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_330px]">
          <section id="dealers" className="min-w-0 scroll-mt-24">
            <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <span className="h-7 w-1.5 rounded-full bg-brand-500" />
                <h2 className="text-[24px] font-extrabold tracking-tight text-ink-900">
                  {hasSearched ? "Результаты поиска" : "Каталог автосалонов"}
                </h2>
                {hasSearched && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-[12.5px] font-extrabold text-brand-600 transition hover:bg-brand-100"
                  >
                    Сбросить фильтры <X size={13} strokeWidth={3} />
                  </button>
                )}
              </div>
              <span className="text-[13px] font-semibold text-muted-500">Найдено: {visibleDealers.length}</span>
            </div>

            {visibleDealers.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                {visibleDealers.map((dealer) => <DealerCard key={dealer.name} dealer={dealer} />)}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-line bg-white px-6 py-14 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
                  <span className="text-2xl">🚘</span>
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-ink-900">Каталог готовится к запуску</h3>
                <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-muted-500">
                  Мы не размещаем вымышленные автосалоны, адреса и отзывы. Проверенные организации появятся здесь после наполнения каталога.
                </p>
                {(region || city || brand !== "Любая марка") && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="mt-5 rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-600"
                  >
                    Сбросить параметры поиска
                  </button>
                )}
              </div>
            )}
          </section>

          <div id="regions" className="scroll-mt-24">
            <Sidebar onPickRegion={pickRegion} />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
