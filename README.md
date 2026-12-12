<!DOCTYPE html>
<html lang="om">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <meta name="theme-color" content="#043923" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <title>MANDELA GLOBAL BRIDGE • Official Enterprise Portal</title>
  <style>
    :root { --emerald: #006B3F; --emerald-dark: #043923; --gold: #FCD116; --crimson: #CE1126; --dark: #0b0f14; --bg: #f1f5f9; --text: #0f172a; }
    * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-tap-highlight-color: transparent; }
    body { background: var(--bg); color: var(--text); padding-bottom: 92px; }
    header { background: linear-gradient(135deg, var(--emerald-dark) 0%, #0d131a 52%, #7a0916 100%); color: #fff; padding: 15px 18px 20px; position: sticky; top: 0; z-index: 900; border-bottom-left-radius: 28px; border-bottom-right-radius: 28px; box-shadow: 0 10px 28px rgba(0,0,0,0.38); border-bottom: 2px solid rgba(252, 209, 22, 0.55); }
    .top-bar { display: flex; justify-content: space-between; align-items: center; }
    .brand-wrap { display: flex; align-items: center; gap: 10px; }
    .logo-badge { width: 42px; height: 42px; border-radius: 13px; background: linear-gradient(135deg, var(--gold), #e5b800); color: #111; font-weight: 900; font-size: 20px; display: flex; align-items: center; justify-content: center; }
    .brand-title { font-size: 15px; font-weight: 900; color: var(--gold); letter-spacing: 0.4px; }
    .brand-sub { font-size: 10.5px; color: #e2e8f0; }
    .lang-pill { background: rgba(15, 23, 42, 0.85); color: var(--gold); border: 1.5px solid var(--gold); border-radius: 10px; padding: 6px 8px; font-size: 11px; font-weight: 800; }
    .flag-orbit-card { margin-top: 14px; background: radial-gradient(circle at center, rgba(255,255,255,0.14) 0%, rgba(15,23,42,0.85) 100%); border: 1.5px solid rgba(252, 209, 22, 0.7); border-radius: 20px; padding: 18px 14px 12px; display: flex; align-items: center; justify-content: space-between; position: relative; box-shadow: 0 8px 22px rgba(0,0,0,0.45); }
    .country-tag { font-size: 10px; font-weight: 900; color: var(--gold); background: rgba(15, 23, 42, 0.88); padding: 5px 10px; border-radius: 10px; border: 1px solid rgba(252,209,22,0.45); text-align: center; }
    .circles-wrap { display: flex; align-items: center; justify-content: center; position: relative; height: 70px; width: 125px; }
    .flag-circle-eth { width: 62px; height: 62px; border-radius: 50%; background: linear-gradient(180deg, #078930 33.3%, #fcdd09 33.3%, #fcdd09 66.6%, #da121a 66.6%); border: 3px solid var(--gold); position: relative; z-index: 2; margin-right: -12px; }
    .flag-circle-uae { width: 62px; height: 62px; border-radius: 50%; background: linear-gradient(90deg, #ff0000 28%, transparent 28%), linear-gradient(180deg, #00732f 33.3%, #ffffff 33.3%, #ffffff 66.6%, #000000 66.6%); border: 3px solid var(--gold); position: relative; z-index: 3; margin-left: -12px; }
    .flying-plane { position: absolute; left: 50%; top: -11px; width: 36px; height: 36px; border-radius: 50%; background: #ffffff; border: 2.5px solid var(--gold); display: flex; align-items: center; justify-content: center; z-index: 10; animation: flyToDubai 2.8s infinite ease-in-out; }
    .flying-plane svg { width: 20px; height: 20px; fill: var(--emerald-dark); transform: rotate(90deg); }
    @keyframes flyToDubai { 0% { transform: translateX(-52px) scale(0.95); } 50% { transform: translateX(16px) scale(1.08); } 100% { transform: translateX(-52px) scale(0.95); } }
    .admin-active-bar { margin: 10px auto 0; max-width: 492px; background: #0f172a; color: var(--gold); border: 1px solid var(--gold); border-radius: 12px; padding: 7px 12px; font-size: 11px; font-weight: 700; display: flex; justify-content: space-between; align-items: center; }
    .container { max-width: 520px; margin: 12px auto; padding: 0 14px; }
    .section { display: none; }
    .section.active { display: block; }
    .card { background: #fff; padding: 16px; border-radius: 20px; box-shadow: 0 6px 20px rgba(0,0,0,0.06); border-top: 4px solid var(--emerald); margin-bottom: 14px; }
    .card h3 { font-size: 16px; color: var(--emerald-dark); margin-bottom: 6px; }
    .card p { font-size: 12.5px; color: #475569; line-height: 1.5; margin-bottom: 12px; }
    .info-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; margin-bottom: 12px; }
    .info-box { background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 14px; padding: 11px; cursor: pointer; }
    .info-box-icon { font-size: 22px; margin-bottom: 4px; }
    .info-box-title { font-size: 12.5px; font-weight: 800; color: var(--emerald-dark); }
    .info-box-sub { font-size: 10.5px; color: #64748b; margin-top: 2px; }
    .trust-banner { background: linear-gradient(135deg, #f0fdf4, #dcfce7); border: 1.5px solid #22c55e; border-radius: 14px; padding: 12px; font-size: 12px; color: #14532d; line-height: 1.5; }
    .auth-tabs { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; background: #e2e8f0; padding: 5px; border-radius: 12px; margin-bottom: 14px; }
    .auth-tab { padding: 9px; text-align: center; border-radius: 9px; font-size: 12.5px; font-weight: 800; cursor: pointer; color: #475569; }
    .auth-tab.active { background: var(--emerald-dark); color: var(--gold); }
    .profile-header-box { display: flex; align-items: center; justify-content: space-between; gap: 10px; background: linear-gradient(135deg, #ecfdf5, #d1fae5); border: 1.5px solid #10b981; border-radius: 16px; padding: 12px; margin-bottom: 12px; }
    .profile-left { display: flex; align-items: center; gap: 12px; }
    .profile-avatar { width: 54px; height: 54px; border-radius: 50%; border: 2.5px solid var(--emerald-dark); background: #fff; display: flex; align-items: center; justify-content: center; font-size: 22px; font-weight: 900; color: var(--emerald-dark); }
    .logout-btn { background: #dc2626; color: #fff; border: none; padding: 8px 11px; border-radius: 10px; font-size: 11px; font-weight: 800; cursor: pointer; }
    .doc-vault-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin-top: 10px; }
    .doc-item-card { background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 12px; padding: 10px; text-align: center; font-size: 11px; font-weight: 700; color: #1e293b; }
    .service-grid { display: grid; grid-template-columns: repeat(5, 1fr); gap: 4px; background: #e2e8f0; padding: 4px; border-radius: 14px; margin-bottom: 14px; }
    .srv-tab { padding: 8px 2px; text-align: center; border-radius: 10px; font-size: 10px; font-weight: 800; cursor: pointer; color: #475569; display: flex; flex-direction: column; align-items: center; gap: 3px; }
    .srv-tab.active { background: var(--dark); color: var(--gold); }
    .identity-box { background: #f0fdf4; border: 1.5px solid #bbf7d0; border-radius: 14px; padding: 12px; margin-bottom: 12px; }
    .dynamic-box { background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 14px; padding: 12px; margin-bottom: 12px; }
    .req-checklist { background: #eff6ff; border: 1.5px solid #93c5fd; border-radius: 12px; padding: 10px 12px; margin-bottom: 12px; font-size: 11.5px; color: #1e3a8a; line-height: 1.55; }
    .req-checklist ul { padding-left: 16px; margin-top: 4px; }
    .payment-channel-box { background: #fffbeb; border: 2px solid #f59e0b; border-radius: 14px; padding: 12px; margin-bottom: 12px; }
    .upload-box { background: #f0f9ff; border: 1.5px dashed #0284c7; border-radius: 14px; padding: 12px; margin-bottom: 12px; text-align: center; font-size: 12px; color: #0369a1; }
    .uae-law-warning { background: #fef2f2; border: 1.5px solid #f87171; border-radius: 11px; padding: 9px 11px; font-size: 11.5px; color: #991b1b; margin-bottom: 12px; }
    .dynamic-title { font-size: 11px; font-weight: 900; color: var(--emerald-dark); text-transform: uppercase; margin-bottom: 8px; display: block; }
    .field { margin-bottom: 9px; }
    .field label { display: block; font-size: 11.5px; font-weight: 700; color: #1e293b; margin-bottom: 4px; }
    .field input, .field select { width: 100%; padding: 10px 11px; border-radius: 10px; border: 1.5px solid #cbd5e1; font-size: 13.5px; background: #fff; }
    .row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 9px; }
    .action-btn { width: 100%; padding: 13px; margin-top: 8px; background: linear-gradient(135deg, var(--emerald) 0%, #008c52 100%); color: #fff; border: none; border-radius: 13px; font-weight: 800; font-size: 14px; cursor: pointer; }
    .secondary-btn { width: 100%; padding: 11px; margin-top: 8px; background: #0f172a; color: var(--gold); border: none; border-radius: 12px; font-weight: 800; font-size: 13px; cursor: pointer; }
    .party-card { background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 14px; padding: 11px; margin-bottom: 10px; }
    .sig-input { font-family: 'Brush Script MT', cursive, serif !important; font-size: 19px !important; color: #043923; font-weight: bold; border-style: dashed !important; border-color: #006B3F !important; }
    .ticket-box { display: none; margin-top: 14px; background: #ecfdf5; border: 2px dashed var(--emerald); border-radius: 16px; padding: 14px; text-align: center; }
    .ticket-num { font-size: 20px; font-weight: 900; color: var(--emerald-dark); margin: 4px 0; }
    .bottom-nav { position: fixed; bottom: 0; left: 0; right: 0; height: 70px; background: #0f172a; border-top: 2px solid var(--gold); display: grid; grid-template-columns: repeat(5, 1fr); z-index: 950; }
    .nav-item { display: flex; flex-direction: column; align-items: center; justify-content: center; color: #94a3b8; font-size: 10px; font-weight: 700; cursor: pointer; gap: 3px; }
    .nav-item.active { color: var(--gold); }
  </style>
</head>
<body>
<header>
  <div class="top-bar">
    <div class="brand-wrap">
      <div class="logo-badge">M</div>
      <div>
        <div class="brand-title">MANDELA GLOBAL BRIDGE</div>
        <div class="brand-sub">Official Enterprise Portal • ETH ⇄ UAE</div>
      </div>
    </div>
    <select class="lang-pill" id="langSelect" onchange="changeLang(this.value)">
      <option value="om">OM</option>
      <option value="am">አማ</option>
      <option value="en">EN</option>
    </select>
  </div>
  <div class="flag-orbit-card">
    <div class="country-tag">ETHIOPIA<br>ADD</div>
    <div class="circles-wrap">
      <div class="flying-plane"><svg viewBox="0 0 24 24"><path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/></svg></div>
      <div class="flag-circle-eth"></div>
      <div class="flag-circle-uae"></div>
    </div>
    <div class="country-tag">UAE<br>DXB</div>
  </div>
</header>

<div class="admin-active-bar">
  <span id="sessionBanner">🌐 Daawwannaa Bilisaa (Profile hin gaafatu)</span>
  <span style="text-decoration:underline; cursor:pointer;" onclick="switchNav('account', document.getElementById('nav-account'))">Akkaawuntii</span>
</div>

<div class="container">
  <div id="sec-info" class="section active">
    <div class="card">
      <h3>🌍 Baga Gara Mandela Global Bridge Dhuftan</h3>
      <p>Appiin kun walitti hidhamiinsa daldalaa, imalaa, hojii, fi kaargoo seera-qabeessa <strong>Itoophiyaa fi UAE (Dubai)</strong> gidduutti gaggeeffamu salphisuu fi hattummaa ittisuuf kan qophaa'eedha. Dursa tajaajilawwan jiran bilisaan ilaalaa!</p>
      <div class="info-grid">
        <div class="info-box" onclick="goToService('flight')"><div class="info-box-icon">✈️</div><div class="info-box-title">Tikkeettii Xiyyaaraa</div><div class="info-box-sub">Addis Ababa ⇄ Dubai gatii madaalawaan</div></div>
        <div class="info-box" onclick="goToService('work')"><div class="info-box-icon">💼</div><div class="info-box-title">Viizaa Hojii (UAE)</div><div class="info-box-sub">Eejensiiwwan mirkanaa'an waliin</div></div>
        <div class="info-box" onclick="goToService('visit')"><div class="info-box-icon">🌴</div><div class="info-box-title">Viizaa Daawwannaa</div><div class="info-box-sub">Turmaata guyyaa 30 fi 60</div></div>
        <div class="info-box" onclick="goToService('cargo')"><div class="info-box-icon">📦</div><div class="info-box-title">Ergaa Kaargoo</div><div class="info-box-sub">Meeshaa amanamummaan erguu</div></div>
      </div>
      <div class="trust-banner">
        <strong>🛡️ Maaliif Mandela Global Bridge Filattu?</strong><br>
        • Daldala seeraan alaa fi gowwoomsaa viizaa ni ittisa.<br>
        • Kaffaltiin karaa baankii mirkanaa'aa (CBE / UAE Bank) qofa.<br>
        • Otoo galmaa'uu hin dirqamin tajaajila hunda sakatta'uu dandeessu.
      </div>
      <button class="secondary-btn" onclick="goToService('flight')">Tajaajilawwan Sakatta'i →</button>
    </div>
  </div>

  <div id="sec-services" class="section">
    <div class="service-grid">
      <div class="srv-tab active" id="tab-flight" onclick="selectService('flight', this)">✈️<span>Xiyyaara</span></div>
      <div class="srv-tab" id="tab-work" onclick="selectService('work', this)">💼<span>Hojii</span></div>
      <div class="srv-tab" id="tab-visit" onclick="selectService('visit', this)">🌴<span>Daawwii</span></div>
      <div class="srv-tab" id="tab-cargo" onclick="selectService('cargo', this)">📦<span>Kaargoo</span></div>
      <div class="srv-tab" id="tab-legal" onclick="selectService('legal', this)">⚖️<span>Seera</span></div>
    </div>
    <div class="card">
      <h3 id="srv-title">✈️ Tikkeettii Xiyyaaraa (ADD ⇄ DXB)</h3>
      <p id="srv-desc">Ulaagaalee barbaachisan ilaalaa; yeroo ajajachuu barbaaddan odeeffannoo keessan guutaa.</p>
      <div class="uae-law-warning">⚠️ <strong>Hubachiisa Seeraa:</strong> Odeeffannoon Paaspoortii fi Eenyummaa keessan seera UAE fi Itoophiyaa waliin walsimuu qaba.</div>
      
        <span class="dynamic-title">1. Odeeffannoo Eenyummaa Fayyadamaa</span>
        <div class="field"><label>Maqaa Guutuu (Akka Paaspoortiitti)</label><input type="text" id="custName" placeholder="Fkn: Demiso Kumsa Eba" /></div>
        <div class="row-2">
          <div class="field"><label>Lakk. Paaspoortii</label><input type="text" id="passNum" placeholder="EP1234567" /></div>
          <div class="field"><label>Lakk. Bilbilaa (UAE / ETH)</label><input type="tel" id="custPhone" placeholder="+971 / +251..." /></div>
        </div>
      </div>
      <div class="dynamic-box" id="dynamic-fields">
        <span class="dynamic-title">2. Bal'ina Tajaajilaa</span>
        <div class="row-2">
          <div class="field"><label>Kallattii Imalaa</label><select><option>Addis Ababa (ADD) → Dubai (DXB)</option><option>Dubai (DXB) → Addis Ababa (ADD)</option></select></div>
          <div class="field"><label>Guyyaa Imalaa</label><input type="date" /></div>
        </div>
      </div>
      <div class="req-checklist"><strong>📋 Waraqaaalee Barbaachisan (Checklist):</strong><ul><li>Paaspoortii yeroon isaa hin darbine (ji'a 6 ol kan hafe)</li><li>Suuraa Paaspoortii qulqulluu (Scan / Photo)</li></ul></div>
      <div class="upload-box">📎 <strong>Sanada Olkaa'i (Upload Passport / ID)</strong><br><input type="file" style="margin-top:6px; font-size:11px;" /></div>
      <div class="payment-channel-box"><span class="dynamic-title">💳 Karaa Kaffaltii (Commission Model)</span><div class="field" style="margin-bottom:0;"><select><option>Commercial Bank of Ethiopia (CBE)</option><option>UAE Bank Transfer / Al Ansari Exchange</option><option>Telebirr / Chapa Verified</option></select></div></div>
      <button class="action-btn" onclick="submitBooking()">Galmee Mirkaneeffadhu & Koodii Argadhu</button>
      <div class="ticket-box" id="ticketResult"><div style="font-size:12px; font-weight:800; color:#043923;">✅ GALMEEN KEESSAN MIRKANAA'EERA</div><div class="ticket-num" id="refCode">MGB-94821</div><div style="font-size:13px; font-weight:800;" id="ticketName">Fayyadamaa Kabajamaa</div></div>
    </div>
  </div>
  <div id="sec-track" class="section">
    <div class="card">
      <h3>🔍 Viizaa fi Kaargoo Hordofi</h3>
      <p>Koodii galmee galchuun adeemsa hojii keessanii kallattiin hordofaa (Profile hin gaafatu).</p>
      <div class="field"><label>Koodii Hordoffii (Fkn: MGB-94821)</label><input type="text" id="trackInput" placeholder="MGB-XXXXX" /></div>
      <button class="action-btn" onclick="checkTracking()">Sadarkaa Hojii Ilaali</button>
      <div id="trackOutput" style="margin-top:12px; font-size:12.5px; font-weight:700; color:#043923;"></div>
    </div>
  </div>

  <div id="sec-account" class="section">
    <div class="card" id="auth-forms-container">
      <div class="auth-tabs"><div class="auth-tab active" id="tab-reg" onclick="switchAuthTab('register')">Akkaawuntii Haaraa</div><div class="auth-tab" id="tab-log" onclick="switchAuthTab('login')">Seeni (Login)</div></div>
      <div id="form-register">
        <h3>👤 Piroofaayilii Mataa Keetii Banadhu</h3>
        <p>Odeeffannoo kee olkaa'achuuf akkaawuntii uumi. Namni biraas bilbila kanarratti kan mataa isaa banachuu danda'a.</p>
        <div class="field"><label>Maqaa Guutuu</label><input type="text" id="regName" placeholder="Fkn: Demiso Kumsa" /></div>
        <div class="field"><label>Lakk. Bilbilaa (Username)</label><input type="tel" id="regPhone" placeholder="+9715XXXXXXXX" /></div>
        <div class="field"><label>Lakk. Paaspoortii (Fedhiidhaan)</label><input type="text" id="regPassport" placeholder="EP1234567" /></div>
        <div class="field"><label>Jecha Darbii (PIN)</label><input type="password" id="regPin" placeholder="****" /></div>
        <button class="action-btn" onclick="registerUser()">Akkaawuntii Uumi & Seeni</button>
      </div>
      <div id="form-login" style="display:none;">
        <h3>🔐 Akkaawuntii Keetti Seeni</h3>
        <div class="field"><label>Lakk. Bilbilaa</label><input type="tel" id="loginPhone" placeholder="+9715XXXXXXXX" /></div>
        <div class="field"><label>Jecha Darbii (PIN)</label><input type="password" id="loginPin" placeholder="****" /></div>
        <button class="action-btn" onclick="loginUser()">Seeni (Login)</button>
      </div>
    </div>
    <div class="card" id="logged-in-profile" style="display:none;">
      <div class="profile-header-box">
        <div class="profile-left"><div class="profile-avatar" id="profAvatar">M</div><div><div style="font-size:14.5px; font-weight:900; color:#043923;" id="profName">Maqaa Fayyadamaa</div><div style="font-size:11.5px; color:#065f46;" id="profPhone">Bilbila • Verified</div></div></div>
        <button class="logout-btn" onclick="logoutUser()">🚪 Ba'i (Logout)</button>
      </div>
      <div class="doc-vault-grid"><div class="doc-item-card">🛂 Paaspoortii<br><span style="color:#10b981;" id="profPassport">● Galmaa'eera</span></div><div class="doc-item-card">🪪 Bakka Jireenyaa<br><span style="color:#0284c7;">● Ethiopia ⇄ UAE</span></div></div>
    </div>
  </div>

  <div id="sec-admin" class="section">
    <div class="card">
      <h3>🛡️ Admin Analytics & Commission</h3>
      <div class="row-2">
        <div class="party-card" style="text-align:center;"><div style="font-size:22px; font-weight:900; color:var(--emerald);" id="statUsers">0</div><div style="font-size:11px; font-weight:700;">Fayyadamtoota</div></div>
        <div class="party-card" style="text-align:center;"><div style="font-size:22px; font-weight:900; color:#d97706;" id="statTotal">14</div><div style="font-size:11px; font-weight:700;">Galmee Tajaajilaa</div></div>
      </div>
    </div>
  </div>
</div>

<div class="bottom-nav">
  <div class="nav-item active" onclick="switchNav('info', this)">ℹ️<span>Odeeffannoo</span></div>
  <div class="nav-item" id="nav-services" onclick="switchNav('services', this)">🏠<span>Tajaajila</span></div>
  <div class="nav-item" onclick="switchNav('track', this)">🔍<span>Hordoffii</span></div>
  <div class="nav-item" id="nav-account" onclick="switchNav('account', this)">👤<span>Akkaawuntii</span></div>
  <div class="nav-item" onclick="switchNav('admin', this)">🛡️<span>Admin</span></div>
</div>

<script>
  let bookingCount = 14;
  let usersDB = JSON.parse(localStorage.getItem('mgb_users') || '[]');
  let currentUser = JSON.parse(localStorage.getItem('mgb_current_user') || 'null');
  function goToService(type) { switchNav('services', document.getElementById('nav-services')); const tabEl = document.getElementById('tab-' + type); if (tabEl) selectService(type, tabEl); }
  function switchAuthTab(mode) { document.getElementById('tab-reg').classList.toggle('active', mode === 'register'); document.getElementById('tab-log').classList.toggle('active', mode === 'login'); document.getElementById('form-register').style.display = mode === 'register' ? 'block' : 'none'; document.getElementById('form-login').style.display = mode === 'login' ? 'block' : 'none'; }
  function registerUser() { const name = document.getElementById('regName').value.trim(); const phone = document.getElementById('regPhone').value.trim(); const passport = document.getElementById('regPassport').value.trim(); const pin = document.getElementById('regPin').value.trim(); if (!name || !phone || !pin) { alert('Maaloo Maqaa, Lakk. Bilbilaa, fi PIN guutaa!'); return; } if (usersDB.find(u => u.phone === phone)) { alert('Lakk. bilbilaa kun dursee galmaa\'eera!'); switchAuthTab('login'); return; } const newUser = { name, phone, passport, pin }; usersDB.push(newUser); localStorage.setItem('mgb_users', JSON.stringify(usersDB)); localStorage.setItem('mgb_current_user', JSON.stringify(newUser)); currentUser = newUser; updateUserUI(); alert('✅ Baga nagaan dhuftan, ' + name + '!'); }
  function loginUser() { const phone = document.getElementById('loginPhone').value.trim(); const pin = document.getElementById('loginPin').value.trim(); const found = usersDB.find(u => u.phone === phone && u.pin === pin); if (!found) { alert('❌ Lakk. Bilbilaa ykn PIN dogoggora!'); return; } localStorage.setItem('mgb_current_user', JSON.stringify(found)); currentUser = found; updateUserUI(); }
  function logoutUser() { localStorage.removeItem('mgb_current_user'); currentUser = null; document.getElementById('custName').value = ''; document.getElementById('custPhone').value = ''; document.getElementById('passNum').value = ''; updateUserUI(); alert('🚪 Akkaawuntii keessaa baataniittu.'); }
  function updateUserUI() { const authBox = document.getElementById('auth-forms-container'); const profBox = document.getElementById('logged-in-profile'); const banner = document.getElementById('sessionBanner'); document.getElementById('statUsers').innerText = usersDB.length; if (currentUser) { authBox.style.display = 'none'; profBox.style.display = 'block'; document.getElementById('profName').innerText = currentUser.name; document.getElementById('profPhone').innerText = currentUser.phone + ' • Verified'; document.getElementById('profAvatar').innerText = currentUser.name.charAt(0).toUpperCase(); document.getElementById('profPassport').innerText = '● ' + (currentUser.passport || 'Galmaa\'eera'); banner.innerText = '🟢 ' + currentUser.name + ' (Online)'; document.getElementById('custName').value = currentUser.name; document.getElementById('custPhone').value = currentUser.phone; document.getElementById('passNum').value = currentUser.passport || ''; } else { authBox.style.display = 'block'; profBox.style.display = 'none'; banner.innerText = '🌐 Daawwannaa Bilisaa (Profile hin gaafatu)'; } }
  function switchNav(secId, el) { document.querySelectorAll('.section').forEach(s => s.classList.remove('active')); document.getElementById('sec-' + secId).classList.add('active'); document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active')); if (el) el.classList.add('active'); }
  function selectService(type, el) { document.querySelectorAll('.srv-tab').forEach(t => t.classList.remove('active')); el.classList.add('active'); const title = document.getElementById('srv-title'); const dyn = document.getElementById('dynamic-fields'); if (type === 'flight') { title.innerText = '✈️ Tikkeettii Xiyyaaraa (ADD ⇄ DXB)'; dyn.innerHTML = `<span class="dynamic-title">2. Bal'ina Tajaajilaa</span><div class="row-2"><div class="field"><label>Kallattii</label><select><option>Addis Ababa → Dubai</option><option>Dubai → Addis Ababa</option></select></div><div class="field"><label>Guyyaa</label><input type="date" /></div></div>`; } else if (type === 'work') { title.innerText = '💼 Hordoffii Viizaa Hojii (UAE Work Visa)'; dyn.innerHTML = `<span class="dynamic-title">2. Gosa Viizaa Hojii</span><div class="field"><label>Damee Hojii</label><select><option>Hospitality & Service</option><option>Logistics & Driving</option><option>Technical</option></select></div>`; } else if (type === 'visit') { title.innerText = '🌴 Viizaa Daawwannaa (Tourism Visa)'; dyn.innerHTML = `<span class="dynamic-title">2. Turmaata</span><div class="field"><label>Yeroo</label><select><option>30 Days Tourist Visa</option><option>60 Days Tourist Visa</option></select></div>`; } else if (type === 'cargo') { title.innerText = '📦 Ergaa Kaargoo (Dubai ⇄ Addis Ababa)'; dyn.innerHTML = `<span class="dynamic-title">2. Meeshaa</span><div class="row-2"><div class="field"><label>KG</label><input type="number" placeholder="20" /></div><div class="field"><label>Gosa</label><input type="text" placeholder="Uffata" /></div></div>`; } else if (type === 'legal') { title.innerText = '⚖️ Waliigaltee Seeraa & Mallattoo'; dyn.innerHTML = `<span class="dynamic-title">2. Waliigaltee</span><div class="party-card"><div class="field"><label>Mallattoo</label><input type="text" class="sig-input" placeholder="Mallattoo..." /></div></div>`; } }
