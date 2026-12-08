export type SessionId = "lunch" | "dinner";

export const MIN_BOOKING_GUESTS = 2;
export const PRICE_PER_GUEST = 30;

export type DailySession = {
  id: SessionId;
  name: string;
  timeLabel: string;
  startHour: number;
  startMinute: number;
  windowLabel: string;
};

export const DAILY_SESSIONS: DailySession[] = [
  {
    id: "lunch",
    name: "Lunch Class",
    timeLabel: "10:00 AM to 12:00 PM",
    startHour: 10,
    startMinute: 0,
    windowLabel: "2-hour session",
  },
  {
    id: "dinner",
    name: "Dinner Class",
    timeLabel: "4:00 PM to 8:00 PM",
    startHour: 16,
    startMinute: 0,
    windowLabel: "4-hour session",
  },
];

export const INCLUDED_ITEMS = [
  {
    id: "tea-tastings",
    title: "Tea or coffee and tastings",
    detail: "Warm Sri Lankan welcome drink and spice tastings as you begin.",
  },
  {
    id: "mineral-water",
    title: "Mineral water",
    detail: "Complimentary bottled mineral water throughout the class.",
  },
  {
    id: "cooking-demo",
    title: "Hands-on cooking demonstration",
    detail: "Learn traditional Sri Lankan cooking techniques with guidance from your host.",
  },
  {
    id: "meal-included",
    title: "Lunch or dinner included",
    detail: "Sit down and enjoy the full meal you cooked at the end of class.",
  },
] as const;

export type CookDishItem = {
  id: string;
  name: string;
  description: string;
  image: string;
  alt: string;
};

export const WHAT_YOULL_COOK: CookDishItem[] = [
  {
    id: "rice",
    name: "Red or white rice",
    description: "Steamed Sri Lankan rice to anchor the traditional curry spread.",
    image: "/images/home/rice_currt.png",
    alt: "Sri Lankan steamed rice served with curries",
  },
  {
    id: "seven-curries",
    name: "Seven vegetable curries",
    description: "A colorful assortment of seasonal vegetable curries tempered with local spices.",
    image: "/images/home/rise_curry_2.png",
    alt: "Assortment of traditional Sri Lankan vegetable curries in clay pots",
  },
  {
    id: "fish-or-chicken",
    name: "Fish or chicken curry",
    description: "Slow-simmered in roasted curry powder, curry leaves, pandan, and coconut milk.",
    image: "/images/home/chicken.png",
    alt: "Traditional Sri Lankan chicken curry simmered with dark spices",
  },
  {
    id: "coconut-sambol",
    name: "Coconut sambol",
    description: "Freshly grated coconut pounded with chili, shallots, and lime.",
    image: "/images/home/sambola.png",
    alt: "Fresh Sri Lankan coconut sambol in a serving bowl",
  },
  {
    id: "papadam",
    name: "Papadam",
    description: "Crisp lentil wafers fried golden to serve alongside your curries.",
    image: "/images/home/batumoju.png",
    alt: "Traditional Sri Lankan side dish accompaniment",
  },
  {
    id: "dessert",
    name: "A traditional Sri Lankan dessert",
    description: "A comforting local sweet to finish the meal on a warm note.",
    image: "/images/home/rice_currt.png",
    alt: "Traditional Sri Lankan meal spread",
  },
];

export type ColomboNowParts = {
  year: number;
  month: number; // 1-12
  day: number; // 1-31
  hour: number; // 0-23
  minute: number; // 0-59
  dateKey: string; // YYYY-MM-DD
};

export function getColomboNowParts(now: Date = new Date()): ColomboNowParts {
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Colombo",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const parts = formatter.formatToParts(now);
  const map: Record<string, string> = {};
  for (const part of parts) {
    if (part.type !== "literal") {
      map[part.type] = part.value;
    }
  }

  const year = Number(map.year);
  const month = Number(map.month);
  const day = Number(map.day);
  const hour = Number(map.hour) % 24;
  const minute = Number(map.minute);

  return {
    year,
    month,
    day,
    hour,
    minute,
    dateKey: formatDateKey(year, month, day),
  };
}

export function formatDateKey(year: number, month: number, day: number): string {
  const m = String(month).padStart(2, "0");
  const d = String(day).padStart(2, "0");
  return `${year}-${m}-${d}`;
}

export function addDaysToDateKey(dateKey: string, days: number): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d + days));
  return formatDateKey(
    utc.getUTCFullYear(),
    utc.getUTCMonth() + 1,
    utc.getUTCDate(),
  );
}

export function formatColomboDateLabel(dateKey: string): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Colombo",
    weekday: "long",
    day: "numeric",
    month: "long",
  }).format(utc);
}

export function formatMonthYearLabel(year: number, month: number): string {
  const utc = new Date(Date.UTC(year, month - 1, 15, 12, 0, 0));
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Colombo",
    month: "long",
    year: "numeric",
  }).format(utc);
}

export function isSessionDisabledForDate(
  dateKey: string,
  session: DailySession,
  colomboNow: ColomboNowParts,
): boolean {
  if (dateKey < colomboNow.dateKey) return true;
  if (dateKey > colomboNow.dateKey) return false;
  return (
    colomboNow.hour > session.startHour ||
    (colomboNow.hour === session.startHour &&
      colomboNow.minute >= session.startMinute)
  );
}
