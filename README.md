index.html
<!DOCTYPE html>
<html lang="om" dir="ltr">
<head>
  <meta mandela-global-bridge.vercel.app
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>MANDELA GLOBAL BRIDGE • Ethiopia & UAE</title>
  <style>
    :root {
      --emerald: #059669;
      --emerald-dark: #047857;
      --gold: #d97706;
      --blue: #2563eb;
      --bg: #f1f5f9;
      --card: #ffffff;
      --text: #1e293b;
      --danger: #dc2626;
    }
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Segoe UI', system-ui, sans-serif; }
    body { background: var(--bg); color: var(--text); padding-bottom: 85px; }

    /* Header */
    header {
      background: linear-gradient(135deg, #064e3b, var(--emerald));
      color: white; padding: 16px; border-bottom-left-radius: 22px; border-bottom-right-radius: 22px;
      box-shadow: 0 4px 12px rgba(0,0,0,0.12);
    }
    .top-bar { display: flex; justify-content: space-between; align-items: center; }
    .brand-wrap { display: flex; align-items: center; gap: 10px; }
    .logo-badge {
      width: 42px; height: 42px; background: var(--gold); color: white; font-weight: 900;
      font-size: 22px; border-radius: 12px; display: flex; align-items: center; justify-content: center;
      box-shadow: 0 2px 8px rgba(0,0,0,0.2);
    }
    .brand-title { font-weight: 800; font-size: 16px; letter-spacing: 0.4px; }
    .brand-sub { font-size: 11px; opacity: 0.9; }
    .menu-btn {
      background: rgba(255,255,255,0.2); border: none; color: white; font-size: 20px;
      padding: 6px 12px; border-radius: 10px; cursor: pointer;
    }

    /* Flag Bridge */
    .flag-bridge {
      display: flex; justify-content: space-between; align-items: center;
      background: rgba(255,255,255,0.12); margin-top: 12px; padding: 8px 14px; border-radius: 12px;
      font-size: 13px; font-weight: 700;
    }
    .plane-icon { display: inline-block; animation: fly 2s infinite alternate ease-in-out; }
    @keyframes fly { from { transform: translateX(-4px); } to { transform: translateX(4px); } }

    /* Portal Switcher */
    .portal-tabs {
      display: flex; gap: 8px; margin: 14px 15px 10px; background: #e2e8f0; padding: 5px; border-radius: 14px;
    }
    .portal-tab {
      flex: 1; text-align: center; padding: 10px 6px; border-radius: 10px; font-size: 12px;
      font-weight: 800; cursor: pointer; color: #475569; transition: 0.2s;
    }
    .portal-tab.active-tourist { background: var(--emerald); color: white; box-shadow: 0 2px 6px rgba(5,150,105,0.3); }
    .portal-tab.active-work { background: var(--blue); color: white; box-shadow: 0 2px 6px rgba(37,99,235,0.3); }

    /* Container & Card */
    .container { padding: 0 15px; }
    .card {
      background: var(--card); padding: 18px; border-radius: 16px;
      box-shadow: 0 2px 10px rgba(0,0,0,0.05); margin-bottom: 15px;
    }
    .card h3 { font-size: 16px; margin-bottom: 6px; }
    .card p.desc { font-size: 12px; color: #64748b; margin-bottom: 14px; }

    /* Info Box */
    .info-box {
      background: #eff6ff; border-inline-start: 4px solid var(--blue); color: #1e40af;
      padding: 10px 12px; border-radius: 8px; font-size: 12px; margin-bottom: 14px; line-height: 1.4;
    }

    /* Form Elements */
    .form-group { margin-bottom: 12px; }
    .form-group label { display: block; font-size: 12px; font-weight: 700; margin-bottom: 4px; color: #334155; }
    select, input[type="password"], input[type="text"], input[type="tel"], input[type="file"], textarea {
      width: 100%; padding: 10px; border: 1px solid #cbd5e1; border-radius: 10px; font-size: 13px; background: #fff;
    }
    .doc-upload-grid {
      background: #f8fafc; padding: 12px; border-radius: 12px; border: 1px dashed #94a3b8; margin-bottom: 12px;
    }
    .doc-upload-grid h4 { font-size: 13px; color: var(--blue); margin-bottom: 8px; }

    /* Buttons */
    .btn {
      padding: 11px 14px; border: none; border-radius: 10px; font-weight: 700; cursor: pointer;
      font-size: 13px; transition: 0.2s; width: 100%; margin-top: 6px;
    }
    .btn-blue { background: var(--blue); color: white; }
    .btn-emerald { background: var(--emerald); color: white; }
    .btn-gold { background: var(--gold); color: white; }
    .btn-danger { background: var(--danger); color: white; }
    .btn-whatsapp { background: #16a34a; color: white; padding: 6px 10px; font-size: 11px; width: auto; display: inline-block; margin-top: 6px; }
    .btn-del { background: #fee2e2; color: var(--danger); padding: 6px 10px; font-size: 11px; width: auto; display: inline-block; margin-top: 6px; }

    /* Access Lock Box */
    .access-box {
      text-align: center; padding: 25px 15px; background: #f8fafc; border-radius: 14px;
      border: 2px dashed #cbd5e1;
    }
    .access-box .icon { font-size: 36px; margin-bottom: 8px; }

    /* Settings Drawer */
    .settings-drawer {
      position: fixed; top: 0; right: -100%; width: 88%; max-width: 360px; height: 100%;
      background: white; z-index: 1000; padding: 20px; box-shadow: -5px 0 20px rgba(0,0,0,0.25);
      transition: 0.3s ease; overflow-y: auto;
    }
    .settings-drawer.open { right: 0; }
    .close-btn { float: right; font-size: 20px; cursor: pointer; color: #64748b; }
    .setting-item { margin-top: 16px; padding-bottom: 14px; border-bottom: 1px solid #e2e8f0; }
    .setting-item label { display: block; font-size: 12px; font-weight: 700; margin-bottom: 6px; }

    .company-tag {
      display: inline-flex; align-items: center; gap: 6px; background: #dbeafe; color: #1e3a8a;
      padding: 4px 10px; border-radius: 20px; font-size: 11px; font-weight: 700; margin: 3px;
    }
    .company-tag span { cursor: pointer; color: var(--danger); font-weight: 900; }

    /* Bottom Navigation */
    .bottom-nav {
      position: fixed; bottom: 0; left: 0; width: 100%; background: white;
      display: flex; justify-content: space-around; padding: 8px 0;
      box-shadow: 0 -2px 10px rgba(0,0,0,0.06); z-index: 900;
    }
    .b-nav-item {
      display: flex; flex-direction: column; align-items: center; font-size: 11px; font-weight: 700;
      color: #64748b; cursor: pointer; padding: 5px 12px; border-radius: 12px;
    }
    .b-nav-item.active { color: var(--emerald); background: #eef9f3; }
    .b-nav-icon { font-size: 20px; margin-bottom: 2px; }

    /* Records Styling */
    .record-item {
      padding: 12px; background: #f8fafc; margin-bottom: 10px; border-radius: 10px; font-size: 12px;
      border: 1px solid #e2e8f0;
    }
    .rec-work { border-inline-start: 5px solid var(--blue); }
    .rec-tourist { border-inline-start: 5px solid var(--emerald); }
    .badge { padding: 2px 8px; border-radius: 6px; font-size: 10px; font-weight: 800; color: white; }
    .badge-work { background: var(--blue); }
    .badge-tourist { background: var(--emerald); }
  </style>
</head>
<body>

  <header>
    <div class="top-bar">
      <div class="brand-wrap">
        <div class="logo-badge">M</div>
        <div>
          <div class="brand-title">MANDELA GLOBAL BRIDGE</div>
          <div class="brand-sub" id="lblSubtitle">Official Portal • Ethiopia & UAE</div>
        </div>
      </div>
      <button class="menu-btn" onclick="toggleSettings()" title="Admin Settings">☰</button>
    </div>

    <div class="flag-bridge">
      <div class="flag-box">🇪🇹 <span id="lblEth">Itoophiyaa</span></div>
      <div class="flight-track">••• <span class="plane-icon">✈️</span> •••</div>
      <div class="flag-box">🇦🇪 <span id="lblDxb">Dubai (UAE)</span></div>
    </div>
  </header>

  <!-- Settings & Admin Control Drawer -->
  <div id="settingsDrawer" class="settings-drawer">
    <span class="close-btn" onclick="toggleSettings()">✖</span>
    <h3 id="lblSettingsTitle">⚙️ To'annoo Admin</h3>

    <!-- Language Selector -->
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
    </div>.b-nav-item {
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

    <!-- Admin WhatsApp Number Setup -->
    <div class="setting-item">
      <label>📱 Lakkoofsa WhatsApp Admin (Ergamni itti dhufu):</label>
      <input type="tel" id="adminWhatsappInput" placeholder="Fkn: 971501234567" onchange="saveAdminConfig()">
    </div>

    <!-- Admin PIN -->
    <div class="setting-item">
      <label>🔑 Admin PIN Galchi (Default: 1234):</label>
      <input type="password" id="adminPinInput" placeholder="Admin PIN (1234)">
    </div>

    <!-- Control 1: Work Visa & CV Portal (Dirqama Karaa Kee / Ejensii) -->
    <div class="setting-item">
      <label>💼 1. To'annoo Viizaa Hojii & CV (Dirqama Ejensii):</label>
      <button class="btn btn-blue" onclick="setWorkMode('SPECIFIC')">🔑 Ejensii Filatame Qofaaf</button>
      <button class="btn btn-emerald" onclick="setWorkMode('ALL')">🌍 Hundaaf Bani (CV & Work)</button>
      <button class="btn btn-danger" onclick="setWorkMode('LOCKED')">🔒 Kutaa Viizaa Hojii Cufi</button>

      <div style="margin-top:10px;">
        <label>➕ Ejensii Hayyamame & Koodii Uumi:</label>
        <input type="text" id="newCompName" placeholder="Maqaa Ejensii (Fkn: Selam Agency)" style="margin-bottom:5px;">
        <input type="text" id="newCompCode" placeholder="Koodii Iccitii (Fkn: SELAM26)">
        <button class="btn btn-gold" onclick="addCompany()">Dabali</button>
        <div id="allowedCompaniesList" style="margin-top:8px;"></div>
      </div>
    </div>

    <!-- Control 2: Tourist Visa Portal -->
    <div class="setting-item">
      <label>✈️ 2. To'annoo Viizaa Turistii (Tourist Visa):</label>
      <button class="btn btn-emerald" onclick="setTouristMode(true)">🔓 Viizaa Turistii Bani</button>
<!DOCTYPE html>
<html lang="om">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <meta name="theme-color" content="#043923" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <title>MANDELA GLOBAL BRIDGE • Official Enterprise Portal</title>
  <style>
    :root {
      --emerald: #006B3F;
      --emerald-dark: #043923;
      --gold: #FCD116;
      --crimson: #CE1126;
      --dark: #0b0f14;
      --panel: #151c24;
      --bg: #f1f5f9;
      --text: #0f172a;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-tap-highlight-color: transparent; }
    body { background: var(--bg); color: var(--text); padding-bottom: 92px; }

    /* Header */
    header {
      background: linear-gradient(135deg, var(--emerald-dark) 0%, #0d131a 52%, #7a0916 100%);
      color: #fff; padding: 15px 18px 20px; position: sticky; top: 0; z-index: 900;
      border-bottom-left-radius: 28px; border-bottom-right-radius: 28px;
      box-shadow: 0 10px 28px rgba(0,0,0,0.38);
      border-bottom: 2px solid rgba(252, 209, 22, 0.55);
    }
    .top-bar { display: flex; justify-content: space-between; align-items: center; }
    .brand-wrap { display: flex; align-items: center; gap: 10px; }
    .logo-badge {
      width: 42px; height: 42px; border-radius: 13px;
      background: linear-gradient(135deg, var(--gold), #e5b800);
      color: #111; font-weight: 900; font-size: 20px;
      display: flex; align-items: center; justify-content: center;
    }
    .brand-title { font-size: 15px; font-weight: 900; color: var(--gold); letter-spacing: 0.4px; }
    .brand-sub { font-size: 10.5px; color: #e2e8f0; }

    .menu-btn {
      width: 42px; height: 40px; cursor: pointer;
      background: rgba(252, 209, 22, 0.14);
      border: 1.5px solid var(--gold); border-radius: 12px;
      display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4.5px;
    }
    .menu-btn span { display: block; width: 20px; height: 2.5px; background: var(--gold); border-radius: 3px; }

    /* Overlapping Circular Flag Badges */
    .flag-orbit-card {
      margin-top: 14px;
      background: radial-gradient(circle at center, rgba(255,255,255,0.14) 0%, rgba(15,23,42,0.82) 100%);
      border: 1.5px solid rgba(252, 209, 22, 0.7);
      border-radius: 20px; padding: 10px 14px;
      display: flex; align-items: center; justify-content: space-between;
      position: relative; box-shadow: 0 8px 22px rgba(0,0,0,0.45);
    }
    .country-tag {
      font-size: 10px; font-weight: 900; color: var(--gold);
      background: rgba(15, 23, 42, 0.88); padding: 4px 9px;
      border-radius: 10px; border: 1px solid rgba(252,209,22,0.45);
    }
    .circles-wrap { display: flex; align-items: center; justify-content: center; position: relative; height: 64px; }
    .flag-circle-eth {
      width: 62px; height: 62px; border-radius: 50%;
      background: linear-gradient(180deg, #078930 33.3%, #fcdd09 33.3%, #fcdd09 66.6%, #da121a 66.6%);
      border: 3px solid var(--gold); position: relative; z-index: 2; margin-right: -12px;
    }
    .flag-circle-uae {
      width: 62px; height: 62px; border-radius: 50%;
      background: linear-gradient(90deg, #ff0000 28%, transparent 28%),
                  linear-gradient(180deg, #00732f 33.3%, #ffffff 33.3%, #ffffff 66.6%, #000000 66.6%);
      border: 3px solid var(--gold); position: relative; z-index: 3; margin-left: -12px;
    }
    .flying-plane {
      position: absolute; left: 50%; top: 50%;
      width: 38px; height: 38px; border-radius: 50%;
      background: #ffffff; border: 2.5px solid var(--gold);
      display: flex; align-items: center; justify-content: center;
      z-index: 6; animation: flyToDubai 2.5s infinite ease-in-out;
    }
    .flying-plane svg { width: 21px; height: 21px; fill: var(--emerald-dark); transform: rotate(90deg); }
    @keyframes flyToDubai {
      0% { transform: translate(-65%, -50%) scale(0.95); }
      50% { transform: translate(-35%, -53%) scale(1.08); }
      100% { transform: translate(-65%, -50%) scale(0.95); }
    }

    /* Status & User Session Bar */
    .admin-active-bar {
      margin: 10px auto 0; max-width: 492px;
      background: #0f172a; color: var(--gold); border: 1px solid var(--gold);
      border-radius: 12px; padding: 7px 12px; font-size: 11px; font-weight: 700;
      display: flex; justify-content: space-between; align-items: center;
    }

    .container { max-width: 520px; margin: 12px auto; padding: 0 14px; }
    .section { display: none; }
    .section.active { display: block; }

    .card {
      background: #fff; padding: 16px; border-radius: 20px;
      box-shadow: 0 6px 20px rgba(0,0,0,0.06);
      border-top: 4px solid var(--emerald); margin-bottom: 14px;
    }
    .card h3 { font-size: 16px; color: var(--emerald-dark); margin-bottom: 5px; }
    .card p { font-size: 12px; color: #475569; line-height: 1.45; margin-bottom: 12px; }

    /* Account / Profile Card Styling */
    .auth-tabs {
      display: grid; grid-template-columns: 1fr 1fr; gap: 6px;
      background: #e2e8f0; padding: 5px; border-radius: 12px; margin-bottom: 14px;
    }
    .auth-tab {
      padding: 9px; text-align: center; border-radius: 9px;
      font-size: 12.5px; font-weight: 800; cursor: pointer; color: #475569;
    }
    .auth-tab.active { background: var(--emerald-dark); color: var(--gold); }

    .profile-header-box {
      display: flex; align-items: center; gap: 12px;
      background: linear-gradient(135deg, #ecfdf5, #d1fae5);
      border: 1.5px solid #10b981; border-radius: 16px; padding: 12px; margin-bottom: 12px;
    }
    .profile-avatar {
      width: 64px; height: 64px; border-radius: 50%; object-fit: cover;
      border: 2.5px solid var(--emerald-dark); background: #fff;
      display: flex; align-items: center; justify-content: center; font-size: 26px; font-weight: 900; color: var(--emerald-dark);
    }
    .doc-vault-grid {
      display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 10px;
    }
    .doc-item-card {
      background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 12px;
      padding: 8px; text-align: center; font-size: 11px;
    }
    .doc-item-card img {
      width: 100%; height: 95px; object-fit: cover; border-radius: 8px;
      margin-top: 5px; border: 1px solid #94a3b8;
    }

    /* Form & Service Tabs */
    .locked-notice {
      display: none; background: #fef2f2; border: 2px solid #ef4444;
      border-radius: 16px; padding: 16px; text-align: center; color: #991b1b;
    }
    .service-grid {
      display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px;
      background: #e2e8f0; padding: 4px; border-radius: 14px; margin-bottom: 14px;
    }
    .srv-tab {
      padding: 8px 2px; text-align: center; border-radius: 10px;
      font-size: 10px; font-weight: 800; cursor: pointer; color: #475569;
      display: flex; flex-direction: column; align-items: center; gap: 3px;
    }
    .srv-tab.active { background: var(--dark); color: var(--gold); }

    .identity-box { background: #f0fdf4; border: 1.5px solid #bbf7d0; border-radius: 14px; padding: 12px; margin-bottom: 12px; }
    .dynamic-box { background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 14px; padding: 12px; margin-bottom: 12px; }
    .req-checklist {
      background: #eff6ff; border: 1.5px solid #93c5fd; border-radius: 12px;
      padding: 10px 12px; margin-bottom: 10px; font-size: 11.5px; color: #1e3a8a; line-height: 1.55;
    }
    .req-checklist ul { padding-left: 16px; margin-top: 4px; }
    .payment-channel-box { background: #fffbeb; border: 2px solid #f59e0b; border-radius: 14px; padding: 12px; margin-bottom: 12px; }
    .upload-box { background: #f0f9ff; border: 1.5px dashed #0284c7; border-radius: 14px; padding: 12px; margin-bottom: 12px; }
    .uae-law-warning { background: #fef2f2; border: 1.5px solid #f87171; border-radius: 11px; padding: 9px 11px; font-size: 11.5px; color: #991b1b; margin-bottom: 10px; }
    .dynamic-title { font-size: 11px; font-weight: 900; color: var(--emerald-dark); text-transform: uppercase; margin-bottom: 8px; display: block; }

    .field { margin-bottom: 9px; }
    .field label { display: block; font-size: 11.5px; font-weight: 700; color: #1e293b; margin-bottom: 4px; }
    .field input, .field select, .field textarea {
      width: 100%; padding: 10px 11px; border-radius: 10px;
      border: 1.5px solid #cbd5e1; font-size: 13.5px; background: #fff;
    }
    .row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }

    .action-btn {
      width: 100%; padding: 13px; margin-top: 8px;
      background: linear-gradient(135deg, var(--emerald) 0%, #008c52 100%);
      color: #fff; border: none; border-radius: 13px; font-weight: 800; font-size: 14px; cursor: pointer;
    }
    .secondary-btn {
      width: 100%; padding: 11px; margin-top: 8px;
      background: #0f172a; color: var(--gold); border: none; border-radius: 12px;
      font-weight: 800; font-size: 13px; cursor: pointer;
    }

    /* Legal Agreement & Tickets */
    .party-card { background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 14px; padding: 11px; margin-bottom: 10px; }
    .sig-input {
      font-family: 'Brush Script MT', cursive, serif !important;
      font-size: 19px !important; color: #043923; font-weight: bold;
      border-style: dashed !important; border-color: #006B3F !important;
    }
    .ticket-box {
      display: none; margin-top: 14px; background: #ecfdf5;
      border: 2px dashed var(--emerald); border-radius: 16px; padding: 14px; text-align: center;
    }
    .agency-code-pill {
      background: #fef3c7; border: 2px solid #d97706; color: #92400e;
      padding: 8px 12px; border-radius: 11px; font-weight: 900; font-size: 13.5px;
      margin: 8px 0; display: inline-block;
    }
<!DOCTYPE html>
<html lang="om">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <meta name="theme-color" content="#043923" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <title>MANDELA GLOBAL BRIDGE • Official Enterprise Portal</title>
  <style>
    :root {
      --emerald: #006B3F;
      --emerald-dark: #043923;
      --gold: #FCD116;
      --crimson: #CE1126;
      --dark: #0b0f14;
      --panel: #151c24;
      --bg: #f1f5f9;
      --text: #0f172a;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-tap-highlight-color: transparent; }
    body { background: var(--bg); color: var(--text); padding-bottom: 92px; }

    /* Header */
    header {
      background: linear-gradient(135deg, var(--emerald-dark) 0%, #0d131a 52%, #7a0916 100%);
      color: #fff; padding: 15px 18px 20px; position: sticky; top: 0; z-index: 900;
      border-bottom-left-radius: 28px; border-bottom-right-radius: 28px;
      box-shadow: 0 10px 28px rgba(0,0,0,0.38);
      border-bottom: 2px solid rgba(252, 209, 22, 0.55);
    }
    .top-bar { display: flex; justify-content: space-between; align-items: center; }
    .brand-wrap { display: flex; align-items: center; gap: 10px; }
    .logo-badge {
      width: 42px; height: 42px; border-radius: 13px;
      background: linear-gradient(135deg, var(--gold), #e5b800);
      color: #111; font-weight: 900; font-size: 20px;
      display: flex; align-items: center; justify-content: center;
    }
    .brand-title { font-size: 15px; font-weight: 900; color: var(--gold); letter-spacing: 0.4px; }
    .brand-sub { font-size: 10.5px; color: #e2e8f0; }

    .menu-btn {
      width: 42px; height: 40px; cursor: pointer;
      background: rgba(252, 209, 22, 0.14);
      border: 1.5px solid var(--gold); border-radius: 12px;
      display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4.5px;
    }
    .menu-btn span { display: block; width: 20px; height: 2.5px; background: var(--gold); border-radius: 3px; }

    /* Overlapping Circular Flag Badges */
    .flag-orbit-card {
      margin-top: 14px;
      background: radial-gradient(circle at center, rgba(255,255,255,0.14) 0%, rgba(15,23,42,0.82) 100%);
      border: 1.5px solid rgba(252, 209, 22, 0.7);
      border-radius: 20px; padding: 10px 14px;
      display: flex; align-items: center; justify-content: space-between;
      position: relative; box-shadow: 0 8px 22px rgba(0,0,0,0.45);
    }
    .country-tag {
      font-size: 10px; font-weight: 900; color: var(--gold);
      background: rgba(15, 23, 42, 0.88); padding: 4px 9px;
      border-radius: 10px; border: 1px solid rgba(252,209,22,0.45);
    }
    .circles-wrap { display: flex; align-items: center; justify-content: center; position: relative; height: 64px; }
    .flag-circle-eth {
      width: 62px; height: 62px; border-radius: 50%;
      background: linear-gradient(180deg, #078930 33.3%, #fcdd09 33.3%, #fcdd09 66.6%, #da121a 66.6%);
      border: 3px solid var(--gold); position: relative; z-index: 2; margin-right: -12px;
    }
    .flag-circle-uae {
      width: 62px; height: 62px; border-radius: 50%;
      background: linear-gradient(90deg, #ff0000 28%, transparent 28%),
                  linear-gradient(180deg, #00732f 33.3%, #ffffff 33.3%, #ffffff 66.6%, #000000 66.6%);
      border: 3px solid var(--gold); position: relative; z-index: 3; margin-left: -12px;
    }
    .flying-plane {
      position: absolute; left: 50%; top: 50%;
      width: 38px; height: 38px; border-radius: 50%;
      background: #ffffff; border: 2.5px solid var(--gold);
      display: flex; align-items: center; justify-content: center;
      z-index: 6; animation: flyToDubai 2.5s infinite ease-in-out;
    }
    .flying-plane svg { width: 21px; height: 21px; fill: var(--emerald-dark); transform: rotate(90deg); }
    @keyframes flyToDubai {
      0% { transform: translate(-65%, -50%) scale(0.95); }
      50% { transform: translate(-35%, -53%) scale(1.08); }
      100% { transform: translate(-65%, -50%) scale(0.95); }
    }

    /* Status & User Session Bar */
    .admin-active-bar {
      margin: 10px auto 0; max-width: 492px;
      background: #0f172a; color: var(--gold); border: 1px solid var(--gold);
      border-radius: 12px; padding: 7px 12px; font-size: 11px; font-weight: 700;
      display: flex; justify-content: space-between; align-items: center;
    }

    .container { max-width: 520px; margin: 12px auto; padding: 0 14px; }
    .section { display: none; }
    .section.active { display: block; }

    .card {
      background: #fff; padding: 16px; border-radius: 20px;
      box-shadow: 0 6px 20px rgba(0,0,0,0.06);
      border-top: 4px solid var(--emerald); margin-bottom: 14px;
    }
    .card h3 { font-size: 16px; color: var(--emerald-dark); margin-bottom: 5px; }
    .card p { font-size: 12px; color: #475569; line-height: 1.45; margin-bottom: 12px; }

    /* Account / Profile Card Styling */
    .auth-tabs {
      display: grid; grid-template-columns: 1fr 1fr; gap: 6px;
      background: #e2e8f0; padding: 5px; border-radius: 12px; margin-bottom: 14px;
    }
    .auth-tab {
      padding: 9px; text-align: center; border-radius: 9px;
      font-size: 12.5px; font-weight: 800; cursor: pointer; color: #475569;
    }
    .auth-tab.active { background: var(--emerald-dark); color: var(--gold); }

    .profile-header-box {
      display: flex; align-items: center; gap: 12px;
      background: linear-gradient(135deg, #ecfdf5, #d1fae5);
      border: 1.5px solid #10b981; border-radius: 16px; padding: 12px; margin-bottom: 12px;
    }
    .profile-avatar {
      width: 64px; height: 64px; border-radius: 50%; object-fit: cover;
      border: 2.5px solid var(--emerald-dark); background: #fff;
      display: flex; align-items: center; justify-content: center; font-size: 26px; font-weight: 900; color: var(--emerald-dark);
    }
    .doc-vault-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 10px; }
    .doc-item-card { background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 12px; padding: 8px; text-align: center; font-size: 11px; }
    .doc-item-card img { width: 100%; height: 95px; object-fit: cover; border-radius: 8px; margin-top: 5px; border: 1px solid #94a3b8; }

    /* Form & Service Tabs */
    .locked-notice { display: none; background: #fef2f2; border: 2px solid #ef4444; border-radius: 16px; padding: 16px; text-align: center; color: #991b1b; }
    .service-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px; background: #e2e8f0; padding: 4px; border-radius: 14px; margin-bottom: 14px; }
    .srv-tab {
      padding: 8px 2px; text-align: center; border-radius: 10px;
      font-size: 10px; font-weight: 800; cursor: pointer; color: #475569;
      display: flex; flex-direction: column; align-items: center; gap: 3px;
    }
    .srv-tab.active { background: var(--dark); color: var(--gold); }

    .identity-box { background: #f0fdf4; border: 1.5px solid #bbf7d0; border-radius: 14px; padding: 12px; margin-bottom: 12px; }
    .dynamic-box { background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 14px; padding: 12px; margin-bottom: 12px; }
    .req-checklist { background: #eff6ff; border: 1.5px solid #93c5fd; border-radius: 12px; padding: 10px 12px; margin-bottom: 10px; font-size: 11.5px; color: #1e3a8a; line-height: 1.55; }
    .req-checklist ul { padding-left: 16px; margin-top: 4px; }
    .payment-channel-box { background: #fffbeb; border: 2px solid #f59e0b; border-radius: 14px; padding: 12px; margin-bottom: 12px; }
    .upload-box { background: #f0f9ff; border: 1.5px dashed #0284c7; border-radius: 14px; padding: 12px; margin-bottom: 12px; }
    .uae-law-warning { background: #fef2f2; border: 1.5px solid #f87171; border-radius: 11px; padding: 9px 11px; font-size: 11.5px; color: #991b1b; margin-bottom: 10px; }
    .dynamic-title { font-size: 11px; font-weight: 900; color: var(--emerald-dark); text-transform: uppercase; margin-bottom: 8px; display: block; }

    .field { margin-bottom: 9px; }
    .field label { display: block; font-size: 11.5px; font-weight: 700; color: #1e293b; margin-bottom: 4px; }
    .field input, .field select, .field textarea { width: 100%; padding: 10px 11px; border-radius: 10px; border: 1.5px solid #cbd5e1; font-size: 13.5px; background: #fff; }
    .row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }

    .action-btn {
      width: 100%; padding: 13px; margin-top: 8px;
      background: linear-gradient(135deg, var(--emerald) 0%, #008c52 100%);
      color: #fff; border: none; border-radius: 13px; font-weight: 800; font-size: 14px; cursor: pointer;
    }
    .secondary-btn {
      width: 100%; padding: 11px; margin-top: 8px;
      background: #0f172a; color: var(--gold); border: none; border-radius: 12px;
      font-weight: 800; font-size: 13px; cursor: pointer;
    }

    /* Legal Agreement & Tickets */
    .party-card { background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 14px; padding: 11px; margin-bottom: 10px; }
    .sig-input {
      font-family: 'Brush Script MT', cursive, serif !important;
      font-size: 19px !important; color: #043923; font-weight: bold;
      border-style: dashed !important; border-color: #006B3F !important;
    }
    .ticket-box { display: none; margin-top: 14px; background: #ecfdf5; border: 2px dashed var(--emerald); border-radius: 16px; padding: 14px; text-align: center; }
    .agency-code-pill { background: #fef3c7; border: 2px solid #d97706; color: #92400e; padding: 8px 12px; border-radius: 11px; font-weight: 900; font-size: 13.5px; margin: 8px 0; display: inline-block; }
    .ticket-num { font-size: 20px; font-weight: 900; color: var(--emerald-dark); margin: 4px 0; }

