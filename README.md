index.html
<!DOCTYPE html>
<html lang="om" dir="ltr">
<head>
  <meta charset="UTF-8">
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
