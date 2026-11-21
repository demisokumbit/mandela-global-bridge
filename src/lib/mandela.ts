/** Pure business rules + default content for Mandela Apps (browser-safe, no side effects). */

export const WHATSAPP_NUMBER = "971558759646";
export const ADMIN_PIN = "1234";
export const DATA_STORAGE_KEY = "mandela.data.v1";
export const ADMIN_SESSION_KEY = "mandela.admin";

export type Tone = "emerald" | "gold" | "red" | "charcoal";

export interface Airline {
  id: string;
  name: string;
  code: string;
  price: number;
  durationMinutes: number;
  stops: string;
  cancellation: string;
  meals: string;
}
export interface CargoSettings {
  ratePerKg: number;
  minKg: number;
  deliveryDays: string;
}
export interface VisaStep {
  id: string;
  title: string;
  description: string;
  duration: string;
}
export interface VisaPrice {
  id: string;
  type: string;
  price: number;
  processing: string;
}
export interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  salary: string;
  jobType: string;
}
export interface Ad {
  id: string;
  partner: string;
  title: string;
  subtitle: string;
  link: string;
  tone: Tone;
}
export interface AppData {
  airlines: Airline[];
  cargo: CargoSettings;
  visaSteps: VisaStep[];
  visaPrices: VisaPrice[];
  jobs: JobListing[];
  ads: Ad[];
}

export function checkPin(pin: string): boolean {
  return pin.trim() === ADMIN_PIN;
}

/** Cargo price = weight (kg) × rate per kg, billed at least at the minimum weight. */
export function calcCargoTotal(kg: number, settings: Pick<CargoSettings, "ratePerKg" | "minKg">) {
  if (!Number.isFinite(kg) || kg <= 0) return 0;
  const billable = Math.max(kg, settings.minKg || 0);
  return Math.round(billable * settings.ratePerKg * 100) / 100;
}

export function whatsappUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = Math.round(minutes % 60);
  return m ? `${h}h ${m}m` : `${h}h`;
}

export function formatAED(value: number): string {
  return `AED ${value.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
}

export function makeDefaultData(): AppData {
  return {
    airlines: [
      {
        id: "et",
        name: "Ethiopian Airlines",
        code: "ET",
        price: 1150,
        durationMinutes: 210,
        stops: "Direct · DXB → ADD",
        cancellation: "Refundable with AED 250 fee; free date change up to 24h before",
        meals: "Hot Ethiopian & international meal, soft drinks, coffee",
      },
      {
        id: "ek",
        name: "Emirates",
        code: "EK",
        price: 1690,
        durationMinutes: 225,
        stops: "Direct · DXB → ADD",
        cancellation: "Flex fares fully refundable; Saver fares AED 300 fee",
        meals: "Full gourmet meal, snacks, unlimited drinks",
      },
      {
        id: "fz",
        name: "Flydubai",
        code: "FZ",
        price: 980,
        durationMinutes: 230,
        stops: "Direct · DXB T2 → ADD",
        cancellation: "Lite fares non-refundable; Value fares refundable with fee",
        meals: "Meals on purchase (included on Value & Flex fares)",
      },
      {
        id: "g9",
        name: "Air Arabia",
        code: "G9",
        price: 850,
        durationMinutes: 245,
        stops: "Direct · SHJ → ADD",
        cancellation: "Non-refundable; date change from AED 150",
        meals: "Buy-on-board snacks & hot meals",
      },
    ],
    cargo: { ratePerKg: 18, minKg: 5, deliveryDays: "7–10 days" },
    visaSteps: [
      {
        id: "s1",
        title: "Free consultation",
        description: "Tell us your nationality, purpose and dates on WhatsApp.",
        duration: "Same day",
      },
      {
        id: "s2",
        title: "Submit documents",
        description: "Send clear copies of your passport, photo and supporting papers.",
        duration: "1 day",
      },
      {
        id: "s3",
        title: "Payment & application",
        description: "Pay the visa fee and we file your application with the authorities.",
        duration: "1 day",
      },
      {
        id: "s4",
        title: "Processing",
        description: "Immigration reviews your file. We keep you updated at every step.",
        duration: "2–5 working days",
      },
      {
        id: "s5",
        title: "Visa issued",
        description: "Receive your e-visa by WhatsApp and email, ready to travel.",
        duration: "Instant",
      },
    ],
    visaPrices: [
      { id: "v1", type: "UAE Tourist Visa – 30 days", price: 450, processing: "2–3 days" },
      { id: "v2", type: "UAE Tourist Visa – 60 days", price: 750, processing: "2–3 days" },
      { id: "v3", type: "Visit Visa Extension", price: 650, processing: "3–5 days" },
      { id: "v4", type: "Employment Visa Support", price: 1500, processing: "7–14 days" },
    ],
    jobs: [
      {
        id: "j1",
        title: "Warehouse Assistant",
        company: "Verified logistics partner",
        location: "Dubai, Jebel Ali",
        salary: "AED 1,800 – 2,200",
        jobType: "Full-time",
      },
      {
        id: "j2",
        title: "Housekeeping Staff",
        company: "Hotel group partner",
        location: "Abu Dhabi",
        salary: "AED 1,500 + accommodation",
        jobType: "Full-time",
      },
      {
        id: "j3",
        title: "Delivery Driver (Bike)",
        company: "Food delivery partner",
        location: "Sharjah",
        salary: "AED 2,500 – 3,500",
        jobType: "Contract",
      },
    ],
    ads: [
      {
        id: "a1",
        partner: "Mandela Cargo",
        title: "Ship to Ethiopia from AED 18/kg",
        subtitle: "Door-to-door, tracked, every week",
        link: "/cargo",
        tone: "emerald",
      },
      {
        id: "a2",
        partner: "Partner Travel",
        title: "Dubai → Addis from AED 850",
        subtitle: "Compare 4 airlines in one tap",
        link: "/flights",
        tone: "red",
      },
      {
        id: "a3",
        partner: "Visa Desk",
        title: "UAE Tourist Visa in 48 hours",
        subtitle: "Simple steps, honest prices",
        link: "/visa",
        tone: "gold",
      },
    ],
  };
}

/** Merge stored data over defaults so new fields keep working after updates. */
export function mergeStoredData(raw: unknown): AppData {
  const defaults = makeDefaultData();
  if (!raw || typeof raw !== "object") return defaults;
  const r = raw as Partial<AppData>;
  return {
    airlines: Array.isArray(r.airlines) ? r.airlines : defaults.airlines,
    cargo: { ...defaults.cargo, ...(r.cargo ?? {}) },
    visaSteps: Array.isArray(r.visaSteps) ? r.visaSteps : defaults.visaSteps,
    visaPrices: Array.isArray(r.visaPrices) ? r.visaPrices : defaults.visaPrices,
    jobs: Array.isArray(r.jobs) ? r.jobs : defaults.jobs,
    ads: Array.isArray(r.ads) ? r.ads : defaults.ads,
  };
}
