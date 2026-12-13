export type Dealer = {
  brand: string;
  name: string;
  rating: string;
  reviews: string;
  address: string;
  phone: string;
  img: string;
};

export const dealers: Dealer[] = [
  {
    brand: "Toyota",
    name: "Toyota Центр Москва",
    rating: "4.8",
    reviews: "1247 отзывов",
    address: "г. Москва, Лениниградское шоссе, д. 23",
    phone: "+7 (495) 123-45-67",
    img: "https://images.pexels.com/photos/15223537/pexels-photo-15223537.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=520",
  },
  {
    brand: "BMW",
    name: "BMW Авилон",
    rating: "4.7",
    reviews: "982 отзыва",
    address: "г. Москва, Волгоградский пр-т, д. 41",
    phone: "+7 (495) 987-65-43",
    img: "https://images.pexels.com/photos/21620890/pexels-photo-21620890.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=800&h=520",
  },
  {
    brand: "Hyundai",
    name: "Hyundai Рольф",
    rating: "4.6",
    reviews: "781 отзыв",
    address: "г. Санкт-Петербург, пр. Энгельса, д. 33",
    phone: "+7 (812) 456-78-90",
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

export const regionOptions = [
  "Москва и область",
  "Санкт-Петербург",
  "Краснодарский край",
  "Свердловская область",
  "Ростовская область",
  " Татарстан",
  "Башкортостан",
  "Челябинская область",
  "Красноярский край",
  "Нижегородская область",
];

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
  date: string;
  views: string;
  comments: number;
};

export const news: NewsItem[] = [
  {
    title: "Топ-10 спортивных автомобилей 2025 года",
    category: "Обзоры",
    img: "https://images.pexels.com/photos/5054158/pexels-photo-5054158.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=640&h=400",
    date: "14.01.2025",
    views: "98K",
    comments: 42,
  },
  {
    title: "Ночной тест-драйв: Audi A5 в огнях мегаполиса",
    category: "Тест-драйвы",
    img: "https://images.pexels.com/photos/35899084/pexels-photo-35899084.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=640&h=400",
    date: "13.01.2025",
    views: "76K",
    comments: 31,
  },
  {
    title: "Лучшие семейные автомобили для дальних путешествий",
    category: "Советы",
    img: "https://images.pexels.com/photos/17355366/pexels-photo-17355366.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=640&h=400",
    date: "12.01.2025",
    views: "64K",
    comments: 27,
  },
  {
    title: "Рынок новых автомобилей в 2025 году: прогнозы экспертов",
    category: "Новости",
    img: "https://images.pexels.com/photos/28996519/pexels-photo-28996519.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=640&h=400",
    date: "11.01.2025",
    views: "112K",
    comments: 58,
  },
];

export const heroImg =
  "https://images.pexels.com/photos/35887467/pexels-photo-35887467.jpeg?auto=compress&cs=tinysrgb&w=1800";

export const blogPost = {
  title: "Топ-10 автомобилей 2025 года",
  img: "https://images.pexels.com/photos/12882895/pexels-photo-12882895.jpeg?auto=compress&cs=tinysrgb&fit=crop&w=300&h=240",
  date: "15.01.2025",
  views: "125K",
};
