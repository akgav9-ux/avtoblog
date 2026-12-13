export type Dealer = {
  brand: string;
  name: string;
  city: string;
  region: string;
  address: string;
  img: string;
};

export const dealers: Dealer[] = [
  {
    brand: "Toyota",
    name: "Демонстрационный пример — Toyota",
    city: "Москва",
    region: "Москва и область",
    address: "Москва · пример карточки",
    img: "https://images.pexels.com/photos/15223537/pexels-photo-15223537.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=520",
  },
  {
    brand: "BMW",
    name: "Демонстрационный пример — BMW",
    city: "Москва",
    region: "Москва и область",
    address: "Москва · пример карточки",
    img: "https://images.pexels.com/photos/21620890/pexels-photo-21620890.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=520",
  },
  {
    brand: "Hyundai",
    name: "Демонстрационный пример — Hyundai",
    city: "Санкт-Петербург",
    region: "Санкт-Петербург",
    address: "Санкт-Петербург · пример карточки",
    img: "https://images.pexels.com/photos/13742276/pexels-photo-13742276.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=520",
  },
];

export const regions = [
  "Москва и область",
  "Санкт-Петербург",
  "Краснодарский край",
  "Свердловская область",
  "Ростовская область",
  "Татарстан",
  "Башкортостан",
  "Челябинская область",
  "Красноярский край",
  "Нижегородская область",
].map((name) => ({ name }));

export const regionOptions = regions.map((region) => region.name);

export const cityOptions = [
  "Москва",
  "Санкт-Петербург",
  "Казань",
  "Краснодар",
  "Екатеринбург",
  "Ростов-на-Дону",
  "Нижний Новгород",
  "Челябинск",
  "Красноярск",
  "Уфа",
];

export const brandOptions = [
  "Любая марка",
  "Toyota",
  "BMW",
  "Mercedes-Benz",
  "Kia",
  "Hyundai",
  "Volkswagen",
  "Renault",
  "Audi",
  "Lada",
  "Skoda",
];

export type NewsItem = {
  title: string;
  category: string;
  img: string;
  slug: string;
};

export const news: NewsItem[] = [
  {
    title: "Как выбрать первый автомобиль: понятный план для начинающего водителя",
    category: "Советы",
    slug: "kak-vybrat-pervyy-avtomobil",
    img: "https://images.pexels.com/photos/5054158/pexels-photo-5054158.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=640&h=400",
  },
  {
    title: "Что проверить перед покупкой автомобиля с пробегом",
    category: "Покупка авто",
    slug: "proverka-avtomobilya-s-probegom",
    img: "https://images.pexels.com/photos/35899084/pexels-photo-35899084.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=640&h=400",
  },
  {
    title: "Семейный автомобиль: какие критерии действительно важны",
    category: "Обзоры",
    slug: "semeynyy-avtomobil-kriterii-vybora",
    img: "https://images.pexels.com/photos/17355366/pexels-photo-17355366.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=640&h=400",
  },
  {
    title: "Как подготовить автомобиль к дальней поездке",
    category: "Полезное",
    slug: "podgotovka-avtomobilya-k-dalney-poezdke",
    img: "https://images.pexels.com/photos/28996519/pexels-photo-28996519.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=640&h=400",
  },
];

export const heroImg =
  "https://images.pexels.com/photos/35887467/pexels-photo-35887467.jpeg?auto=compress&cs=tinysrgb&w=1800";

export const blogPost = {
  title: "Как выбрать автомобиль и не переплатить",
  slug: "kak-vybrat-pervyy-avtomobil",
  img: "https://images.pexels.com/photos/12882895/pexels-photo-12882895.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=300&h=240",
};