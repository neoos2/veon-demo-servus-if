// Facts only from veon/client.json (company.contacts, products_services, C-B12, C-B13).
export const BASE = import.meta.env.BASE_URL.endsWith("/") ? import.meta.env.BASE_URL : `${import.meta.env.BASE_URL}/`;
export const img = (file: string): string => `${BASE}img/${file}`;

export const contacts = {
  phoneMain: { href: "tel:+380677323437", label: "+38 067 732 34 37" },
  phoneAlt: { href: "tel:+380959329020", label: "+38 095 932 90 20" },
  viber: "viber://chat?number=%2B380677323437",
  whatsapp: "https://wa.me/380677323437",
  telegram: "https://t.me/servus_if",
  email: "info@servus.if.ua",
};

export const socials = [
  { name: "Instagram", href: "https://www.instagram.com/servus.if.ua/" },
  { name: "Facebook", href: "https://www.facebook.com/servus.if.ua" },
  { name: "TikTok", href: "https://www.tiktok.com/@servus_if" },
  { name: "Telegram", href: "https://t.me/servus_if" },
];

export const offices = [
  {
    kind: "Офіс продажу",
    city: "Івано-Франківськ",
    address: "вул. В. Симоненка 23, офіс 302",
    note: "3 поверх",
    map: "https://www.google.com/maps/search/?api=1&query=48.938059%2C24.751654",
  },
  {
    kind: "Виробництво і центральний офіс",
    city: "Дрогобич",
    address: "вул. Пилипа Орлика, 24",
    note: "завод SIP-панелей і домокомплектів",
    map: "https://www.google.com/maps/search/?api=1&query=%D0%94%D1%80%D0%BE%D0%B3%D0%BE%D0%B1%D0%B8%D1%87%2C%20%D0%B2%D1%83%D0%BB.%20%D0%9F%D0%B8%D0%BB%D0%B8%D0%BF%D0%B0%20%D0%9E%D1%80%D0%BB%D0%B8%D0%BA%D0%B0%2C%2024",
  },
];

export interface Project { slug: string; name: string; area: string; price: string; type?: string; w: number; h: number; wSmall: number; hSmall: number; }
export const projects: Project[] = [
  { slug: "odissey", name: "Одісей", area: "110 м²", price: "від 410 €/м²", type: "двоповерховий", w: 810, h: 540, wSmall: 360, hSmall: 240 },
  { slug: "vesteros", name: "Вестерос", area: "73 м²", price: "від 450 €/м²", type: "барнхаус", w: 582, h: 377, wSmall: 360, hSmall: 233 },
  { slug: "anastasia", name: "Анастасія", area: "94 м²", price: "від 430 €/м²", w: 960, h: 643, wSmall: 360, hSmall: 241 },
  { slug: "alpajn", name: "Алпайн", area: "74 м²", price: "від 420 €/м²", w: 960, h: 623, wSmall: 360, hSmall: 233 },
  { slug: "oslo", name: "Осло", area: "96 м²", price: "від 430 €/м²", w: 960, h: 643, wSmall: 360, hSmall: 241 },
  { slug: "helios", name: "Геліос", area: "90 м²", price: "від 430 €/м²", w: 960, h: 623, wSmall: 360, hSmall: 233 },
];

export const kits = [
  { name: "Стандарт", one: "€140/м²", two: "€160/м²" },
  { name: "Преміум", one: "€195/м²", two: "€205/м²" },
  { name: "Єврокомплектація", one: "€220/м²", two: "€230/м²" },
];

export const services = [
  "Заливка фундаменту",
  "Фундамент на геошурупах",
  "Фасадні термопанелі",
  "Покрівельні роботи",
  "Рекуператори і вентиляція",
  "Енергоаудит",
];

export const NOTE = "Розділ у розробці";
