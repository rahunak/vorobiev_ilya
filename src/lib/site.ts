const FALLBACK_SITE_URL = "https://komfortremont.by";

function normalizeUrl(value: string) {
  return value.trim().replace(/\/+$/, "");
}

/**
 * Канонический URL сайта без завершающего слеша.
 * Задаётся через NEXT_PUBLIC_SITE_URL (см. .env.example);
 * до настройки используется FALLBACK_SITE_URL — замените его на боевой домен.
 */
export const SITE_URL = normalizeUrl(
  process.env.NEXT_PUBLIC_SITE_URL || FALLBACK_SITE_URL,
);

export const SITE_NAME = "ИП Воробьев И.А. — ремонт и строительство";

/**
 * Гео-покрытие — единый источник для areaServed, футера и llms.txt.
 * Новый город добавляется одной строкой в SERVICE_CITIES.
 */
export const SERVICE_CITIES = [
  "Полоцк",
  "Новополоцк",
  "Дисна",
  "Ветрино",
  "Шумилино",
  "Верхнедвинск",
  "Ушачи",
  "Миоры",
  "Глубокое",
];
export const SERVICE_AREAS = ["Полоцкий район", "Витебская область"];
export const SERVICE_GEO_TEXT = [...SERVICE_CITIES, ...SERVICE_AREAS].join(", ");

// ~78 символов — ключи впереди («ремонт квартир», «строительство домов»),
// город продублирован в «Полоцк/Новополоцк» для гео-запросов.
export const SITE_TITLE =
  "Ремонт квартир и строительство в Полоцке — komfortremont.by";

// ~158 символов: услуги + города, УТП (договор, фиксированная смета, гарантия),
// призыв к действию и телефон — всё, что показывается в сниппете выдачи.
export const SITE_DESCRIPTION =
  "Ремонт квартир и строительство домов под ключ в Полоцке и Новополоцке. Договор с фиксированной сметой, гарантия 24 месяца. Бесплатный замер.";

/** Open Graph / Twitter превью, 2400×1260 (пропорция 1200×630). */
export const OG_IMAGE_PATH = "/images/og_image.png";
export const OG_IMAGE_WIDTH = 2400;
export const OG_IMAGE_HEIGHT = 1260;
