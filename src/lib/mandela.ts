/**
 * Pure business rules, types and default content for Mandela Apps (Mandela Global Bridge).
 * Browser-safe, no side effects at module scope.
 */

export const WHATSAPP_NUMBER = "971558759646";
export const ADMIN_PIN = "1234";
export const DATA_STORAGE_KEY = "mandela.data.v2";
export const ADMIN_SESSION_KEY = "mandela.admin";

export type Tone = "emerald" | "gold" | "red" | "charcoal";
export type Category = "flight" | "visa" | "cargo" | "job";
export type BookingStatus = "pending_payment" | "receipt_submitted" | "approved" | "rejected";

export const CATEGORY_PREFIX: Record<Category, string> = {
  flight: "FLT",
  visa: "VIS",
  cargo: "CRG",
  job: "JOB",
};

/** Tracking stages per category (i18n keys under track.stages.*). */
export const STAGES: Record<Category, string[]> = {
  flight: ["requested", "paymentVerified", "ticketIssued"],
  visa: ["submitted", "biometrics", "embassyReview", "approved"],
  cargo: ["received", "inTransit", "customs", "outForDelivery", "delivered"],
  job: ["registered", "matched", "interview", "placed"],
};

export interface Airline {
  id: string;
  name: string;
  code: string;
  price: number;
  businessPrice: number;
  taxes: number;
  durationMinutes: number;
  stops: string;
  cancellation: string;
  meals: string;
}
export interface FlightRoute {
  id: string;
  from: string;
  to: string;
  scope: "international" | "domestic";
  adjust: number;
}
export interface CargoSettings {
  expressRatePerKg: number;
  standardRatePerKg: number;
  minKg: number;
  expressDays: string;
  standardDays: string;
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
  officialFee: number;
  taxes: number;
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
export interface Settings {
  whatsappNumber: string;
  floatingSupport: boolean;
  bankName: string;
  accountName: string;
  accountNumber: string;
  iban: string;
  mobileMoney: string;
  /** Approximate FX: 1 AED in SAR / KWD (display only). */
  sarPerAed: number;
  kwdPerAed: number;
  remitName: string;
  remitCountry: string;
  remitCity: string;
  remitPhone: string;
  flightServiceFee: number;
  visaServiceFee: number;
  cargoServiceFee: number;
  urgentFlightFee: number;
  expressVisaFee: number;
  cargoTaxPercent: number;
  twoFactor: boolean;
  secondCode: string;
  /** Let customers settle the total in several partial bank transfers. */
  splitPayments: boolean;
}
export interface Quote {
  base: number;
  taxes: number;
  fee: number;
  total: number;
}
export interface DetailRow {
  label: string;
  value: string;
}
export interface CargoManifest {
  senderName: string;
  senderId: string;
  receiverName: string;
  receiverId: string;
  receiverPhone: string;
  categories: string[];
  declaredValue: number;
  weightKg: number;
  tier: "express" | "standard";
  prohibitedConfirmed: boolean;
}
export interface Booking {
  id: string;
  code: string;
  category: Category;
  status: BookingStatus;
  createdAt: string;
  updatedAt: string;
  traveler: { name: string; phone: string };
  payer?: { name: string; phone: string };
  details: DetailRow[];
  quote: Quote;
  receipt?: { image: string; txnId: string; submittedAt: string };
  /** Partial payments (only used when the owner enables split payments). */
  payments?: SplitPayment[];
  stage: number;
  manifest?: CargoManifest;
  rejectionReason?: string;
  source: "self" | "assisted";
}
export interface SplitPayment {
  id: string;
  image: string;
  txnId: string;
  amount: number;
  submittedAt: string;
}
export interface AssistedRequest {
  id: string;
  name: string;
  phone: string;
  service: Category;
  idImage: string;
  notes: string;
  createdAt: string;
  status: "new" | "completed";
  bookingCode?: string;
}
export interface Report {
  id: string;
  ref: string;
  category: string;
  description: string;
  location: string;
  amount: string;
  incidentDate: string;
  evidence?: string;
  contact?: string;
  createdAt: string;
  status: "new" | "reviewing" | "closed";
}
export interface MomentComment {
  id: string;
  author: string;
  text: string;
  createdAt: string;
}
export interface Moment {
  id: string;
  author: string;
  kind: "story" | "delivery";
  text: string;
  image?: string;
  status: "pending" | "approved" | "rejected";
  createdAt: string;
  ownedHere?: boolean;
  likes?: number;
  comments: MomentComment[];
}

/** IDs that the home-screen Agent Checker confirms instantly. */
export const OFFICIAL_AGENTS: Record<string, string> = {
  "MGB-SA-0001": "Super Admin",
  "MGB-ADV-0002": "Official Advisor",
  "MGB-AGT-1001": "Verified Agent — Addis Desk",
  "MGB-AGT-1002": "Verified Agent — Dubai Desk",
};
export interface NewsItem {
  id: string;
  kind: "law" | "news";
  title: string;
  body: string;
  source: string;
  date: string;
}
export interface AppData {
  airlines: Airline[];
  routes: FlightRoute[];
  cargo: CargoSettings;
  visaSteps: VisaStep[];
  visaPrices: VisaPrice[];
  jobs: JobListing[];
  ads: Ad[];
  settings: Settings;
  bookings: Booking[];
  assisted: AssistedRequest[];
  reports: Report[];
  moments: Moment[];
  news: NewsItem[];
  myCodes: string[];
}

/* ---------- Rules ---------- */

export function checkPin(pin: string): boolean {
  return pin.trim() === ADMIN_PIN;
}

export function checkSecondFactor(code: string, settings: Pick<Settings, "twoFactor" | "secondCode">) {
  if (!settings.twoFactor) return true;
  return code.trim() !== "" && code.trim() === settings.secondCode.trim();
}

const round2 = (n: number) => Math.round(n * 100) / 100;

/** Transparent quote: base carrier/official cost + official taxes + service fee. */
export function makeQuote(base: number, taxes: number, fee: number, multiplier = 1): Quote {
  const m = Number.isFinite(multiplier) && multiplier > 0 ? multiplier : 1;
  const b = round2((base || 0) * m);
  const t = round2((taxes || 0) * m);
  const f = round2((fee || 0) * m);
  return { base: b, taxes: t, fee: f, total: round2(b + t + f) };
}

export function flightQuote(
  airline: Airline,
  opts: { cabin: "economy" | "business"; urgent: boolean; route?: FlightRoute; passengers?: number },
  settings: Settings,
): Quote {
  const base = (opts.cabin === "business" ? airline.businessPrice : airline.price) + (opts.route?.adjust ?? 0);
  const fee = settings.flightServiceFee + (opts.urgent ? settings.urgentFlightFee : 0);
  return makeQuote(base, airline.taxes, fee, opts.passengers ?? 1);
}

export function visaQuote(price: VisaPrice, express: boolean, settings: Settings): Quote {
  return makeQuote(
    price.officialFee,
    price.taxes,
    settings.visaServiceFee + (express ? settings.expressVisaFee : 0),
  );
}

/** Billable weight is never below the minimum. */
export function billableKg(kg: number, minKg: number) {
  if (!Number.isFinite(kg) || kg <= 0) return 0;
  return Math.max(kg, minKg || 0);
}

export function cargoQuote(
  kg: number,
  tier: "express" | "standard",
  cargo: CargoSettings,
  settings: Settings,
): Quote {
  const weight = billableKg(kg, cargo.minKg);
  if (!weight) return makeQuote(0, 0, 0);
  const rate = tier === "express" ? cargo.expressRatePerKg : cargo.standardRatePerKg;
  const base = weight * rate;
  return makeQuote(base, (base * settings.cargoTaxPercent) / 100, settings.cargoServiceFee);
}

const CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export function generateCode(category: Category, existing: string[], rand: () => number = Math.random) {
  for (let attempt = 0; attempt < 50; attempt++) {
    let s = "";
    for (let i = 0; i < 4; i++) s += CODE_ALPHABET[Math.floor(rand() * CODE_ALPHABET.length)];
    const code = `MGB-${CATEGORY_PREFIX[category]}-${s}`;
    if (!existing.includes(code)) return code;
  }
  return `MGB-${CATEGORY_PREFIX[category]}-${Date.now().toString(36).slice(-6).toUpperCase()}`;
}

export function generateRef(prefix: string, rand: () => number = Math.random) {
  let s = "";
  for (let i = 0; i < 6; i++) s += CODE_ALPHABET[Math.floor(rand() * CODE_ALPHABET.length)];
  return `${prefix}-${s}`;
}

export function normalizeTxnId(id: string) {
  return id.toUpperCase().replace(/[\s\-_.]/g, "");
}

/** A bank transaction / FT number may be used for one booking only. */
export function isDuplicateTxn(txnId: string, bookings: Booking[], exceptCode?: string) {
  const n = normalizeTxnId(txnId);
  if (!n) return false;
  return bookings.some(
    (b) =>
      b.code !== exceptCode &&
      ((b.receipt && normalizeTxnId(b.receipt.txnId) === n) ||
        (b.payments ?? []).some((p) => normalizeTxnId(p.txnId) === n)),
  );
}

export function paidSoFar(b: Pick<Booking, "payments">): number {
  return Math.round((b.payments ?? []).reduce((sum, p) => sum + (Number(p.amount) || 0), 0) * 100) / 100;
}

export function remainingBalance(b: Booking): number {
  return Math.max(0, Math.round((b.quote.total - paidSoFar(b)) * 100) / 100);
}

export function canEditBooking(b: Pick<Booking, "status">) {
  return b.status === "pending_payment" || b.status === "receipt_submitted" || b.status === "rejected";
}

export function whatsappUrl(message: string, number: string = WHATSAPP_NUMBER): string {
  const digits = number.replace(/\D/g, "") || WHATSAPP_NUMBER;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function formatDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = Math.round(minutes % 60);
  return m ? `${h}h ${m}m` : `${h}h`;
}

export function formatAED(value: number): string {
  return `AED ${value.toLocaleString("en-US", { maximumFractionDigits: 2 })}`;
}

/** Approximate GCC conversions of an AED amount (display only; payment is settled in AED). */
export function convertAED(value: number, rates: { sarPerAed: number; kwdPerAed: number }) {
  return { sar: Math.round(value * rates.sarPerAed * 100) / 100, kwd: Math.round(value * rates.kwdPerAed * 1000) / 1000 };
}

export function formatGCC(value: number, rates: { sarPerAed: number; kwdPerAed: number }): string {
  const c = convertAED(value, rates);
  return `≈ SAR ${c.sar.toLocaleString("en-US", { maximumFractionDigits: 2 })} · KWD ${c.kwd.toLocaleString("en-US", { maximumFractionDigits: 3 })}`;
}

/** Text encoded into invoice / manifest QR codes: readable offline by any scanner. */
export function verificationPayload(b: Booking): string {
  const lines = [
    "MANDELA GLOBAL BRIDGE",
    `CODE: ${b.code}`,
    `STATUS: ${b.status === "approved" ? "PAID & VERIFIED" : b.status.toUpperCase()}`,
    `TRAVELER: ${b.traveler.name}`,
  ];
  if (b.payer) lines.push(`PAYER: ${b.payer.name}`);
  lines.push(`TOTAL: ${formatAED(b.quote.total)}`);
  if (b.receipt) lines.push(`TXN: ${b.receipt.txnId}`);
  if (b.manifest) {
    lines.push(
      `SENDER: ${b.manifest.senderName} / ID ${b.manifest.senderId}`,
      `RECEIVER: ${b.manifest.receiverName} / ID ${b.manifest.receiverId}`,
      `ITEMS: ${b.manifest.categories.join(", ")}`,
      `DECLARED: ${formatAED(b.manifest.declaredValue)}`,
      `WEIGHT: ${b.manifest.weightKg} kg`,
      `PROHIBITED ITEMS: NONE (declared)`,
    );
  }
  return lines.join("\n");
}

/* ---------- Defaults ---------- */

export function makeDefaultSettings(): Settings {
  return {
    whatsappNumber: WHATSAPP_NUMBER,
    floatingSupport: true,
    bankName: "Emirates NBD",
    accountName: "Mandela Global Bridge",
    accountNumber: "1015 0000 0000",
    iban: "AE00 0260 0010 1500 0000 000",
    mobileMoney: "Telebirr: +251 900 000 000",
    sarPerAed: 1.02,
    kwdPerAed: 0.084,
    remitName: "Mandela Global Bridge",
    remitCountry: "UAE",
    remitCity: "Dubai",
    remitPhone: "+971558759646",
    flightServiceFee: 75,
    visaServiceFee: 100,
    cargoServiceFee: 25,
    urgentFlightFee: 150,
    expressVisaFee: 250,
    cargoTaxPercent: 5,
    twoFactor: false,
    secondCode: "",
    splitPayments: false,
  };
}

export function makeDefaultData(): AppData {
  return {
    airlines: [
      {
        id: "et",
        name: "Ethiopian Airlines",
        code: "ET",
        price: 950,
        businessPrice: 3200,
        taxes: 210,
        durationMinutes: 210,
        stops: "Direct · DXB → ADD",
        cancellation: "Refundable with AED 250 fee; free date change up to 24h before",
        meals: "Hot Ethiopian & international meal, soft drinks, coffee",
      },
      {
        id: "ek",
        name: "Emirates",
        code: "EK",
        price: 1420,
        businessPrice: 4800,
        taxes: 265,
        durationMinutes: 225,
        stops: "Direct · DXB → ADD",
        cancellation: "Flex fares fully refundable; Saver fares AED 300 fee",
        meals: "Full gourmet meal, snacks, unlimited drinks",
      },
      {
        id: "fz",
        name: "Flydubai",
        code: "FZ",
        price: 780,
        businessPrice: 2600,
        taxes: 195,
        durationMinutes: 230,
        stops: "Direct · DXB T2 → ADD",
        cancellation: "Lite fares non-refundable; Value fares refundable with fee",
        meals: "Meals on purchase (included on Value & Flex fares)",
      },
      {
        id: "g9",
        name: "Air Arabia",
        code: "G9",
        price: 670,
        businessPrice: 2100,
        taxes: 180,
        durationMinutes: 245,
        stops: "Direct · SHJ → ADD",
        cancellation: "Non-refundable; date change from AED 150",
        meals: "Buy-on-board snacks & hot meals",
      },
    ],
    routes: [
      { id: "r1", from: "Dubai (DXB)", to: "Addis Ababa (ADD)", scope: "international", adjust: 0 },
      { id: "r2", from: "Sharjah (SHJ)", to: "Addis Ababa (ADD)", scope: "international", adjust: -40 },
      { id: "r3", from: "Abu Dhabi (AUH)", to: "Addis Ababa (ADD)", scope: "international", adjust: 60 },
      { id: "r4", from: "Addis Ababa (ADD)", to: "Dire Dawa (DIR)", scope: "domestic", adjust: -520 },
      { id: "r5", from: "Addis Ababa (ADD)", to: "Jimma (JIM)", scope: "domestic", adjust: -540 },
    ],
    cargo: {
      expressRatePerKg: 28,
      standardRatePerKg: 16,
      minKg: 5,
      expressDays: "1–3 days",
      standardDays: "1–3 weeks",
    },
    visaSteps: [
      {
        id: "s1",
        title: "Free consultation",
        description: "Tell us your nationality, purpose and dates.",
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
        title: "Pay with your MGB code",
        description: "Pay only to the official account using your MGB payment code as reference.",
        duration: "1 day",
      },
      {
        id: "s4",
        title: "Official processing",
        description: "Immigration reviews your file. Track every step with your code.",
        duration: "2–5 working days",
      },
      {
        id: "s5",
        title: "Visa issued",
        description: "Receive your e-visa and digital invoice, ready to travel.",
        duration: "Instant",
      },
    ],
    visaPrices: [
      { id: "v1", type: "UAE Tourist Visa – 30 days", officialFee: 300, taxes: 50, processing: "2–3 days" },
      { id: "v2", type: "UAE Tourist Visa – 60 days", officialFee: 550, taxes: 75, processing: "2–3 days" },
      { id: "v3", type: "Visit Visa Extension", officialFee: 450, taxes: 75, processing: "3–5 days" },
      { id: "v4", type: "Employment Visa Support", officialFee: 1200, taxes: 150, processing: "7–14 days" },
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
        title: "Ship to Ethiopia from AED 16/kg",
        subtitle: "Express in 1–3 days or economy in 1–3 weeks",
        link: "/cargo",
        tone: "emerald",
      },
      {
        id: "a2",
        partner: "Partner Travel",
        title: "Dubai → Addis, 4 airlines compared",
        subtitle: "Every fee shown up front",
        link: "/flights",
        tone: "red",
      },
      {
        id: "a3",
        partner: "Visa Desk",
        title: "UAE Tourist Visa, tracked step by step",
        subtitle: "Honest prices, no middlemen",
        link: "/visa",
        tone: "gold",
      },
    ],
    settings: makeDefaultSettings(),
    bookings: [],
    assisted: [],
    reports: [],
    moments: [
      {
        id: "m1",
        author: "Hanna T.",
        kind: "delivery",
        text: "My 23 kg box from Deira reached my mother in Adama in 9 days. Every item arrived safe!",
        status: "approved",
        createdAt: "2026-11-12T09:00:00.000Z",
        comments: [
          { id: "c1", author: "Abdi", text: "Great to hear, same for my family in Jimma.", createdAt: "2026-11-12T12:00:00.000Z" },
        ],
      },
      {
        id: "m2",
        author: "Lensa G.",
        kind: "story",
        text: "First trip home in 3 years. The team explained every fee before I paid — no surprises.",
        status: "approved",
        createdAt: "2026-11-15T15:30:00.000Z",
        comments: [],
      },
    ],
    news: [
      {
        id: "n1",
        kind: "law",
        title: "Work abroad only through registered agencies",
        body: "Ethiopian workers going abroad should register through the official Labour Market Information System (LMIS) and use licensed agencies. Never hand your passport to an unlicensed middleman.",
        source: "Ministry of Labour and Skills (MoLS)",
        date: "2026-10-02",
      },
      {
        id: "n2",
        kind: "law",
        title: "Check your UAE work permit and contract",
        body: "Your employment contract and work permit should be registered with MOHRE. You can verify their status on the official MOHRE website or app.",
        source: "MOHRE",
        date: "2026-09-18",
      },
      {
        id: "n3",
        kind: "news",
        title: "Visa status: use official portals",
        body: "Visa applications and status can be checked on the official ICP and GDRFA Dubai portals. Mandela Global Bridge never charges extra for status checks.",
        source: "Mandela Global Bridge",
        date: "2026-11-01",
      },
    ],
    myCodes: [],
  };
}

function arr<T>(v: unknown, fallback: T[]): T[] {
  return Array.isArray(v) ? (v as T[]) : fallback;
}

/** Merge stored data over defaults so new fields keep working after updates. */
export function mergeStoredData(raw: unknown): AppData {
  const d = makeDefaultData();
  if (!raw || typeof raw !== "object") return d;
  const r = raw as Partial<AppData>;
  return {
    airlines: arr(r.airlines, d.airlines),
    routes: arr(r.routes, d.routes),
    cargo: { ...d.cargo, ...(r.cargo ?? {}) },
    visaSteps: arr(r.visaSteps, d.visaSteps),
    visaPrices: arr(r.visaPrices, d.visaPrices),
    jobs: arr(r.jobs, d.jobs),
    ads: arr(r.ads, d.ads),
    settings: { ...d.settings, ...(r.settings ?? {}) },
    bookings: arr(r.bookings, d.bookings),
    assisted: arr(r.assisted, d.assisted),
    reports: arr(r.reports, d.reports),
    moments: arr(r.moments, d.moments),
    news: arr(r.news, d.news),
    myCodes: arr(r.myCodes, d.myCodes),
  };
}
