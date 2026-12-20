export type SessionId = "lunch" | "dinner";

export const MIN_BOOKING_GUESTS = 2;
export const MAX_BOOKING_GUESTS = 8;
export const PRICE_PER_GUEST = 30;

export const RICE_AND_CURRY_MENU = [
  "Red or white rice",
  "6 vegetable curries",
  "Pol sambol (coconut sambol)",
  "Chicken or fish curry",
  "Papadam",
  "1 traditional dessert",
];

export const RICE_AND_CURRY_MENU_TEXT = new Intl.ListFormat("en", {
  style: "long",
  type: "conjunction",
}).format(RICE_AND_CURRY_MENU.map((dish) => dish.toLowerCase()));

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
    timeLabel: "10:00 AM to 2:00 PM",
    startHour: 10,
    startMinute: 0,
    windowLabel: "3–4 hour session",
  },
  {
    id: "dinner",
    name: "Dinner Class",
    timeLabel: "4:00 PM to 8:00 PM",
    startHour: 16,
    startMinute: 0,
    windowLabel: "3–4 hour session",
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
    detail: "Enjoy rice, 6 vegetable curries, pol sambol, chicken or fish curry, and papadam at the end of class.",
  },
  {
    id: "local-dessert",
    title: "1 traditional Sri Lankan dessert",
    detail: "Finish your lunch or dinner with one traditional Sri Lankan dessert.",
  },
  {
    id: "recipes-emailed",
    title: "Recipes emailed after class",
    detail: "All the recipes you learn will be emailed to you upon completion.",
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
    name: "Fragrant Red or White Rice",
    description:
      "Fluffy, aromatic Sri Lankan heirloom red rice or fragrant white rice steamed to perfection, forming the comforting base for every curry and sambol on your plate.",
    image: "/images/home/rice_currt.webp",
    alt: "Sri Lankan steamed rice served with curries",
  },
  {
    id: "six-curries",
    name: "6 Traditional Vegetable Curries",
    description:
      "A vibrant spread of six seasonal vegetable curries—including creamy dhal, tempered beetroot, pumpkin, and okra—slow-cooked in clay pots with fresh coconut milk and curry leaves.",
    image: "/images/home/rise_curry_2.webp",
    alt: "Traditional Sri Lankan yellow rice and curries served on a banana leaf",
  },
  {
    id: "fish-or-chicken",
    name: "Sri Lankan Chicken or Fish Curry",
    description:
      "Choose between rich, dark-roasted Sri Lankan chicken curry or tangy southern-style Malu Ambul Thiyal (sour fish curry) simmered with goraka, black pepper, and pandan.",
    image: "/images/home/chicken.webp",
    alt: "Traditional Sri Lankan chicken curry simmered with dark spices",
  },
  {
    id: "coconut-sambol",
    name: "Fresh Pol Sambol (Coconut Sambol)",
    description:
      "Freshly grated coconut hand-pounded on a traditional stone with red chilies, shallots, lime juice, and Maldive fish for a bright, zesty kick.",
    image: "/images/home/sambola.webp",
    alt: "Fresh Sri Lankan coconut sambol in a serving bowl",
  },
  {
    id: "papadam",
    name: "Crisp Papadam",
    description:
      "Golden, crisp papadam served alongside the fragrant rice and curries for a delicious crunch.",
    image: "/images/dishes/hero-papadam.webp",
    alt: "Golden Sri Lankan papadams in a clay dish",
  },
  {
    id: "dessert",
    name: "1 Traditional Sri Lankan Dessert",
    description:
      "Finish your feast with a classic local sweet—such as creamy curd with kithul treacle or warm coconut-jaggery treats—paired with a cup of Ceylon tea.",
    image: "/images/dishes/popular-coconut-pancakes.webp",
    alt: "Traditional Sri Lankan coconut-filled pancakes",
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

const colomboClockFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Colombo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
});

export function getColomboNowParts(now: Date = new Date()): ColomboNowParts {
  const parts = colomboClockFormatter.formatToParts(now);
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

const colomboDateFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Colombo",
  weekday: "long",
  day: "numeric",
  month: "long",
});

export function formatColomboDateLabel(dateKey: string): string {
  const [y, m, d] = dateKey.split("-").map(Number);
  const utc = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  return colomboDateFormatter.format(utc);
}

const monthYearFormatter = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Colombo",
  month: "long",
  year: "numeric",
});

export function formatMonthYearLabel(year: number, month: number): string {
  const utc = new Date(Date.UTC(year, month - 1, 15, 12, 0, 0));
  return monthYearFormatter.format(utc);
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
