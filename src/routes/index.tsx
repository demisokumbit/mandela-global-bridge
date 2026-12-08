<!DOCTYPE html>
<html lang="om">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <meta name="theme-color" content="#043923" />
  <meta name="apple-mobile-web-app-capable" content="yes" />
  <title>MANDELA GLOBAL BRIDGE • Official App</title>
  <style>
    :root {
      --emerald: #006B3F;
      --emerald-dark: #043923;
      --gold: #FCD116;
      --crimson: #CE1126;
      --dark: #0f1419;
      --bg: #f1f5f9;
      --text: #0f172a;
    }

    * { box-sizing: border-box; margin: 0; padding: 0; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-tap-highlight-color: transparent; }
    body { background: var(--bg); color: var(--text); padding-bottom: 90px; }

    /* Premium Header: Ethiopia & UAE Split Flags + Flying Airplane */
    header {
      background: linear-gradient(135deg, var(--emerald-dark) 0%, #0d131a 52%, #7a0916 100%);
      color: #fff; padding: 16px 18px 20px; position: sticky; top: 0; z-index: 900;
      border-bottom-left-radius: 24px; border-bottom-right-radius: 24px;
      box-shadow: 0 8px 24px rgba(0,0,0,0.28);
      border-bottom: 2px solid rgba(252, 209, 22, 0.45);
    }
    .top-bar { display: flex; justify-content: space-between; align-items: center; }
    .brand-wrap { display: flex; align-items: center; gap: 10px; }
    .logo-badge {
      width: 42px; height: 42px; border-radius: 12px;
      background: linear-gradient(135deg, var(--gold), #e5b800);
      color: #111; font-weight: 900; font-size: 20px;
      display: flex; align-items: center; justify-content: center;
      box-shadow: 0 3px 10px rgba(252,209,22,0.4);
    }
    .brand-title { font-size: 16px; font-weight: 800; color: var(--gold); letter-spacing: 0.5px; }
    .brand-sub { font-size: 11px; color: #e2e8f0; margin-top: 1px; }

    .menu-btn {
      font-size: 22px; cursor: pointer; background: rgba(255,255,255,0.12);
      border: 1.5px solid var(--gold); color: var(--gold);
      padding: 5px 12px; border-radius: 10px; transition: 0.2s;
    }

    /* Split Flag Banner & Flying Plane */
    .flag-bridge {
      margin-top: 14px; border-radius: 16px; overflow: hidden;
      display: flex; align-items: center; justify-content: space-between;
      position: relative; height: 52px; border: 1.5px solid rgba(252,209,22,0.4);
    }
    .flag-half-eth {
      flex: 1; height: 100%;
      background: linear-gradient(180deg, #078930 33%, #fcdd09 33%, #fcdd09 66%, #da121a 66%);
      display: flex; align-items: center; justify-content: flex-start; padding-left: 12px;
    }
    .flag-half-uae {
      flex: 1; height: 100%;
      background: linear-gradient(180deg, #00732f 33%, #ffffff 33%, #ffffff 66%, #000000 66%);
      border-left: 10px solid #ff0000;
      display: flex; align-items: center; justify-content: flex-end; padding-right: 12px;
    }
    .flag-label {
      background: rgba(15, 23, 42, 0.82); color: #fff; padding: 3px 9px;
      border-radius: 8px; font-size: 11px; font-weight: 800;
    }
    .flying-plane {
      position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%);
      background: #fff; color: #0f172a; width: 38px; height: 38px; border-radius: 50%;
      display: flex; align-items: center; justify-content: center; font-size: 20px;
      box-shadow: 0 3px 12px rgba(0,0,0,0.4); z-index: 3;
      animation: flyBounce 2.2s infinite ease-in-out;
    }
    @keyframes flyBounce {
      0%, 100% { transform: translate(-55%, -50%); }
      50% { transform: translate(-45%, -54%); }
    }

    /* Main Container */
    .container { max-width: 520px; margin: 16px auto; padding: 0 14px; }
    .section { display: none; }
    .section.active { display: block; }

    .card {
      background: #fff; padding: 18px; border-radius: 20px;
      box-shadow: 0 6px 20px rgba(0,0,0,0.06);
      border-top: 4px solid var(--emerald); margin-bottom: 16px;
    }
    .card h3 { font-size: 16px; color: var(--emerald-dark); margin-bottom: 6px; }
    .card p { font-size: 12px; color: #475569; line-height: 1.5; margin-bottom: 12px; }

    /* Sub-tabs */
    .type-tabs {
      display: grid; grid-template-columns: 1fr 1fr; gap: 6px;
      background: #e2e8f0; padding: 5px; border-radius: 13px; margin-bottom: 14px;
    }
    .type-tab {
      padding: 10px; text-align: center; border-radius: 9px;
      font-size: 13px; font-weight: 800; cursor: pointer; color: #475569; transition: 0.2s;
    }
    .type-tab.active {
      background: var(--dark); color: var(--gold); box-shadow: 0 2px 6px rgba(0,0,0,0.18);
    }

    .section-title {
      font-size: 11px; font-weight: 800; color: var(--emerald-dark);
      text-transform: uppercase; letter-spacing: 0.5px;
      border-bottom: 2px solid #ecfdf5; padding-bottom: 5px; margin: 14px 0 10px;
    }

    /* 3 Filling Mode Pills */
    .mode-pills { display: grid; grid-template-columns: repeat(3, 1fr); gap: 6px; margin-bottom: 12px; }
    .pill {
      border: 1.5px solid #cbd5e1; border-radius: 12px; padding: 9px 4px;
      text-align: center; cursor: pointer; font-size: 11px; font-weight: 700;
      background: #f8fafc; color: #475569; transition: 0.2s;
    }
    .pill.active {
      border-color: var(--emerald); background: #ecfdf5; color: var(--emerald-dark);
    }

    .highlight-box { background: #f0fdf4; border: 1.5px solid #bbf7d0; padding: 12px; border-radius: 14px; margin-bottom: 12px; }
    .code-verify-box { background: #eff6ff; border: 1.5px solid #bfdbfe; padding: 11px; border-radius: 12px; margin-bottom: 12px; }
    .renewal-box { background: #fffbeb; border: 1.5px solid #fde68a; padding: 12px; border-radius: 14px; margin-bottom: 12px; }

    .field { margin-bottom: 10px; }
    .field label { display: block; font-size: 12px; font-weight: 700; color: #1e293b; margin-bottom: 4px; }
    .field input, .field select {
      width: 100%; padding: 10px 12px; border-radius: 11px;
      border: 1.5px solid #cbd5e1; font-size: 14px; background: #fff;
    }
    .field input:focus, .field select:focus { border-color: var(--emerald); outline: none; }
    .row-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }

    .action-btn {
      width: 100%; padding: 13px; margin-top: 10px;
      background: linear-gradient(135deg, var(--emerald) 0%, #008c52 100%);
      color: #fff; border: none; border-radius: 13px; font-weight: 800; font-size: 14px; cursor: pointer;
      box-shadow: 0 4px 14px rgba(0, 107, 63, 0.28);
    }

    /* Queue Ticket Preview */
    .ticket-box {
      display: none; margin-top: 14px; background: #ecfdf5;
      border: 2px dashed var(--emerald); border-radius: 16px; padding: 14px; text-align: center;
    }
    .ticket-num { font-size: 22px; font-weight: 900; color: var(--emerald-dark); letter-spacing: 1.5px; margin: 4px 0; }
    .ticket-info { font-size: 12px; color: #334155; line-height: 1.6; }

    /* Dark Premium Settings Drawer */
    .settings-drawer {
      position: fixed; top: 0; right: -100%; width: 330px; height: 100%;
      background: #11161d; color: #fff; z-index: 1000; padding: 20px;
      box-shadow: -8px 0 30px rgba(0,0,0,0.65); overflow-y: auto; transition: 0.3s;
    }
    .settings-drawer.open { right: 0; }
    .settings-drawer h3 { color: var(--gold); border-bottom: 1px solid #2a323d; padding-bottom: 10px; font-size: 16px; }
    .close-btn { float: right; font-size: 20px; cursor: pointer; color: #ff4d4f; font-weight: bold; }
    .setting-item { margin-top: 14px; background: #1a212b; padding: 12px; border-radius: 12px; border: 1px solid #2a3441; }
    .setting-item label { display: block; font-size: 12px; color: var(--gold); margin-bottom: 6px; font-weight: 700; }
    .setting-item select, .setting-item input {
      width: 100%; padding: 8px; border-radius: 8px; border: 1px solid #3a4554; background: #0f1419; color: #fff; font-size: 12.5px;
    }

    .add-row { display: flex; gap: 5px; margin-bottom: 8px; }
    .btn-small-add {
      background: var(--emerald); color: #fff; border: none; padding: 0 10px;
      border-radius: 8px; font-weight: 800; font-size: 12px; cursor: pointer; white-space: nowrap;
    }
    .bulk-row { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-bottom: 8px; }
    .btn-bulk { padding: 8px 6px; border: none; border-radius: 8px; font-weight: 800; font-size: 11px; cursor: pointer; }

    .access-list { display: flex; flex-direction: column; gap: 6px; max-height: 150px; overflow-y: auto; }
    .access-item {
      display: flex; justify-content: space-between; align-items: center;
      background: #0f1419; border: 1px solid #2a3441; padding: 8px 10px; border-radius: 10px;
      font-size: 11px; cursor: pointer;
    }
    .access-item strong { display: block; color: #fff; font-size: 12px; }
    .access-item span { color: #94a3b8; font-size: 10px; }

    .detail-box {
      background: #1a212b; border: 1.5px solid var(--gold); border-radius: 14px; padding: 14px; margin-top: 12px;
    }
    .badge-pill { padding: 3px 8px; border-radius: 20px; font-weight: 800; font-size: 10px; }
    .status-open { background: #dcfce7; color: #15803d; }
    .status-closed { background: #fee2e2; color: #b91c1c; }

    /* Global Lock Overlay */
    #lockOverlay {
      position: fixed; inset: 0; background: #0f1419; color: #fff; z-index: 2000;
      display: none; flex-direction: column; align-items: center; justify-content: center;
      text-align: center; padding: 24px;
    }

    /* Bottom Navigation */
    .bottom-nav {
      position: fixed; bottom: 0; left: 0; width: 100%;
      background: rgba(255, 255, 255, 0.97); backdrop-filter: blur(10px);
      display: flex; justify-content: space-around; padding: 8px 4px 10px;
      box-shadow: 0 -4px 20px rgba(0,0,0,0.09); z-index: 950;
      border-top: 2px solid var(--emerald);
    }
    .b-nav-item {
      display: flex; flex-direction: column; align-items: center; font-size: 11px; font-weight: 700;
