import { describe, expect, it } from "vitest";

import { translateData } from "@/i18n";
import am from "@/i18n/locales/am.json";
import om from "@/i18n/locales/om.json";

describe("Requested Oromo and Amharic translations", () => {
  it("uses the requested Oromo bottom navigation labels", () => {
    expect(om.nav).toEqual({
      home: "Mana",
      track: "Hordofi",
      moments: "Muuxannoo",
      requests: "Gaaffii koo",
      settings: "Qindaa'ina",
      notifications: "Beekamtuu",
    });
  });

  it("uses the requested Amharic My requests label", () => {
    expect(am.nav.requests).toBe("ጥያቄዎቼ");
  });

  it("translates built-in Oromo visa types, durations, jobs and employment types", () => {
    expect(om.data["UAE Tourist Visa – 30 days"]).toBe("Viizaa Turistii UAE – guyyoota 30");
    expect(om.data["2–3 days"]).toBe("guyyoota 2–3");
    expect(om.data["Warehouse Assistant"]).toBe("Gargaaraa Kuusaa Meeshaa");
    expect(om.data["Full-time"]).toBe("Guutuu yeroo");
    expect(om.data.Contract).toBe("Kontiraata");
  });

  it("translates the Amharic cargo and quote labels without mixed English", () => {
    expect(am.cargo.tier).toBe("የመላኪያ ደረጃ");
    expect(am.cargo.billable).toBe("የሚከፈልበት ክብደት");
    expect(am.cargo.declaredValue).toBe("የተገለጸ ዋጋ (AED)");
    expect(am.quote.title).toBe("ግልጽ የዋጋ ዝርዝር");
  });

  it("keeps all ten prohibited cargo categories in both languages", () => {
    expect(om.cargo.restricted).toHaveLength(10);
    expect(am.cargo.restricted).toHaveLength(10);
  });

  it("translates built-in Moments sentences containing punctuation", () => {
    const story = "First trip home in 3 years. The team explained every fee before I paid — no surprises.";
    const delivery = "My 23 kg box from Deira reached my mother in Adama in 9 days. Every item arrived safe!";
    expect(translateData(om, story)).toContain("Imala mana kootti");
    expect(translateData(am, delivery)).toContain("23 ኪሎ");
    expect(translateData(om, "A custom post stays as written.")).toBe("A custom post stays as written.");
  });
});
