export type CalculationMethodName =
  | "MuslimWorldLeague"
  | "Egyptian"
  | "Karachi"
  | "UmmAlQura"
  | "Dubai"
  | "MoonsightingCommittee"
  | "NorthAmerica"
  | "Kuwait"
  | "Qatar"
  | "Singapore"
  | "Turkey"
  | "Tehran"
  | "Other";

export type AsrConvention = "Standard" | "Hanafi";

export interface CityConfig {
  id: string;
  name: string;
  nameFr: string;
  country: string;
  countryFr: string;
  latitude: number;
  longitude: number;
  timezone: string;
  method: CalculationMethodName;
  asr: AsrConvention;
  /** Optional fixed offsets in minutes applied after calculation */
  adjustments?: {
    fajr?: number;
    sunrise?: number;
    dhuhr?: number;
    asr?: number;
    maghrib?: number;
    isha?: number;
  };
}

export interface PrayerTimesResult {
  fajr: Date;
  sunrise: Date;
  dhuhr: Date;
  asr: Date;
  maghrib: Date;
  isha: Date;
}

export interface FormattedPrayerTime {
  name: string;
  nameFr: string;
  time: string;
  date: Date;
  status: "passed" | "current" | "next" | "upcoming";
  minutesAgo?: number;
  minutesUntil?: number;
}

export interface DaySchedule {
  date: Date;
  dateStr: string;
  weekday: string;
  month: string;
  fajr: string;
  sunrise: string;
  dhuhr: string;
  asr: string;
  maghrib: string;
  isha: string;
}

export interface ToolSeoConfig {
  title: string;
  description: string;
  keywords?: string[];
  ogTitle?: string;
  ogDescription?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface PrayerToolConfig {
  slug: string;
  cityId: string;
  title: string;
  description: string;
  translationKey?: string;
  isFree: boolean;
  seoConfig: ToolSeoConfig;
  faqs: FaqItem[];
  h1: string;
  intro: string[];
  sections: { h2: string; paragraphs: string[] }[];
  load: () => Promise<{ default: React.ComponentType<any> }>;
}
