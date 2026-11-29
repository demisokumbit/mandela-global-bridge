<!DOCTYPE html>
<html lang="om">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
  <meta name="theme-color" content="#073B27">
  <meta name="apple-mobile-web-app-capable" content="yes">
  <title>Mandela Global Bridge • Official App</title>
  <style>
    :root {
      --emerald: #006B3F;
      --emerald-dark: #043923;
      --gold: #FCD116;
      --gold-soft: #fff9db;
      --crimson: #CE1126;
      --dark: #0f1419;
      --bg: #f3f5f8;
    }
    * { box-sizing: border-box; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-tap-highlight-color: transparent; }
    body { margin: 0; background: var(--bg); color: #1a1a1a; padding-bottom: 92px; }

    header {
      background: linear-gradient(135deg, var(--emerald-dark) 0%, #0d131a 52%, #7a0916 100%);
      color: white;
      padding: 16px 18px 20px 18px;
      position: sticky;
      top: 0;
      z-index: 900;
      border-bottom-left-radius: 24px;
      border-bottom-right-radius: 24px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.28);
      border-bottom: 2px solid rgba(252, 209, 22, 0.45);
    }
    .top-bar { display: flex; justify-content: space-between; align-items: center; }
    .brand-wrap { display: flex; align-items: center; gap: 10px; }
    .logo-badge {
      width: 40px; height: 40px; border-radius: 12px;
      background: linear-gradient(135deg, var(--gold), #e5b800);
      color: #111; font-weight: 900; font-size: 18px;
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 3px 10px rgba(252,209,22,0.4);
    }
    .brand-title { font-size: 17px; font-weight: 800; color: var(--gold); letter-spacing: 0.5px; }
    .brand-sub { font-size: 11px; color: #d1d5db; margin-top: 1px; }

    .menu-btn {
      font-size: 22px; cursor: pointer;
      background: rgba(255,255,255,0.1);
      backdrop-filter: blur(6px);
      border: 1.5px solid var(--gold);
      color: var(--gold);
      padding: 5px 12px;
      border-radius: 10px;
      transition: 0.2s;
    }
    .menu-btn:active { transform: scale(0.94); }

    .flag-bridge {
      display: flex; align-items: center; justify-content: space-between;
      margin-top: 14px;
      background: rgba(255,255,255,0.08);
      backdrop-filter: blur(8px);
      padding: 8px 18px;
      border-radius: 30px;
      border: 1px solid rgba(252,209,22,0.35);
    }
    .flag-box { font-weight: 700; font-size: 13px; display: flex; align-items: center; gap: 6px; }
    .flight-track { flex: 1; display: flex; align-items: center; justify-content: center; gap: 6px; color: var(--gold); font-size: 12px; }
    .plane-icon { font-size: 20px; animation: flyPlane 2.4s infinite alternate ease-in-out; }
    @keyframes flyPlane { from { transform: translateX(-10px); } to { transform: translateX(10px); } }

    .settings-drawer {
      display: none; position: fixed; top: 0; right: 0; width: 310px; height: 100%;
      background: #11161d; color: white; z-index: 1000; padding: 20px;
      box-shadow: -8px 0 30px rgba(0,0,0,0.6); overflow-y: auto;
    }
    .settings-drawer h3 { color: var(--gold); border-bottom: 1px solid #2a323d; padding-bottom: 10px; margin-top: 0; font-size: 17px; }
    .close-btn { float: right; font-size: 20px; cursor: pointer; color: #ff4d4f; font-weight: bold; }
    .setting-item { margin-bottom: 14px; background: #1a212b; padding: 12px; border-radius: 12px; border: 1px solid #2a3441; }
    .setting-item label { display: block; font-size: 12px; color: var(--gold); margin-bottom: 6px; font-weight: 700; }
    .setting-item select, .setting-item input {
      width: 100%; padding: 9px; border-radius: 8px; border: 1px solid #3a4554; background: #0f1419; color: white; font-size: 13px;
    }
    .setting-btn {
      width: 100%; padding: 10px; background: var(--emerald); color: white; border: none; border-radius: 8px; font-weight: bold; cursor: pointer; margin-top: 8px;
    }

    .container { max-width: 490px; margin: 16px auto; padding: 0 14px; }
    .card {
      background: white; padding: 18px; border-radius: 18px;
      box-shadow: 0 6px 20px rgba(0,0,0,0.05);
      border-top: 4px solid var(--emerald);
      margin-bottom: 16px;
      transition: 0.25s;
    }
    .card h4 { margin: 0 0 12px 0; color: var(--emerald-dark); font-size: 16px; display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #f0f2f5; padding-bottom: 9px; }

    .tiles-grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 10px; margin-bottom: 16px; }
    .tile-card {
      background: white; border: 1.5px solid #e2e8f0; border-radius: 16px; padding: 15px 10px; text-align: center;
      cursor: pointer; transition: all 0.25s ease; box-shadow: 0 3px 10px rgba(0,0,0,0.04);
    }
    .tile-card:hover { transform: translateY(-2px); }
    .tile-card.active {
      background: linear-gradient(135deg, var(--emerald), var(--emerald-dark));
      color: white; border-color: var(--gold);
      box-shadow: 0 6px 16px rgba(0, 107, 63, 0.3);
    }
    .tile-icon { font-size: 26px; display: block; margin-bottom: 6px; }
    .tile-title { font-size: 13px; font-weight: 800; display: block; }
    .tile-desc { font-size: 11px; opacity: 0.85; display: block; margin-top: 3px; }

    .sub-tabs { display: flex; gap: 5px; margin-bottom: 14px; background: #eef2f6; padding: 5px; border-radius: 12px; }
    .sub-btn {
      flex: 1; padding: 9px 6px; border: none; border-radius: 9px; font-weight: 700; font-size: 12px; cursor: pointer; background: transparent; color: #475569; transition: 0.2s;
    }
    .sub-btn.active { background: var(--dark); color: var(--gold); box-shadow: 0 2px 6px rgba(0,0,0,0.18); }

    label { font-size: 12.5px; font-weight: 700; display: block; margin-top: 10px; color: #1e293b; }
    input, select, textarea {
      width: 100%; padding: 10px 12px; margin-top: 5px; border: 1.5px solid #cbd5e1; border-radius: 10px; font-size: 13.5px; background: #f8fafc; transition: 0.2s;
    }
    input:focus, select:focus, textarea:focus { border-color: var(--emerald); outline: none; background: #fff; box-shadow: 0 0 0 3px rgba(0,107,63,0.12); }

    .action-btn {
      width: 100%; padding: 13px; margin-top: 15px;
      background: linear-gradient(135deg, var(--emerald) 0%, #008c52 100%);
      color: white; border: none; border-radius: 12px; font-weight: 800; font-size: 14px; cursor: pointer;
      box-shadow: 0 4px 14px rgba(0, 107, 63, 0.28); transition: 0.2s;
    }
    .action-btn:active { transform: scale(0.98); }

    .info-box { background: #eef9f3; padding: 11px; border-radius: 10px; border-left: 4px solid var(--emerald); font-size: 12px; margin-top: 8px; line-height: 1.5; }
    .warn-box { background: #fffbeb; padding: 11px; border-radius: 10px; border-left: 4px solid var(--crimson); font-size: 12px; margin-top: 8px; line-height: 1.5; }
    .result-box { display: none; margin-top: 14px; padding: 14px; background: #ecfdf5; border: 1.5px solid #10b981; border-radius: 12px; font-size: 13px; line-height: 1.5; }
    .copy-btn { padding: 3px 9px; background: var(--emerald); color: white; border: none; border-radius: 6px; font-size: 11px; cursor: pointer; margin-left: 6px; font-weight: bold; }
    .vault-item { background: #f8fafc; padding: 10px; border-radius: 10px; border: 1px solid #e2e8f0; margin-top: 8px; font-size: 12px; }

    .post-card {
      background: #f8fafc; padding: 12px; border-radius: 12px; border: 1px solid #e2e8f0;
      border-left: 4px solid var(--emerald); margin-bottom: 10px;
    }
    .post-badge { background: var(--emerald); color: white; padding: 2px 8px; border-radius: 6px; font-size: 10.5px; font-weight: 700; }

    .bottom-nav {
      position: fixed; bottom: 0; left: 0; width: 100%;
      background: rgba(255, 255, 255, 0.96); backdrop-filter: blur(10px);
      display: flex; justify-content: space-around; padding: 8px 4px 10px 4px;
      box-shadow: 0 -4px 20px rgba(0,0,0,0.09); z-index: 950;
      border-top: 2px solid var(--emerald);
    }
    .b-nav-item {
      display: flex; flex-direction: column; align-items: center; font-size: 11px; font-weight: 700;
      color: #64748b; cursor: pointer; padding: 5px 10px; border-radius: 12px; transition: 0.2s;
    }
    .b-nav-item.active { color: var(--emerald); background: #eef9f3; }
    .b-nav-icon { font-size: 20px; margin-bottom: 2px; }
  </style>
</head>
<body>

  <header>
    <div class="top-bar">
      <div class="brand-wrap">
        <div class="logo-badge">M</div>
        <div>
          <div class="brand-title">MANDELA GLOBAL BRIDGE</div>
          <div class="brand-sub" id="lblSubtitle">Official Mobile App • Ethiopia & UAE</div>
        </div>
      </div>
      <button class="menu-btn" onclick="toggleSettings()" title="Settings">☰</button>
    </div>

    <div class="flag-bridge">
      <div class="flag-box">🇪🇹 <span id="lblEth">Itoophiyaa</span></div>
      <div class="flight-track">••• <span class="plane-icon">✈️</span> •••</div>
      <div class="flag-box">🇦🇪 <span id="lblDxb">Dubai (UAE)</span></div>
    </div>
  </header>

  <div id="settingsDrawer" class="settings-drawer">
    <span class="close-btn" onclick="toggleSettings()">✖</span>
    <h3 id="lblSettingsTitle">⚙️ Settings & To'annoo</h3>

    <div class="setting-item">
      <label id="lblSelectLang">🌐 Afaan Filadhu (Language):</label>
      <select id="langSelector" onchange="changeLanguage()">
        <option value="om">Afaan Oromoo</option>
        <option value="am">አማርኛ (Amharic)</option>
        <option value="en">English</option>
        <option value="ar">العربية (Arabic)</option>
        <option value="ti">ትግርኛ (Tigrinya)</option>
        <option value="so">Af-Soomaali (Somali)</option>
      </select>
    </div>

    <div class="setting-item">
      <label>🎛️ Appii Cufuu / Banuu (Admin Lock):</label>
      <div style="display:flex; gap:6px; margin-top:5px;">
# Mandela Global Bridge

"Build the complete 'Mandela Apps' mobile web app immediately without asking follow-up questions. Use Pan-African flag colors (emerald green, vibrant gold, bold red, charcoal black) with a golden rising-sun freedom emblem. Include a scalable i18n JSON language switcher at the top right for English (EN), Afaan Oromoo (ORO), and Amharic (አማ), structured so future languages can be added easily.

Home Screen: Show 'Mandela Apps' header, 'Verified Partners' badge, a Partner Ads banner, and 4 modern tappable cards in exact order:
1. Cargo & Shipping (Box icon, Green) -> Opens live kg price calculator, allowed/restricted items list, and Cargo Form linked to WhatsApp +971558759646.
2. Flight Tickets (Airplane icon, Red) -> Opens Airline Comparison cards (Ethiopian Airlines, Emirates, Flydubai, Air Arabia) showing Ticket Price (AED), Flight Speed/Duration, Cancellation/Refund Policy, and In-Flight Feeding/Meals, plus a 'Book via WhatsApp' button (+971558759646).
3. Visa Processing (Passport icon, Gold) -> Opens step-by-step visa process timeline, required documents checklist, prices, and Visa Form linked to WhatsApp +971558759646.
4. Jobs & Agencies (Briefcase icon, Black/Gold) -> Opens step-by-step job guide, required documents, trusted portal links (Indeed UAE, Ogram, MOHRE), and Job Registration Form linked to WhatsApp +971558759646.

Footer Admin Panel: Add a discreet 'Admin' lock button (PIN: 1234) where the owner can Add, Edit, and Delete (CRUD) airlines (prices, speed, cancellation, meals), cargo rate per kg, visa steps/prices, job listings, and ad banners saved in local storage."

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/42aa9d18-7310-4ab3-901f-802e3a6376f8).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
