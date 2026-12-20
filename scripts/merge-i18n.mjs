import { readFileSync, writeFileSync } from "node:fs";

const read = (p) => JSON.parse(readFileSync(p, "utf8"));
const write = (p, v) => writeFileSync(p, JSON.stringify(v, null, 2) + "\n");

const en = read("src/i18n/locales/en.json");
const om = read("src/i18n/locales/om.json");
const am = read("src/i18n/locales/am.json");
const omMissing = read("src/i18n/locales/_om-missing.json");
const enMissing = read("src/i18n/locales/_en-missing.json");

function isObj(v) { return v !== null && typeof v === "object" && !Array.isArray(v); }

function deepMerge(target, source) {
  for (const [k, v] of Object.entries(source)) {
    if (isObj(v) && isObj(target[k])) deepMerge(target[k], v);
    else target[k] = v;
  }
  return target;
}

// 1. Fill every audited UI key for Oromo (and re-check English for completeness).
deepMerge(om, omMissing);
deepMerge(en, enMissing);

// 2. Content translations for admin-editable defaults (news articles, airline fares, jobs).
const omData = {
  "Work abroad only through registered agencies": "Alaan imalu ejensii galmaa'e qofa fayyadami",
  "Ethiopian workers going abroad should register through the official Labour Market Information System (LMIS) and use licensed agencies. Never hand your passport to an unlicensed middleman.": "Hojjetaan Itoophiyaa biyya alaa imalu sirna LMIS ofirraa bu'aa keessatti ofi galmeessisuu qaba; ejensii hayyamame qofa fayyadama. Paaspoortii kee nama dhaala dhaalaa hin kennini.",
  "Ministry of Labour and Skills (MoLS)": "Ministirii Hojii fi Dandeettii (MoLS)",
  "Check your UAE work permit and contract": "Hayyamni hojii UAE fi waliigaltee kee ilaali",
  "Your employment contract and work permit should be registered with MOHRE. You can verify their status on the official MOHRE website or app.": "Waliigalteen hojii fi hayyamni hojii kee MOHRE irratti galmaa'uu qaba. Iddoo ofirraa bu'aa MOHRE ykn app irratti haala isaanii mirkaneessi.",
  "Visa status: use official portals": "Haala viizaa: iddoo ofirraa bu'aa fayyadami",
  "Visa applications and status can be checked on the official ICP and GDRFA Dubai portals. Mandela Global Bridge never charges extra for status checks.": "Iyyannoo viizaa fi haala isaa iddoo ofirraa bu'aa ICP fi GDRFA Dubaayi irratti ilaalamuu danda'a. Mandela Global Bridge kaffaltii dabalataa ilaalchaaf hin fudhatu.",
  "Direct · DXB → ADD": "Osoo iddoo biraatti hin dhaabin · DXB → ADD",
  "Direct · DXB T2 → ADD": "Osoo iddoo biraatti hin dhaabin · DXB T2 → ADD",
  "Direct · SHJ → ADD": "Osoo iddoo biraatti hin dhaabin · SHJ → ADD",
  "Refundable with AED 250 fee; free date change up to 24h before": "AED 250'n deebii maallaqaa ni kennama; guyyaan imalaa sa'aati 24 dura kaffaltii malee ni jijjiirama",
  "Hot Ethiopian & international meal, soft drinks, coffee": "Nyaata hoo'a Itoophiyaa fi idil-adda, dhaha gogogorii, buna",
  "Flex fares fully refundable; Saver fares AED 300 fee": "Gatii Flex hunda deebii maallaqaa qaba; Gatii Saver AED 300 kaffaltii",
  "Full gourmet meal, snacks, unlimited drinks": "Nyaata gaaffii guutuu, karaa xiqqaa, dhaha daangaa hin qabne",
  "Lite fares non-refundable; Value fares refundable with fee": "Gatii Lite deebii hin qabu; Gatii Value kaffaltiin deebi'a",
  "Meals on purchase (included on Value & Flex fares)": "Nyaata bitamu (Gatii Value fi Flex irratti hammatame)",
  "Non-refundable; date change from AED 150": "Deebii maallaqaa hin qabu; guyyaan jijjiirama AED 150 irraa jalqaba",
  "Buy-on-board snacks & hot meals": "Xiyyaara keessatti bitamu: karaa xiqqaa fi nyaata hoo'a",
  "Dubai, Jebel Ali": "Dubaayi, Jebel Ali",
  "Abu Dhabi": "Abuu Daabii",
  "Sharjah": "Shaarjaa",
  "AED 1,500 + accommodation": "AED 1,500 + ijjara mana",
};
const amData = {
  "Work abroad only through registered agencies": "ወደ ውጭ በሚሄዱበት ጊዜ የተመዘገበ ወኪል ብቻ ይጠቀሙ",
  "Ethiopian workers going abroad should register through the official Labour Market Information System (LMIS) and use licensed agencies. Never hand your passport to an unlicensed middleman.": "ወደ ውጭ የሚሄዱ ኢትዮጵያውያን በኦፊሴላዊው የሥራ ገበያ መረጃ ሥርዓት (LMIS) መመዝገብ እና ፈቃድ ያለው ወኪል ብቻ መጠቀም ይገባል። ፓስፖርትዎን ለፈቃድ በሌለው መካከለኛ አይሰጡ።",
  "Ministry of Labour and Skills (MoLS)": "የሥራና ክህሎት ሚኒስቴር (MoLS)",
  "Check your UAE work permit and contract": "የዩኤሺ የሥራ ፈቃድዎንና ውልዎን ያረጋግጡ",
  "Your employment contract and work permit should be registered with MOHRE. You can verify their status on the official MOHRE website or app.": "የሥራ ውልዎና የሥራ ፈቃድዎ በMOHRE መመዝገብ ይገባል። ሁኔታቸውን በኦፊሴላዊው የMOHRE ድህረ ገጽ ወይም መተግበሪያ ላይ ያረጋግጡ።",
  "Visa status: use official portals": "የቪዛ ሁኔታ፡ ኦፊሴላዊ ፖርታሎችን ይጠቀሙ",
  "Visa applications and status can be checked on the official ICP and GDRFA Dubai portals. Mandela Global Bridge never charges extra for status checks.": "የቪዛ ማመልከቻና ሁኔታውን በኦፊሴላዊው ICP እና GDRFA ዱባይ ፖርታል ላይ ማረጋገጥ ይቻላል። Mandela Global Bridge ለሁኔታ መመልከት ተጨማሪ ክፍያ አይወስድም።",
  "Direct · DXB → ADD": "በቀጥታ · DXB → ADD",
  "Direct · DXB T2 → ADD": "በቀጥታ · DXB T2 → ADD",
  "Direct · SHJ → ADD": "በቀጥታ · SHJ → ADD",
  "Refundable with AED 250 fee; free date change up to 24h before": "በኤዲ 250 ክፍያ ይመለሳል፤ እስከ 24 ሰዓታት በፊት ቀን መቀየር ነጻ ነው",
  "Hot Ethiopian & international meal, soft drinks, coffee": "የኢትዮጵያና ዓለም አቀፍ ትኩስ ምግብ፣ መጠጦች፣ ቡና",
  "Flex fares fully refundable; Saver fares AED 300 fee": "Flex ትሮች ሙሉ በሙሉ ይመለሳሉ፤ Saver ትሮች በኤዲ 300 ክፍያ",
  "Full gourmet meal, snacks, unlimited drinks": "ሙሉ የጎርሜ ምግብ፣ መክሰሶች፣ ያልተወሰኑ መጠጦች",
  "Lite fares non-refundable; Value fares refundable with fee": "Lite ትሮች አይመለሱም፤ Value ትሮች በክፍያ ይመለሳሉ",
  "Meals on purchase (included on Value & Flex fares)": "በግዢያ የሚገዙ ምግቦች (በValue እና Flex ትሮች ላይ ይካተታል)",
  "Non-refundable; date change from AED 150": "አይመለስም፤ ቀን መቀየር ከኤዲ 150 ጀምሮ",
  "Buy-on-board snacks & hot meals": "በአውሮፕላን ላይ የሚሸጡ መክሰሶችና ትኩስ ምግቦች",
  "Dubai, Jebel Ali": "ዱባይ፣ ጀበል አሊ",
  "Abu Dhabi": "አቡዳቢ",
  "Sharjah": "ሻርጃ",
  "AED 1,500 + accommodation": "ኤዲ 1,500 + የቤት ኪራይ",
};
om.data = { ...omData, ...om.data };
am.data = { ...amData, ...am.data };

write("src/i18n/locales/en.json", en);
write("src/i18n/locales/om.json", om);
write("src/i18n/locales/am.json", am);

// 3. Structural audit: every UI key in en must exist in om and am (arrays compared as leaves).
function flatten(obj, prefix = "", out = []) {
  for (const [k, v] of Object.entries(obj)) {
    const key = prefix ? `${prefix}.${k}` : k;
    if (Array.isArray(v)) out.push(key);
    else if (isObj(v)) flatten(v, key, out);
    else out.push(key);
  }
  return out;
}
const enKeys = new Set(flatten(en));
for (const [name, lang] of [["om", om], ["am", am]]) {
  const keys = new Set(flatten(lang));
  const missing = [...enKeys].filter((k) => !keys.has(k));
  console.log(`${name}: ${missing.length} keys missing vs en`, missing.slice(0, 20));
}
