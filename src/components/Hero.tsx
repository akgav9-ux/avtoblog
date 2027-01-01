import SearchBar from "./SearchBar";
import { heroImg } from "../data";
import { MapPin, Building2, CarFront } from "lucide-react";

type HeroProps = {
  region: string;
  city: string;
  brand: string;
  onRegion: (value: string) => void;
  onCity: (value: string) => void;
  onBrand: (value: string) => void;
  onSearch: () => void;
  regionOptions: string[];
  cityOptions: string[];
  brandOptions: string[];
};

export default function Hero({
  region,
  city,
  brand,
  onRegion,
  onCity,
  onBrand,
  onSearch,
  regionOptions,
  cityOptions,
  brandOptions,
}: HeroProps) {
  return (
    <section className="relative overflow-visible bg-[#e9f2fe]">
      <img
        src={heroImg}
        alt="Автомобиль на фоне вечернего города"
        className="absolute inset-y-0 right-0 h-full w-full object-cover object-[70%_center] md:w-[68%]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#e9f2fe_0%,#e9f2fe_34%,rgba(233,242,254,0.82)_52%,rgba(233,242,254,0.15)_74%,rgba(233,242,254,0)_88%)]" />
      <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#e9f2fe]/70 to-transparent" />

      <div className="relative mx-auto w-full max-w-[1280px] px-6 pb-10 pt-9">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3.5 py-1.5 text-[13px] font-bold text-brand-600 shadow-sm backdrop-blur">
          <MapPin size={15} className="fill-brand-100" />
          Вся Россия
        </span>

        <h1 className="mt-4 max-w-[640px] text-[38px] font-extrabold leading-[1.12] tracking-tight text-ink-900 md:text-[46px]">
          Найдите автосалон
          <br />
          в своём <span className="text-brand-500">городе</span>
        </h1>

        <p className="mt-4 max-w-[470px] text-[16.5px] leading-relaxed text-[#4c5c78]">
          Ищите автосалоны по регионам, городам и маркам автомобилей. Читайте практические материалы о выборе и покупке машины.
        </p>

        <div className="mt-7 max-w-[980px]">
          <SearchBar
            region={region}
            city={city}
            brand={brand}
            onRegion={onRegion}
            onCity={onCity}
            onBrand={onBrand}
            onSubmit={onSearch}
            regionOptions={regionOptions}
            cityOptions={cityOptions}
            brandOptions={brandOptions}
            icons={{ region: MapPin, city: Building2, car: CarFront }}
          />
        </div>
      </div>
    </section>
  );
}
