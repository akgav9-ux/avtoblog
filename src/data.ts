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

export const regions: { name: string; count: number }[] = [
  { name: "Москва и область", count: 124 },
  { name: "Санкт-Петербург", count: 98 },
  { name: "Краснодарский край", count: 87 },
  { name: "Свердловская область", count: 76 },
  { name: "Ростовская область", count: 72 },
  { name: "Татарстан", count: 65 },
  { name: "Башкортостан", count: 62 },
  { name: "Челябинская область", count: 59 },
  { name: "Красноярский край", count: 52 },
  { name: "Нижегородская область", count: 49 },
];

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
};

export const news: NewsItem[] = [
  {
    title: "Как выбрать первый автомобиль: на что обратить внимание",
    category: "Советы",
    img: "https://images.pexels.com/photos/5054158/pexels-photo-5054158.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=640&h=400",
  },
  {
    title: "Что проверить перед покупкой автомобиля с пробегом",
    category: "Покупка авто",
    img: "https://images.pexels.com/photos/35899084/pexels-photo-35899084.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=640&h=400",
  },
  {
    title: "Семейный автомобиль: важные критерии выбора",
    category: "Обзоры",
    img: "https://images.pexels.com/photos/17355366/pexels-photo-17355366.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=640&h=400",
  },
  {
    title: "Как подготовить автомобиль к дальней поездке",
    category: "Полезное",
    img: "https://images.pexels.com/photos/28996519/pexels-photo-28996519.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=640&h=400",
  },
];

export const heroImg =
  "https://images.pexels.com/photos/35887467/pexels-photo-35887467.jpeg?auto=compress&cs=tinysrgb&w=1800";

export const blogPost = {
  title: "Как выбрать автомобиль и не переплатить",
  img: "https://images.pexels.com/photos/12882895/pexels-photo-12882895.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=300&h=240",
};