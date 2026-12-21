/**
 * ACCA Level 2 (FA1) – Double-Entry Bookkeeping (Bilingual Interactive Study Guide)
 * Converted from acca_level_2_double_entry_bookkeeping.html to a standalone .js file.
 *
 * Usage in any HTML page:
 *   <script src="acca_level_2_double_entry_bookkeeping.js"></script>
 */
(function () {
  function initAccaDoubleEntry() {
    // 1. Set Document Title
    document.title = 'ACCA Level 2 (FA1) – Double-Entry Bookkeeping | နှစ်ထပ်စာရင်းသွင်းစနစ်';

    // 2. Inject Google Fonts (Inter & Noto Sans Myanmar)
    const preconnect1 = document.createElement('link');
    preconnect1.rel = 'preconnect';
    preconnect1.href = 'https://fonts.googleapis.com';
    document.head.appendChild(preconnect1);

    const preconnect2 = document.createElement('link');
    preconnect2.rel = 'preconnect';
    preconnect2.href = 'https://fonts.gstatic.com';
    preconnect2.crossOrigin = 'anonymous';
    document.head.appendChild(preconnect2);

    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Noto+Sans+Myanmar:wght@400;500;600;700&display=swap';
    document.head.appendChild(fontLink);

    // 3. Inject CSS Styles
    const styleEl = document.createElement('style');
    styleEl.textContent = `/* =========================================
       DESIGN TOKENS & RESET
       ========================================= */
    :root {
      --navy: #0f172a;
      --navy-light: #1e293b;
      --slate-blue: #1e3a8a;
      --slate-blue-hover: #1d4ed8;
      --emerald: #059669;
      --emerald-bg: #ecfdf5;
      --emerald-border: #a7f3d0;
      --amber: #d97706;
      --amber-bg: #fffbeb;
      --amber-border: #fde68a;
      --rose: #e11d48;
      --rose-bg: #fff1f2;
      --rose-border: #fecdd3;
      --bg: #f8fafc;
      --card: #ffffff;
      --text-main: #0f172a;
      --text-muted: #475569;
      --border: #e2e8f0;
      --radius: 14px;
      --radius-sm: 8px;
      --shadow-sm: 0 1px 3px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.04);
      --shadow-md: 0 6px 20px rgba(15, 23, 42, 0.08);
      --transition: all 0.22s ease;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    html {
      scroll-behavior: smooth;
    }

    body {
      font-family: 'Inter', 'Noto Sans Myanmar', sans-serif;
      background-color: var(--bg);
      color: var(--text-main);
      line-height: 1.65;
      font-size: 15px;
      -webkit-font-smoothing: antialiased;
    }

    .mm {
      font-family: 'Noto Sans Myanmar', 'Inter', sans-serif;
      line-height: 1.85;
    }

    /* =========================================
       HEADER & HERO
       ========================================= */
    .hero {
      background: linear-gradient(135deg, var(--navy) 0%, var(--slate-blue) 100%);
      color: #ffffff;
      padding: 2.25rem 1.25rem 1.75rem;
      text-align: center;
      position: relative;
      overflow: hidden;
    }

    .hero-inner {
      max-width: 1080px;
      margin: 0 auto;
      position: relative;
      z-index: 1;
    }

    .badge {
      display: inline-block;
      background: rgba(255, 255, 255, 0.14);
      border: 1px solid rgba(255, 255, 255, 0.25);
      color: #fde68a;
      font-size: 0.78rem;
      font-weight: 700;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      padding: 0.3rem 0.85rem;
      border-radius: 999px;
      margin-bottom: 0.85rem;
    }

    .hero h1 {
      font-size: clamp(1.5rem, 3.8vw, 2.35rem);
      font-weight: 800;
      line-height: 1.25;
      margin-bottom: 0.45rem;
    }

    .hero .subtitle-mm {
      font-size: clamp(1rem, 2.4vw, 1.25rem);
      color: #cbd5e1;
      font-weight: 500;
      margin-bottom: 1rem;
    }

    .hero-meta {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 0.6rem;
      font-size: 0.82rem;
      color: #e2e8f0;
    }

    .hero-meta span {
      background: rgba(15, 23, 42, 0.35);
      padding: 0.3rem 0.75rem;
      border-radius: 999px;
    }

    /* =========================================
       STICKY NAVIGATION TABS
       ========================================= */
    .sticky-nav {
      position: sticky;
      top: 0;
      z-index: 50;
      background: rgba(255, 255, 255, 0.96);
      backdrop-filter: blur(8px);
      border-bottom: 1px solid var(--border);
      box-shadow: var(--shadow-sm);
    }

    .nav-container {
      max-width: 1120px;
      margin: 0 auto;
      display: flex;
      gap: 0.4rem;
      overflow-x: auto;
      padding: 0.65rem 1rem;
      scrollbar-width: none;
    }

    .nav-container::-webkit-scrollbar {
      display: none;
    }

    .tab-btn {
      flex: 0 0 auto;
      border: 1px solid transparent;
      background: transparent;
      color: var(--text-muted);
      font-family: 'Inter', 'Noto Sans Myanmar', sans-serif;
      font-size: 0.86rem;
      font-weight: 600;
      padding: 0.55rem 1rem;
      border-radius: 999px;
      cursor: pointer;
      transition: var(--transition);
      white-space: nowrap;
    }

    .tab-btn:hover {
      background: #f1f5f9;
      color: var(--navy);
    }

    .tab-btn.active {
      background: var(--slate-blue);
      color: #ffffff;
      box-shadow: 0 3px 10px rgba(30, 58, 138, 0.25);
    }

    /* =========================================
       MAIN CONTAINER & SECTIONS
       ========================================= */
    .container {
      max-width: 1120px;
      margin: 0 auto;
      padding: 1.75rem 1rem 4rem;
    }

    .tab-panel {
      display: none;
      animation: fadeIn 0.28s ease;
    }

    .tab-panel.active {
      display: block;
    }

    @keyframes fadeIn {
      from {
        opacity: 0;
        transform: translateY(8px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .section-header {
      margin-bottom: 1.5rem;
    }

    .section-header h2 {
      font-size: clamp(1.25rem, 2.5vw, 1.6rem);
      color: var(--navy);
      font-weight: 800;
      margin-bottom: 0.25rem;
    }

    .section-header p {
      color: var(--text-muted);
      font-size: 0.94rem;
    }

    /* =========================================
       CARDS & SENTENCE TRANSLATION PAIRS
       ========================================= */
    .card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 1.35rem;
      box-shadow: var(--shadow-sm);
      margin-bottom: 1.25rem;
    }

    .card-title {
      font-size: 1.08rem;
      font-weight: 700;
      color: var(--slate-blue);
      margin-bottom: 1rem;
      padding-bottom: 0.6rem;
      border-bottom: 2px solid #f1f5f9;
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 0.5rem;
    }

    .sentence-list {
      display: flex;
      flex-direction: column;
      gap: 0.85rem;
    }

    .sentence-pair {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      padding: 0.95rem 1.05rem;
      border-radius: var(--radius-sm);
      background: #f8fafc;
      border-left: 4px solid var(--slate-blue);
    }

    .sentence-en {
      font-size: 0.93rem;
      color: var(--navy);
      font-weight: 500;
    }

    .sentence-mm {
      font-size: 0.93rem;
      color: #1e293b;
      padding-left: 0.85rem;
      border-left: 1px dashed #cbd5e1;
    }

    .journal-callout {
      background: linear-gradient(135deg, var(--emerald-bg) 0%, #f0fdf4 100%);
      border: 1px solid var(--emerald-border);
      border-radius: var(--radius);
      padding: 1.25rem;
      margin-top: 1.15rem;
    }

    .journal-box {
      background: var(--navy);
      color: #f8fafc;
      font-family: 'Courier New', monospace;
      font-size: 1rem;
      font-weight: 700;
      padding: 1rem 1.2rem;
      border-radius: var(--radius-sm);
      margin: 0.6rem 0 0.85rem;
      overflow-x: auto;
    }

    .journal-box .dr {
      color: #6ee7b7;
    }
    .journal-box .cr {
      color: #fcd34d;
    }

    .tip-box {
      background: var(--amber-bg);
      border: 1px solid var(--amber-border);
      border-left: 4px solid var(--amber);
      border-radius: var(--radius-sm);
      padding: 0.95rem 1.15rem;
      margin-top: 1rem;
      font-size: 0.92rem;
    }

    /* =========================================
       ACCORDION / EXPANDABLE CARDS (EXAMPLE 3)
       ========================================= */
    .accordion-item {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      margin-bottom: 1rem;
      overflow: hidden;
      box-shadow: var(--shadow-sm);
      transition: var(--transition);
    }

    .accordion-item:hover {
      box-shadow: var(--shadow-md);
    }

    .accordion-header {
      width: 100%;
      background: #ffffff;
      border: none;
      text-align: left;
      padding: 1.1rem 1.25rem;
      cursor: pointer;
      display: flex;
      justify-content: space-between;
      align-items: center;
      gap: 1rem;
      font-family: 'Inter', 'Noto Sans Myanmar', sans-serif;
    }

    .accordion-header:hover {
      background: #f8fafc;
    }

    .tx-badge {
      display: inline-block;
      background: var(--slate-blue);
      color: #fff;
      font-size: 0.75rem;
      font-weight: 700;
      padding: 0.2rem 0.6rem;
      border-radius: 6px;
      margin-bottom: 0.35rem;
    }

    .accordion-title {
      font-size: 1rem;
      font-weight: 700;
      color: var(--navy);
    }

    .accordion-sub {
      font-size: 0.88rem;
      color: var(--text-muted);
      margin-top: 0.15rem;
    }

    .chevron {
      font-size: 1.1rem;
      font-weight: 700;
      color: var(--slate-blue);
      transition: transform 0.25s ease;
      flex-shrink: 0;
    }

    .accordion-item.open .chevron {
      transform: rotate(180deg);
    }

    .accordion-body {
      display: none;
      padding: 0 1.25rem 1.25rem;
      border-top: 1px solid #f1f5f9;
      background: #fcfdff;
    }

    .accordion-item.open .accordion-body {
      display: block;
    }

    /* =========================================
       TABLES
       ========================================= */
    .table-wrap {
      width: 100%;
      overflow-x: auto;
      margin: 0.9rem 0;
      border-radius: var(--radius-sm);
      border: 1px solid var(--border);
    }

    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.9rem;
      background: #fff;
      min-width: 540px;
    }

    thead th {
      background: var(--navy);
      color: #ffffff;
      font-weight: 600;
      text-align: left;
      padding: 0.75rem 0.9rem;
    }

    tbody td {
      padding: 0.72rem 0.9rem;
      border-bottom: 1px solid var(--border);
      vertical-align: top;
    }

    tbody tr:last-child td {
      border-bottom: none;
    }

    tbody tr:nth-child(even) {
      background: #f8fafc;
    }

    .pill {
      display: inline-block;
      padding: 0.2rem 0.55rem;
      border-radius: 999px;
      font-size: 0.78rem;
      font-weight: 700;
    }

    .pill-dr {
      background: var(--emerald-bg);
      color: var(--emerald);
      border: 1px solid var(--emerald-border);
    }

    .pill-cr {
      background: var(--amber-bg);
      color: var(--amber);
      border: 1px solid var(--amber-border);
    }

    .pill-inc {
      background: #eff6ff;
      color: #1d4ed8;
      border: 1px solid #bfdbfe;
    }

    .pill-dec {
      background: var(--rose-bg);
      color: var(--rose);
      border: 1px solid var(--rose-border);
    }

    /* =========================================
       DEAD CLIC MEMORY GRID
       ========================================= */
    .dead-clic-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 1rem;
      margin-top: 1rem;
    }

    .dc-card {
      border-radius: var(--radius);
      padding: 1.25rem;
      border: 1px solid var(--border);
    }

    .dc-card.debit {
      background: linear-gradient(135deg, #ecfdf5 0%, #ffffff 100%);
      border-color: var(--emerald-border);
    }

    .dc-card.credit {
      background: linear-gradient(135deg, #fffbeb 0%, #ffffff 100%);
      border-color: var(--amber-border);
    }

    .dc-card h3 {
      font-size: 1.2rem;
      margin-bottom: 0.65rem;
    }

    .dc-card.debit h3 {
      color: var(--emerald);
    }

    .dc-card.credit h3 {
      color: var(--amber);
    }

    .dc-item {
      display: flex;
      align-items: baseline;
      gap: 0.55rem;
      margin-bottom: 0.4rem;
      font-size: 0.92rem;
    }

    .dc-letter {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 24px;
      height: 24px;
      border-radius: 6px;
      font-weight: 800;
      font-size: 0.85rem;
      color: #fff;
      flex-shrink: 0;
    }

    .dc-card.debit .dc-letter {
      background: var(--emerald);
    }

    .dc-card.credit .dc-letter {
      background: var(--amber);
    }

    /* =========================================
       BUTTONS & INTERACTIVE CONTROLS
       ========================================= */
    .btn {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      border: none;
      border-radius: var(--radius-sm);
      padding: 0.48rem 0.9rem;
      font-family: 'Inter', 'Noto Sans Myanmar', sans-serif;
      font-size: 0.84rem;
      font-weight: 600;
      cursor: pointer;
      transition: var(--transition);
    }

    .btn-primary {
      background: var(--slate-blue);
      color: #fff;
    }

    .btn-primary:hover {
      background: var(--slate-blue-hover);
    }

    .btn-emerald {
      background: var(--emerald);
      color: #fff;
    }

    .btn-emerald:hover {
      background: #047857;
    }

    .btn-outline {
      background: #fff;
      color: var(--navy);
      border: 1px solid var(--border);
    }

    .btn-outline:hover {
      background: #f1f5f9;
    }

    .btn-sm {
      padding: 0.32rem 0.65rem;
      font-size: 0.78rem;
    }

    .controls-bar {
      display: flex;
      flex-wrap: wrap;
      gap: 0.6rem;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 1.15rem;
    }

    .select-input {
      font-family: 'Inter', 'Noto Sans Myanmar', sans-serif;
      font-size: 0.83rem;
      padding: 0.38rem 0.55rem;
      border: 1px solid #cbd5e1;
      border-radius: 6px;
      background: #fff;
      color: var(--navy);
      width: 100%;
      max-width: 190px;
    }

    .select-input.correct {
      border-color: var(--emerald);
      background: var(--emerald-bg);
      color: #065f46;
      font-weight: 600;
    }

    .select-input.wrong {
      border-color: var(--rose);
      background: var(--rose-bg);
      color: #9f1239;
    }

    .hidden-answer {
      display: none;
      margin-top: 0.65rem;
      padding: 0.75rem 0.9rem;
      background: var(--emerald-bg);
      border-left: 4px solid var(--emerald);
      border-radius: 6px;
      font-size: 0.89rem;
    }

    .hidden-answer.show {
      display: block;
    }

    /* =========================================
       SHORT QUESTIONS GRID (16 Qs)
       ========================================= */
    .q-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
      gap: 1rem;
    }

    .q-card {
      background: var(--card);
      border: 1px solid var(--border);
      border-radius: var(--radius);
      padding: 1.15rem;
      box-shadow: var(--shadow-sm);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
    }

    .q-num {
      display: inline-block;
      background: #eff6ff;
      color: var(--slate-blue);
      font-weight: 800;
      font-size: 0.76rem;
      padding: 0.2rem 0.55rem;
      border-radius: 6px;
      margin-bottom: 0.5rem;
    }

    .q-en {
      font-weight: 700;
      color: var(--navy);
      font-size: 0.95rem;
      margin-bottom: 0.35rem;
    }

    .q-mm {
      color: var(--text-muted);
      font-size: 0.9rem;
      margin-bottom: 0.85rem;
    }

    /* =========================================
       FOOTER
       ========================================= */
    footer {
      text-align: center;
      padding: 1.75rem 1rem;
      color: var(--text-muted);
      font-size: 0.84rem;
      border-top: 1px solid var(--border);
      background: #ffffff;
    }

    /* =========================================
       RESPONSIVE BREAKPOINTS
       ========================================= */
    @media (max-width: 768px) {
      .sentence-pair {
        grid-template-columns: 1fr;
        gap: 0.5rem;
      }
      .sentence-mm {
        padding-left: 0;
        border-left: none;
        padding-top: 0.5rem;
        border-top: 1px dashed #cbd5e1;
      }
      .dead-clic-grid {
        grid-template-columns: 1fr;
      }
      .q-grid {
        grid-template-columns: 1fr;
      }
    }`;
    document.head.appendChild(styleEl);

    // 4. Inject HTML Content
    document.body.innerHTML = `<!-- ================= HEADER / HERO ================= -->
  <header class="hero">
    <div class="hero-inner">
      <div class="badge">ACCA Foundation Level 2 (FA1)</div>
      <h1>Double-Entry Bookkeeping</h1>
      <div class="subtitle-mm mm">နှစ်ထပ်စာရင်းသွင်းစနစ် — အပြည့်အစုံ မြန်မာဘာသာပြန်နှင့် လေ့ကျင့်ခန်းများ</div>
      <div class="hero-meta">
        <span>📘 1.1 &amp; 1.2 Full Translations</span>
        <span>🧾 Example 3 (4 Transactions)</span>
        <span>⚖️ DEAD CLIC Rules</span>
        <span>✍️ Interactive Activity 4 &amp; Exercises</span>
        <span>❓ 16 Short Questions &amp; Answers</span>
      </div>
    </div>
  </header>

  <!-- ================= STICKY NAVIGATION ================= -->
  <nav class="sticky-nav" aria-label="Main Navigation">
    <div class="nav-container">
      <button class="tab-btn active" data-tab="theory">1. Theory &amp; Translations (သီအိုရီ)</button>
      <button class="tab-btn" data-tab="examples">2. Example 3 (ဥပမာ ၃)</button>
      <button class="tab-btn" data-tab="rules">3. Debit/Credit Rules (စည်းမျဉ်း)</button>
      <button class="tab-btn" data-tab="practice">4. Activity 4 &amp; Exercises (လေ့ကျင့်ခန်း)</button>
      <button class="tab-btn" data-tab="questions">5. 16 Short Questions (မေးခွန်းတို ၁၆ ပုဒ်)</button>
    </div>
  </nav>

  <!-- ================= MAIN CONTENT ================= -->
  <main class="container">
    <!-- =====================================================
         TAB 1: THEORY & FULL SENTENCE-BY-SENTENCE TRANSLATIONS
         ===================================================== -->
    <section id="theory" class="tab-panel active">
      <div class="section-header">
        <h2>1.1 &amp; 1.2 Theory &amp; Full Burmese Translation</h2>
        <p class="mm">စာပိုဒ်တိုင်း၊ စာကြောင်းတိုင်းကို အင်္ဂလိပ်-မြန်မာ ယှဉ်တွဲဘာသာပြန်ဆိုထားပါသည်။ စာမေးပွဲအတွက် အရေးကြီးသော စာရင်းကိုင်ဝေါဟာရများကို အင်္ဂလိပ်လို ကွင်းစကွင်းပိတ်ဖြင့် ထည့်သွင်းပေးထားပါသည်။</p>
      </div>

      <!-- Section 1.1 -->
      <div class="card">
        <div class="card-title">
          <span>1.1 Introduction to Double-Entry Bookkeeping</span>
          <span class="mm" style="font-size:0.9rem;color:#475569;">နှစ်ထပ်စာရင်းသွင်းစနစ် မိတ်ဆက်</span>
        </div>
        <div class="sentence-list">
          <div class="sentence-pair">
            <div class="sentence-en">Financial transactions are entered into the general ledger accounts using double-entry bookkeeping.</div>
            <div class="sentence-mm mm">ဘဏ္ဍာရေးဆိုင်ရာ အရောင်းအဝယ်လုပ်ဆောင်မှုများ (Financial transactions) ကို နှစ်ထပ်စာရင်းသွင်းစနစ် (Double-entry bookkeeping) အသုံးပြု၍ အထွေထွေလက်ဂျာစာရင်းများ (General ledger accounts) ထဲသို့ ထည့်သွင်းမှတ်တမ်းတင်ပါသည်။</div>
          </div>
          <div class="sentence-pair">
            <div class="sentence-en">Every financial transaction gives rise to two accounting entries, a debit and a credit entry, in different ledger accounts.</div>
            <div class="sentence-mm mm">ဘဏ္ဍာရေးအရောင်းအဝယ်တိုင်းသည် မတူညီသော လက်ဂျာစာရင်းများတွင် စာရင်းသွင်းမှု နှစ်ခု — မြီစားစာရင်းသွင်းမှု (Debit entry) နှင့် မြီရှင်စာရင်းသွင်းမှု (Credit entry) — ကို ဖြစ်ပေါ်စေပါသည်။</div>
          </div>
          <div class="sentence-pair">
            <div class="sentence-en">The total debit value always equals the total credit value in the ledger accounts at any time.</div>
            <div class="sentence-mm mm">လက်ဂျာစာရင်းများတွင် စုစုပေါင်း Debit တန်ဖိုးသည် မည်သည့်အချိန်တွင်မဆို စုစုပေါင်း Credit တန်ဖိုးနှင့် အမြဲတမ်း ညီမျှနေပါသည်။</div>
          </div>
          <div class="sentence-pair">
            <div class="sentence-en">For example, a business buys a delivery vehicle with cash. The business gains a new asset but loses cash. 2 ledger accounts are affected, namely, the cash and asset accounts.</div>
            <div class="sentence-mm mm">ဥပမာအားဖြင့် လုပ်ငန်းတစ်ခုသည် ပစ္စည်းပို့ဆောင်ရေးယာဉ် (Delivery vehicle) တစ်စီးကို ငွေသား (Cash) ဖြင့် ဝယ်ယူသည်ဆိုပါစို့။ လုပ်ငန်းတွင် ပိုင်ဆိုင်မှုအသစ် (Asset) တစ်ခု တိုးလာသော်လည်း ငွေသား လျော့ကျသွားပါသည်။ လက်ဂျာစာရင်း (၂) ခုဖြစ်သည့် ငွေသားစာရင်း (Cash account) နှင့် ပိုင်ဆိုင်မှုစာရင်း (Asset account) တို့အပေါ် သက်ရောက်မှု ရှိပါသည်။</div>
          </div>
        </div>
      </div>

      <!-- Section 1.2 -->
      <div class="card">
        <div class="card-title">
          <span>1.2 Journal Entries</span>
          <span class="mm" style="font-size:0.9rem;color:#475569;">ဂျာနယ်စာရင်းသွင်းမှုများ</span>
        </div>
        <div class="sentence-list">
          <div class="sentence-pair">
            <div class="sentence-en">Journal entries specify which accounts should be debited and which should be credited when a transaction is posted to the ledger accounts.</div>
            <div class="sentence-mm mm">ဂျာနယ်စာရင်းသွင်းမှုများ (Journal entries) သည် အရောင်းအဝယ်တစ်ခုကို လက်ဂျာစာရင်းများ (Ledger accounts) ထဲသို့ ကူးပြောင်းစာရင်းသွင်း (Post) သည့်အခါ မည်သည့်စာရင်းကို Debit လုပ်ရမည်၊ မည်သည့်စာရင်းကို Credit လုပ်ရမည်ကို အတိအကျ ဖော်ပြပေးပါသည်။</div>
          </div>
          <div class="sentence-pair">
            <div class="sentence-en">The term “journal” dates back to paper based accounting systems, where the chief accountant recorded in a journal those adjustments that should be made to the ledgers at the end of a financial period.</div>
            <div class="sentence-mm mm">“Journal” (ဂျာနယ်) ဟူသော ဝေါဟာရသည် စက္ကူအခြေပြု စာရင်းကိုင်စနစ် (Paper-based accounting systems) ခေတ်မှ ဆင်းသက်လာခြင်းဖြစ်ပြီး၊ ဘဏ္ဍာရေးကာလတစ်ခု အဆုံးသတ်ချိန်တွင် လက်ဂျာစာရင်းများ၌ ပြုလုပ်ရမည့် ပြင်ဆင်မှုများ (Adjustments) ကို စာရင်းကိုင်ချုပ် (Chief accountant) က ဂျာနယ်စာအုပ်ထဲတွင် မှတ်တမ်းတင်ခဲ့ကြပါသည်။</div>
          </div>
          <div class="sentence-pair">
            <div class="sentence-en">While FA1 assumes that businesses will use computerised accounting systems, computerised accounting systems replicate what paper based systems used to do.</div>
            <div class="sentence-mm mm">FA1 ဘာသာရပ်တွင် လုပ်ငန်းများသည် ကွန်ပျူတာအခြေပြု စာရင်းကိုင်စနစ်များ (Computerised accounting systems) ကို အသုံးပြုသည်ဟု ယူဆထားသော်လည်း၊ ထိုကွန်ပျူတာစနစ်များသည် ယခင်စက္ကူစနစ် လုပ်ဆောင်ခဲ့သည့် ပုံစံအတိုင်းပင် ပြန်လည်တုပ လုပ်ဆောင်ခြင်း ဖြစ်ပါသည်။</div>
          </div>
          <div class="sentence-pair">
            <div class="sentence-en">Also, even in computer based systems, some manual journals may be entered into the system, for example non-routine transactions.</div>
            <div class="sentence-mm mm">ထို့အပြင် ကွန်ပျူတာအခြေပြုစနစ်များတွင်ပင်လျှင် နေ့စဉ်ပုံမှန်မဟုတ်သော အရောင်းအဝယ်များ (Non-routine transactions) ကဲ့သို့သော အချို့ကိစ္စရပ်များအတွက် လက်ဖြင့်ရေးသွင်းရသည့် ဂျာနယ်များ (Manual journals) ကို စနစ်ထဲသို့ ထည့်သွင်းရတတ်ပါသည်။</div>
          </div>
          <div class="sentence-pair">
            <div class="sentence-en">You may therefore be asked to specify what the journal entry would be for a specific transaction.</div>
            <div class="sentence-mm mm">ထို့ကြောင့် စာမေးပွဲတွင် သီးခြားအရောင်းအဝယ်တစ်ခုအတွက် မည်သည့်ဂျာနယ်စာရင်း (Journal entry) သွင်းရမည်နည်းဟု မေးမြန်းနိုင်ပါသည်။</div>
          </div>
          <div class="sentence-pair">
            <div class="sentence-en">The journal shows which accounts would be debited, which would be credited, and the values of these debits and credits.</div>
            <div class="sentence-mm mm">ဂျာနယ်စာရင်းတွင် မည်သည့်စာရင်းကို Debit လုပ်မည်၊ မည်သည့်စာရင်းကို Credit လုပ်မည်နှင့် ထို Debit/Credit များ၏ တန်ဖိုးပမာဏကို ဖော်ပြထားပါသည်။</div>
          </div>
          <div class="sentence-pair">
            <div class="sentence-en">There will also be a narrative explaining what the transaction is.</div>
            <div class="sentence-mm mm">ထိုအရောင်းအဝယ်သည် မည်သည့်အကြောင်းအရာ ဖြစ်ကြောင်း ရှင်းလင်းဖော်ပြချက် (Narrative) လည်း ပါဝင်ရပါမည်။</div>
          </div>
          <div class="sentence-pair">
            <div class="sentence-en">The total value of the debits = the total value of the credits, so the transaction balances.</div>
            <div class="sentence-mm mm">စုစုပေါင်း Debit တန်ဖိုးနှင့် စုစုပေါင်း Credit တန်ဖိုး ညီမျှသောကြောင့် ထိုစာရင်းသွင်းမှုသည် မျှတမှန်ကန် (Balances) ပါသည်။</div>
          </div>
        </div>

        <!-- Key Journal Example -->
        <div class="journal-callout">
          <strong style="color:var(--emerald);">Key Journal Entry Example (အဓိက ဂျာနယ်စာရင်းသွင်းမှု ဥပမာ)</strong>
          <div class="journal-box">
            <span class="dr">Dr: Cash $100</span> // <span class="cr">Cr: Sales $100</span><br />
            <span style="color:#cbd5e1;font-weight:400;">Being a cash sale. (ငွေသားဖြင့် ရောင်းချခြင်းဖြစ်ပါသည်။)</span>
          </div>
          <p class="mm" style="font-size:0.92rem;color:#064e3b;">
            <strong>ဘာကြောင့် Cash ကို Debit လုပ်သလဲ?</strong> ငွေသားဖြင့် ပစ္စည်းရောင်းလိုက်သည့်အခါ လုပ်ငန်းထဲသို့ ငွေသား (Cash) ဝင်လာပါသည်။ Cash သည် ပိုင်ဆိုင်မှု (Asset) ဖြစ်ပြီး Asset တိုးလာလျှင် <strong>Debit (Dr)</strong> လုပ်ရပါသည်။<br />
            <strong>ဘာကြောင့် Sales ကို Credit လုပ်သလဲ?</strong> ပစ္စည်းရောင်းရငွေ (Sales) သည် ဝင်ငွေ (Income) ဖြစ်ပါသည်။ ဝင်ငွေ (Income) တိုးလာလျှင် <strong>Credit (Cr)</strong> လုပ်ရပါသည်။<br />
            <em>"Being a cash sale."</em> သည် မည်သည့်အရောင်းအဝယ်ဖြစ်ကြောင်း ရှင်းပြသော <strong>Narrative</strong> ဖြစ်ပါသည်။
          </p>
        </div>
      </div>
    </section>

    <!-- =====================================================
         TAB 2: EXAMPLE 3 (4 INTERACTIVE EXPANDABLE CARDS)
         ===================================================== -->
    <section id="examples" class="tab-panel">
      <div class="section-header">
        <h2>Example 3: 4 Transactions &amp; Step-by-Step Explanations</h2>
        <p class="mm">အောက်ပါ စာရင်းသွင်းမှု (၄) ခုကို တစ်ခုချင်းစီ နှိပ်၍ ဖွင့်ကြည့်နိုင်ပါသည်။ မြန်မာဘာသာပြန်၊ လက်ဂျာစာရင်းဇယားနှင့် Debit/Credit ဖြစ်ရခြင်း အကြောင်းရင်း အသေးစိတ်ကို လေ့လာပါ။</p>
      </div>

      <!-- Transaction 1 -->
      <div class="accordion-item open">
        <button class="accordion-header" onclick="toggleAccordion(this)">
          <div>
            <span class="tx-badge">Transaction 1</span>
            <div class="accordion-title">Owner puts $20,000 into the business bank account</div>
            <div class="accordion-sub mm">လုပ်ငန်းပိုင်ရှင်သည် လုပ်ငန်းဘဏ်အကောင့်ထဲသို့ $20,000 ရင်းနှီးမြှုပ်နှံသည်။</div>
          </div>
          <span class="chevron">▼</span>
        </button>
        <div class="accordion-body">
          <div class="sentence-pair" style="margin-top:0.9rem;">
            <div class="sentence-en">The owner puts $20,000 into the business. The money has been paid into the business bank account.</div>
            <div class="sentence-mm mm">လုပ်ငန်းပိုင်ရှင်သည် လုပ်ငန်းထဲသို့ ဒေါ်လာ ၂၀,၀၀၀ ထည့်သွင်းပါသည်။ ထိုငွေကို လုပ်ငန်း၏ ဘဏ်အကောင့်ထဲသို့ ပေးသွင်းထားပါသည်။</div>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Dr / Cr</th>
                  <th>Ledger Account</th>
                  <th>Category (အမျိုးအစား)</th>
                  <th>Amount ($)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><span class="pill pill-dr">Dr.</span></td>
                  <td><strong>Bank</strong></td>
                  <td>Current Asset (လက်ရှိပိုင်ဆိုင်မှု)</td>
                  <td>20,000</td>
                </tr>
                <tr>
                  <td><span class="pill pill-cr">Cr.</span></td>
                  <td><strong>Capital</strong></td>
                  <td>Capital (မတည်ရင်းနှီးငွေ)</td>
                  <td>20,000</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="tip-box mm">
            <strong>အဆင့်ဆင့် ရှင်းလင်းချက်:</strong><br />
            1. လုပ်ငန်း၏ <strong>Bank Account (Asset)</strong> တိုးလာပါသည်။ Asset တိုးလျှင် <strong>Debit (Dr)</strong> လုပ်ရပါသည်။<br />
            2. ပိုင်ရှင်၏ ရင်းနှီးငွေ <strong>Capital</strong> တိုးလာပါသည်။ Capital တိုးလျှင် <strong>Credit (Cr)</strong> လုပ်ရပါသည်။
          </div>
        </div>
      </div>

      <!-- Transaction 2 -->
      <div class="accordion-item">
        <button class="accordion-header" onclick="toggleAccordion(this)">
          <div>
            <span class="tx-badge">Transaction 2</span>
            <div class="accordion-title">Purchased furniture for $1,500 paid from business bank account</div>
            <div class="accordion-sub mm">ဆိုင်အသစ်အတွက် ပရိဘောဂ $1,500 ဖိုးကို ဘဏ်အကောင့်မှ ပေးချေဝယ်ယူသည်။</div>
          </div>
          <span class="chevron">▼</span>
        </button>
        <div class="accordion-body">
          <div class="sentence-pair" style="margin-top:0.9rem;">
            <div class="sentence-en">The business purchased furniture for a new shop costing $1,500 and paid for it from the business bank account.</div>
            <div class="sentence-mm mm">လုပ်ငန်းသည် ဆိုင်အသစ်အတွက် ဒေါ်လာ ၁,၅၀၀ တန်ဖိုးရှိ ပရိဘောဂ (Furniture) များကို ဝယ်ယူပြီး လုပ်ငန်းဘဏ်အကောင့်မှ ပေးချေခဲ့ပါသည်။</div>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Dr / Cr</th>
                  <th>Ledger Account</th>
                  <th>Category (အမျိုးအစား)</th>
                  <th>Amount ($)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><span class="pill pill-dr">Dr.</span></td>
                  <td><strong>Furniture</strong></td>
                  <td>Non-Current Asset (ပုံသေပိုင်ဆိုင်မှု)</td>
                  <td>1,500</td>
                </tr>
                <tr>
                  <td><span class="pill pill-cr">Cr.</span></td>
                  <td><strong>Bank</strong></td>
                  <td>Current Asset (လက်ရှိပိုင်ဆိုင်မှု)</td>
                  <td>1,500</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="tip-box mm">
            <strong>အဆင့်ဆင့် ရှင်းလင်းချက်:</strong><br />
            1. <strong>Furniture (Non-Current Asset)</strong> တိုးလာပါသည်။ Asset တိုးလျှင် <strong>Debit (Dr)</strong> လုပ်ရပါသည်။<br />
            2. ဘဏ်မှ ငွေပေးလိုက်သဖြင့် <strong>Bank (Current Asset)</strong> လျော့ကျသွားပါသည်။ Asset လျော့လျှင် <strong>Credit (Cr)</strong> လုပ်ရပါသည်။<br />
            <em>(စုစုပေါင်း Asset တန်ဖိုး မပြောင်းလဲပါ — ငွေသားမှ ပရိဘောဂအဖြစ်သို့ ပြောင်းသွားခြင်းသာ ဖြစ်ပါသည်။)</em>
          </div>
        </div>
      </div>

      <!-- Transaction 3 -->
      <div class="accordion-item">
        <button class="accordion-header" onclick="toggleAccordion(this)">
          <div>
            <span class="tx-badge">Transaction 3</span>
            <div class="accordion-title">Purchases designer dresses on credit for $700 (30 days)</div>
            <div class="accordion-sub mm">ပြန်ရောင်းရန် ဝတ်စုံ $700 ဖိုးကို ရက် ၃၀ အကြွေးဖြင့် ဝယ်ယူသည်။</div>
          </div>
          <span class="chevron">▼</span>
        </button>
        <div class="accordion-body">
          <div class="sentence-pair" style="margin-top:0.9rem;">
            <div class="sentence-en">The business purchases some designer dresses from a supplier on credit for $700. The supplier agrees that the business can pay in 30 days. The business plans to resell the dresses.</div>
            <div class="sentence-mm mm">လုပ်ငန်းသည် ပစ္စည်းပေးသွင်းသူ (Supplier) ထံမှ ဒီဇိုင်နာဝတ်စုံများကို ဒေါ်လာ ၇၀၀ ဖြင့် အကြွေးဝယ်ယူပါသည်။ ပေးသွင်းသူက ရက် ၃၀ အတွင်း ငွေချေရန် သဘောတူပါသည်။ လုပ်ငန်းသည် ထိုဝတ်စုံများကို ပြန်လည်ရောင်းချရန် စီစဉ်ထားပါသည်။</div>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Dr / Cr</th>
                  <th>Ledger Account</th>
                  <th>Category (အမျိုးအစား)</th>
                  <th>Amount ($)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><span class="pill pill-dr">Dr.</span></td>
                  <td><strong>Purchases</strong></td>
                  <td>Expenses (ကုန်ကျစရိတ်)</td>
                  <td>700</td>
                </tr>
                <tr>
                  <td><span class="pill pill-cr">Cr.</span></td>
                  <td><strong>Payables</strong></td>
                  <td>Current Liability (ပေးရန်ရှိသောကြွေးမြီ)</td>
                  <td>700</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="tip-box mm">
            <strong>အဆင့်ဆင့် ရှင်းလင်းချက်:</strong><br />
            1. ပြန်ရောင်းရန် ဝယ်ယူသည့်အတွက် <strong>Purchases (Expense)</strong> တိုးလာပါသည်။ Expense တိုးလျှင် <strong>Debit (Dr)</strong> လုပ်ရပါသည်။<br />
            2. ပိုက်ဆံမပေးရသေးဘဲ အကြွေးကျန်နေသဖြင့် <strong>Payables (Current Liability)</strong> တိုးလာပါသည်။ Liability တိုးလျှင် <strong>Credit (Cr)</strong> လုပ်ရပါသည်။
          </div>
        </div>
      </div>

      <!-- Transaction 4 -->
      <div class="accordion-item">
        <button class="accordion-header" onclick="toggleAccordion(this)">
          <div>
            <span class="tx-badge">Transaction 4</span>
            <div class="accordion-title">Dresses worth $100 sold to Manisha for $300 cash</div>
            <div class="accordion-sub mm">အရင်း $100 တန် ဝတ်စုံများကို Manisha ထံ $300 ငွေသားဖြင့် ရောင်းချသည်။</div>
          </div>
          <span class="chevron">▼</span>
        </button>
        <div class="accordion-body">
          <div class="sentence-pair" style="margin-top:0.9rem;">
            <div class="sentence-en">Dresses worth $100 were taken out of inventory and sold to Manisha for $300. Manisha pays cash immediately.</div>
            <div class="sentence-mm mm">ကုန်ပစ္စည်းလက်ကျန် (Inventory) ထဲမှ ဒေါ်လာ ၁၀၀ တန် ဝတ်စုံများကို Manisha ထံ ဒေါ်လာ ၃၀၀ ဖြင့် ရောင်းချပါသည်။ Manisha သည် ငွေသားချက်ချင်း ပေးချေပါသည်။</div>
          </div>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Dr / Cr</th>
                  <th>Ledger Account</th>
                  <th>Category (အမျိုးအစား)</th>
                  <th>Amount ($)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td><span class="pill pill-dr">Dr.</span></td>
                  <td><strong>Cash</strong></td>
                  <td>Current Asset (လက်ရှိပိုင်ဆိုင်မှု)</td>
                  <td>300</td>
                </tr>
                <tr>
                  <td><span class="pill pill-cr">Cr.</span></td>
                  <td><strong>Sales</strong></td>
                  <td>Income (ဝင်ငွေ)</td>
                  <td>300</td>
                </tr>
              </tbody>
            </table>
          </div>
          <div class="tip-box mm">
            <strong>အဆင့်ဆင့် ရှင်းလင်းချက်:</strong><br />
            1. ရောင်းရငွေ ချက်ချင်းဝင်လာသဖြင့် <strong>Cash (Current Asset)</strong> တိုးလာပါသည်။ Asset တိုးလျှင် <strong>Debit (Dr)</strong> လုပ်ရပါသည်။<br />
            2. အရောင်းဝင်ငွေ <strong>Sales (Income)</strong> တိုးလာပါသည်။ Income တိုးလျှင် <strong>Credit (Cr)</strong> လုပ်ရပါသည်။<br />
            <em>(မှတ်ချက်: ဤစာရင်းသွင်းမှုတွင် ရောင်းဈေး $300 ကိုသာ မှတ်တမ်းတင်ပါသည်။ အရင်း $100 ကို Inventory/Cost of sales တွက်ချက်ချိန်တွင် ထည့်သွင်းစဉ်းစားပါမည်။)</em>
          </div>
        </div>
      </div>
    </section>

    <!-- =====================================================
         TAB 3: RULES OF JOURNAL ENTRY POSTING + DEAD CLIC
         ===================================================== -->
    <section id="rules" class="tab-panel">
      <div class="section-header">
        <h2>Rules of Journal Entry Posting</h2>
        <p class="mm">စာရင်းအမျိုးအစား (၆) ခုအတွက် Debit နှင့် Credit စည်းမျဉ်းဇယားနှင့် လွယ်ကူစွာ မှတ်သားနိုင်မည့် DEAD CLIC နည်းလမ်း။</p>
      </div>

      <div class="card">
        <div class="card-title">
          <span>Summary Table: 6 Account Categories</span>
          <span class="mm" style="font-size:0.88rem;color:#475569;">စာရင်းသွင်းစည်းမျဉ်း အကျဉ်းချုပ်ဇယား</span>
        </div>
        <div class="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Category (စာရင်းအမျိုးအစား)</th>
                <th>A Debit Entry Will… (Dr သွင်းလျှင်)</th>
                <th>A Credit Entry Will… (Cr သွင်းလျှင်)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Asset</strong><br /><span class="mm" style="font-size:0.82rem;color:#475569;">ပိုင်ဆိုင်မှု</span></td>
                <td><span class="pill pill-inc">Increase</span> Increase an asset (တိုးလာမည်)</td>
                <td><span class="pill pill-dec">Decrease</span> Decrease an asset (လျော့ကျမည်)</td>
              </tr>
              <tr>
                <td><strong>Drawing</strong><br /><span class="mm" style="font-size:0.82rem;color:#475569;">ပိုင်ရှင်ထုတ်ယူငွေ</span></td>
                <td><span class="pill pill-inc">Increase</span> Increase drawings (တိုးလာမည်)</td>
                <td><span class="pill pill-dec">Decrease</span> Decrease drawings (လျော့ကျမည်)</td>
              </tr>
              <tr>
                <td><strong>Expenditure (Expense)</strong><br /><span class="mm" style="font-size:0.82rem;color:#475569;">ကုန်ကျစရိတ်</span></td>
                <td><span class="pill pill-inc">Increase</span> Increase an expense (တိုးလာမည်)</td>
                <td><span class="pill pill-dec">Decrease</span> Decrease an expense (လျော့ကျမည်)</td>
              </tr>
              <tr>
                <td><strong>Capital</strong><br /><span class="mm" style="font-size:0.82rem;color:#475569;">မတည်ရင်းနှီးငွေ</span></td>
                <td><span class="pill pill-dec">Decrease</span> Decrease capital (လျော့ကျမည်)</td>
                <td><span class="pill pill-inc">Increase</span> Increase capital (တိုးလာမည်)</td>
              </tr>
              <tr>
                <td><strong>Liability</strong><br /><span class="mm" style="font-size:0.82rem;color:#475569;">ပေးရန်ရှိကြွေးမြီ</span></td>
                <td><span class="pill pill-dec">Decrease</span> Decrease a liability (လျော့ကျမည်)</td>
                <td><span class="pill pill-inc">Increase</span> Increase a liability (တိုးလာမည်)</td>
              </tr>
              <tr>
                <td><strong>Income</strong><br /><span class="mm" style="font-size:0.82rem;color:#475569;">ဝင်ငွေ</span></td>
                <td><span class="pill pill-dec">Decrease</span> Decrease income (လျော့ကျမည်)</td>
                <td><span class="pill pill-inc">Increase</span> Increase income (တိုးလာမည်)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- DEAD CLIC Memory Trick -->
      <div class="card">
        <div class="card-title">
          <span>Memory Trick: DEAD CLIC</span>
          <span class="mm" style="font-size:0.88rem;color:#475569;">အလွယ်မှတ်နည်း (စာမေးပွဲအတွက် အလွန်အသုံးဝင်သည်)</span>
        </div>
        <div class="dead-clic-grid">
          <div class="dc-card debit">
            <h3>D E A D &nbsp;<small style="font-size:0.82rem;font-weight:600;">(တိုးလျှင် Debit)</small></h3>
            <div class="dc-item"><span class="dc-letter">D</span><span><strong>Debit</strong> increases…</span></div>
            <div class="dc-item"><span class="dc-letter">E</span><span><strong>E</strong>xpenses <span class="mm">(ကုန်ကျစရိတ်များ)</span></span></div>
            <div class="dc-item"><span class="dc-letter">A</span><span><strong>A</strong>ssets <span class="mm">(ပိုင်ဆိုင်မှုများ)</span></span></div>
            <div class="dc-item"><span class="dc-letter">D</span><span><strong>D</strong>rawings <span class="mm">(ပိုင်ရှင်ထုတ်ယူငွေများ)</span></span></div>
          </div>
          <div class="dc-card credit">
            <h3>C L I C &nbsp;<small style="font-size:0.82rem;font-weight:600;">(တိုးလျှင် Credit)</small></h3>
            <div class="dc-item"><span class="dc-letter">C</span><span><strong>Credit</strong> increases…</span></div>
            <div class="dc-item"><span class="dc-letter">L</span><span><strong>L</strong>iabilities <span class="mm">(ကြွေးမြီများ)</span></span></div>
            <div class="dc-item"><span class="dc-letter">I</span><span><strong>I</strong>ncome <span class="mm">(ဝင်ငွေများ)</span></span></div>
            <div class="dc-item"><span class="dc-letter">C</span><span><strong>C</strong>apital <span class="mm">(မတည်ရင်းနှီးငွေ)</span></span></div>
          </div>
        </div>
        <div class="tip-box mm">
          <strong>မှတ်သားရန်:</strong> <strong>DEAD</strong> အုပ်စု (Expenses, Assets, Drawings) တို့သည် တိုးလာလျှင် <strong>Debit</strong>၊ လျော့ကျလျှင် <strong>Credit</strong> ဖြစ်ပါသည်။<br />
          <strong>CLIC</strong> အုပ်စု (Liabilities, Income, Capital) တို့သည် တိုးလာလျှင် <strong>Credit</strong>၊ လျော့ကျလျှင် <strong>Debit</strong> ဖြစ်ပါသည်။
        </div>
      </div>
    </section>

    <!-- =====================================================
         TAB 4: INTERACTIVE ACTIVITY 4 & PRACTICE EXERCISES
         ===================================================== -->
    <section id="practice" class="tab-panel">
      <div class="section-header">
        <h2>Interactive Activity 4 &amp; Practice Exercises</h2>
        <p class="mm">Activity 4 တွင် မိမိကိုယ်တိုင် အဖြေရွေးချယ်စစ်ဆေးနိုင်ပြီး အဖြေမှန်နှင့် မြန်မာရှင်းလင်းချက်ကိုလည်း ကြည့်ရှုနိုင်ပါသည်။</p>
      </div>

      <!-- Activity 4 -->
      <div class="card">
        <div class="card-title">
          <span>Activity 4: Determine Debit &amp; Credit Accounts</span>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            <button class="btn btn-emerald btn-sm" onclick="checkActivity4()">Check My Answers</button>
            <button class="btn btn-outline btn-sm" onclick="revealAllActivity4()">Show All Answers</button>
          </div>
        </div>
        <div class="table-wrap">
          <table id="activity4-table">
            <thead>
              <tr>
                <th>Transaction (အရောင်းအဝယ်)</th>
                <th>Debit Account (Dr)</th>
                <th>Credit Account (Cr)</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="activity4-body">
              <!-- Populated by JavaScript -->
            </tbody>
          </table>
        </div>
      </div>

      <!-- Exercise 1 (a-f) -->
      <div class="card">
        <div class="card-title">
          <span>Exercise 1 (a – f): Complete the Table</span>
          <button class="btn btn-primary btn-sm" onclick="toggleSection('ex1-body')">Show / Hide Answer Key</button>
        </div>
        <div id="ex1-body" class="table-wrap" style="display:none;">
          <table>
            <thead>
              <tr>
                <th>No.</th>
                <th>Transaction</th>
                <th>Account to be Debited (Dr)</th>
                <th>Account to be Credited (Cr)</th>
                <th>Burmese Note (ရှင်းလင်းချက်)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>(a)</td><td>Paid insurance by cash</td><td><strong>Insurance</strong></td><td><strong>Cash</strong></td><td class="mm">အာမခံကြေး(Exp) တိုး၊ ငွေသား(Asset) လျော့</td></tr>
              <tr><td>(b)</td><td>Paid motor expenses by cash</td><td><strong>Motor expenses</strong></td><td><strong>Cash</strong></td><td class="mm">ယာဉ်စရိတ်(Exp) တိုး၊ ငွေသား(Asset) လျော့</td></tr>
              <tr><td>(c)</td><td>Rent received in cash</td><td><strong>Cash</strong></td><td><strong>Rent received</strong></td><td class="mm">ငွေသား(Asset) တိုး၊ ငှားရမ်းခဝင်ငွေ(Income) တိုး</td></tr>
              <tr><td>(d)</td><td>Paid rates by cheque</td><td><strong>Rates</strong></td><td><strong>Bank</strong></td><td class="mm">အခွန်အခ(Exp) တိုး၊ ဘဏ်ငွေ(Asset) လျော့</td></tr>
              <tr><td>(e)</td><td>Paid wages by cash</td><td><strong>Wages</strong></td><td><strong>Cash</strong></td><td class="mm">လုပ်ခလစာ(Exp) တိုး၊ ငွေသား(Asset) လျော့</td></tr>
              <tr><td>(f)</td><td>Bought motor van by cheque</td><td><strong>Motor van</strong></td><td><strong>Bank</strong></td><td class="mm">ယာဉ်(Asset) တိုး၊ ဘဏ်ငွေ(Asset) လျော့</td></tr>
            </tbody>
          </table>
        </div>
      </div>

      <!-- Exercise 2 (a-r) -->
      <div class="card">
        <div class="card-title">
          <span>Exercise 2 (a – r): Complete the Table</span>
          <button class="btn btn-primary btn-sm" onclick="toggleSection('ex2-body')">Show / Hide Answer Key</button>
        </div>
        <div id="ex2-body" class="table-wrap" style="display:none;">
          <table>
            <thead>
              <tr>
                <th>No.</th>
                <th>Transaction</th>
                <th>Debit (Dr)</th>
                <th>Credit (Cr)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>(a)</td><td>Bought Motor lorry for cash</td><td><strong>Motor lorry</strong></td><td><strong>Cash</strong></td></tr>
              <tr><td>(b)</td><td>Paid creditor, T Lake by cash</td><td><strong>T Lake (Payable)</strong></td><td><strong>Cash</strong></td></tr>
              <tr><td>(c)</td><td>Repaid loan by cheque</td><td><strong>Loan</strong></td><td><strong>Bank</strong></td></tr>
              <tr><td>(d)</td><td>Sold Motor lorry for cash</td><td><strong>Cash</strong></td><td><strong>Motor lorry</strong></td></tr>
              <tr><td>(e)</td><td>Bought office machinery from Ultra Ltd (on credit)</td><td><strong>Office machinery</strong></td><td><strong>Ultra Ltd (Payable)</strong></td></tr>
              <tr><td>(f)</td><td>Receivable (debtor), A Hill pays us by cash</td><td><strong>Cash</strong></td><td><strong>A Hill (Receivable)</strong></td></tr>
              <tr><td>(g)</td><td>Receivable (debtor), J Cross pays us by cheque</td><td><strong>Bank</strong></td><td><strong>J Cross (Receivable)</strong></td></tr>
              <tr><td>(h)</td><td>Proprietor puts a further amount into the business bank</td><td><strong>Bank</strong></td><td><strong>Capital</strong></td></tr>
              <tr><td>(i)</td><td>Paid payable (creditor), D Lord by cheque</td><td><strong>D Lord (Payable)</strong></td><td><strong>Bank</strong></td></tr>
              <tr><td>(j)</td><td>Goods bought on credit from J Reid</td><td><strong>Purchases</strong></td><td><strong>J Reid (Payable)</strong></td></tr>
              <tr><td>(k)</td><td>Goods sold on credit to B Perkins</td><td><strong>B Perkins (Receivable)</strong></td><td><strong>Sales</strong></td></tr>
              <tr><td>(l)</td><td>Motor Van bought on credit from Thomas</td><td><strong>Motor van</strong></td><td><strong>Thomas (Payable)</strong></td></tr>
              <tr><td>(m)</td><td>Goods sold, a cheque being received immediately</td><td><strong>Bank</strong></td><td><strong>Sales</strong></td></tr>
              <tr><td>(n)</td><td>Cash sales</td><td><strong>Cash</strong></td><td><strong>Sales</strong></td></tr>
              <tr><td>(o)</td><td>Cash purchases</td><td><strong>Purchases</strong></td><td><strong>Cash</strong></td></tr>
              <tr><td>(p)</td><td>Goods returns from B Perkins</td><td><strong>Sales returns</strong></td><td><strong>B Perkins (Receivable)</strong></td></tr>
              <tr><td>(q)</td><td>Goods returns to J Reid</td><td><strong>J Reid (Payable)</strong></td><td><strong>Purchases returns</strong></td></tr>
              <tr><td>(r)</td><td>Cash received from B Perkins</td><td><strong>Cash</strong></td><td><strong>B Perkins (Receivable)</strong></td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>

    <!-- =====================================================
         TAB 5: 16 SHORT QUESTIONS & DETAILED ANSWERS
         ===================================================== -->
    <section id="questions" class="tab-panel">
      <div class="section-header">
        <h2>16 Short Questions &amp; Detailed Answers</h2>
        <p class="mm">နှစ်ထပ်စာရင်းသွင်းစနစ်၊ ဂျာနယ်စာရင်း၊ Debit/Credit စည်းမျဉ်းများနှင့် Trial Balance အကြောင်း မေးခွန်းတို ၁၆ ပုဒ်ဖြစ်ပါသည်။</p>
      </div>

      <div class="controls-bar">
        <span style="font-size:0.9rem;color:#475569;">Click any button to reveal the English &amp; Burmese explanation.</span>
        <div style="display:flex;gap:0.5rem;">
          <button class="btn btn-emerald btn-sm" onclick="toggleAllQuestions(true)">Show All Answers</button>
          <button class="btn btn-outline btn-sm" onclick="toggleAllQuestions(false)">Hide All Answers</button>
        </div>
      </div>

      <div class="q-grid" id="questions-grid">
        <!-- Populated by JavaScript -->
      </div>
    </section>
  </main>

  <footer>
    <strong>ACCA Foundation Level 2 (FA1) – Double-Entry Bookkeeping</strong> &bull; Interactive Bilingual Study Guide<br />
    <span class="mm">မြန်မာကျောင်းသားများ ACCA စာမေးပွဲအတွက် လွယ်ကူစွာ နားလည်လေ့လာနိုင်ရန် ဖန်တီးထားပါသည်။</span>
  </footer>`;

    // 5. Interactive Logic
    // =========================================
    // 1. TAB NAVIGATION
    // =========================================
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');

    tabBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-tab');
        tabBtns.forEach(b => b.classList.remove('active'));
        tabPanels.forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        document.getElementById(target).classList.add('active');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    });

    // =========================================
    // 2. ACCORDION TOGGLE (EXAMPLE 3)
    // =========================================
    function toggleAccordion(btn) {
      const item = btn.closest('.accordion-item');
      item.classList.toggle('open');
    }

    function toggleSection(id) {
      const el = document.getElementById(id);
      if (el) {
        el.style.display = el.style.display === 'none' ? 'block' : 'none';
      }
    }

    // =========================================
    // 3. INTERACTIVE ACTIVITY 4 DATA
    // =========================================
    const accountOptions = [
      'Cash',
      'Bank',
      'Sales',
      'Purchases',
      'Trade Receivables',
      'Trade Payables',
      'Bank Loan'
    ];

    const activity4Data = [
      {
        tx: 'Cash Sale',
        mm: 'ငွေသားဖြင့် ရောင်းချခြင်း',
        dr: 'Cash',
        cr: 'Sales',
        exp: 'ငွေသား (Asset) တိုးလာသဖြင့် Dr Cash။ အရောင်းဝင်ငွေ (Income) တိုးလာသဖြင့် Cr Sales။'
      },
      {
        tx: 'Credit Sale',
        mm: 'အကြွေးဖြင့် ရောင်းချခြင်း',
        dr: 'Trade Receivables',
        cr: 'Sales',
        exp: 'ရရန်ရှိသူ (Asset) တိုးလာသဖြင့် Dr Trade Receivables။ ဝင်ငွေ (Income) တိုးလာသဖြင့် Cr Sales။'
      },
      {
        tx: 'Receive Bank Loan',
        mm: 'ဘဏ်ချေးငွေ ရရှိခြင်း',
        dr: 'Bank',
        cr: 'Bank Loan',
        exp: 'ဘဏ်ငွေ (Asset) တိုးလာသဖြင့် Dr Bank။ ပေးရန်ရှိချေးငွေ (Liability) တိုးလာသဖြင့် Cr Bank Loan။'
      },
      {
        tx: 'Receive Payment from Credit Customer',
        mm: 'အကြွေးဝယ်သူထံမှ ငွေလက်ခံရရှိခြင်း',
        dr: 'Cash',
        cr: 'Trade Receivables',
        exp: 'ငွေသား/ဘဏ်ငွေ (Asset) တိုးလာသဖြင့် Dr Cash (သို့မဟုတ် Bank)။ ရရန်ရှိငွေ (Asset) လျော့ကျသဖြင့် Cr Trade Receivables။'
      },
      {
        tx: 'Payment to Supplier',
        mm: 'ပစ္စည်းပေးသွင်းသူထံ ငွေပေးချေခြင်း',
        dr: 'Trade Payables',
        cr: 'Cash',
        exp: 'ပေးရန်ရှိကြွေးမြီ (Liability) လျော့ကျသဖြင့် Dr Trade Payables။ ငွေသား/ဘဏ်ငွေ (Asset) လျော့ကျသဖြင့် Cr Cash (သို့မဟုတ် Bank)။'
      },
      {
        tx: 'Cash Purchase',
        mm: 'ငွေသားဖြင့် ဝယ်ယူခြင်း',
        dr: 'Purchases',
        cr: 'Cash',
        exp: 'အဝယ်ကုန်ကျစရိတ် (Expense) တိုးလာသဖြင့် Dr Purchases။ ငွေသား (Asset) လျော့ကျသဖြင့် Cr Cash။'
      },
      {
        tx: 'Credit Purchase',
        mm: 'အကြွေးဖြင့် ဝယ်ယူခြင်း',
        dr: 'Purchases',
        cr: 'Trade Payables',
        exp: 'အဝယ်ကုန်ကျစရိတ် (Expense) တိုးလာသဖြင့် Dr Purchases။ ပေးရန်ရှိကြွေးမြီ (Liability) တိုးလာသဖြင့် Cr Trade Payables။'
      },
      {
        tx: 'Repayment of Bank Loan',
        mm: 'ဘဏ်ချေးငွေ ပြန်လည်ပေးဆပ်ခြင်း',
        dr: 'Bank Loan',
        cr: 'Bank',
        exp: 'ချေးငွေကြွေးမြီ (Liability) လျော့ကျသဖြင့် Dr Bank Loan။ ဘဏ်ငွေ (Asset) လျော့ကျသဖြင့် Cr Bank။'
      }
    ];

    function buildSelect(id, idx, type) {
      let html = `<select class="select-input" id="${id}">`;
      html += `<option value="">-- Select ${type} --</option>`;
      accountOptions.forEach(opt => {
        html += `<option value="${opt}">${opt}</option>`;
      });
      html += `</select>`;
      return html;
    }

    const act4Body = document.getElementById('activity4-body');
    activity4Data.forEach((row, i) => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>
          <strong>${row.tx}</strong>
          <div class="mm" style="font-size:0.82rem;color:#475569;">${row.mm}</div>
          <div id="act4-exp-${i}" class="hidden-answer mm">
            <strong>Answer:</strong> Dr <strong>${row.dr}</strong> / Cr <strong>${row.cr}</strong><br/>${row.exp}
          </div>
        </td>
        <td>${buildSelect(`act4-dr-${i}`, i, 'Dr')}</td>
        <td>${buildSelect(`act4-cr-${i}`, i, 'Cr')}</td>
        <td><button class="btn btn-outline btn-sm" onclick="toggleSingleAct4(${i})">Show Answer</button></td>
      `;
      act4Body.appendChild(tr);
    });

    function toggleSingleAct4(i) {
      document.getElementById(`act4-exp-${i}`).classList.toggle('show');
    }

    function revealAllActivity4() {
      activity4Data.forEach((row, i) => {
        document.getElementById(`act4-dr-${i}`).value = row.dr;
        document.getElementById(`act4-cr-${i}`).value = row.cr;
        document.getElementById(`act4-dr-${i}`).classList.remove('wrong');
        document.getElementById(`act4-cr-${i}`).classList.remove('wrong');
        document.getElementById(`act4-dr-${i}`).classList.add('correct');
        document.getElementById(`act4-cr-${i}`).classList.add('correct');
        document.getElementById(`act4-exp-${i}`).classList.add('show');
      });
    }

    function checkActivity4() {
      activity4Data.forEach((row, i) => {
        const drEl = document.getElementById(`act4-dr-${i}`);
        const crEl = document.getElementById(`act4-cr-${i}`);
        drEl.classList.remove('correct', 'wrong');
        crEl.classList.remove('correct', 'wrong');
        drEl.classList.add(drEl.value === row.dr ? 'correct' : 'wrong');
        crEl.classList.add(crEl.value === row.cr ? 'correct' : 'wrong');
        document.getElementById(`act4-exp-${i}`).classList.add('show');
      });
    }

    // =========================================
    // 4. 16 SHORT QUESTIONS & DETAILED ANSWERS
    // =========================================
    const shortQuestions = [
      {
        en: 'What is double-entry bookkeeping?',
        mm: 'နှစ်ထပ်စာရင်းသွင်းစနစ် (Double-entry bookkeeping) ဆိုသည်မှာ အဘယ်နည်း?',
        ansEn: 'A system where every financial transaction creates two accounting entries—a debit and a credit—in different ledger accounts so that total debits always equal total credits.',
        ansMm: 'ဘဏ္ဍာရေးအရောင်းအဝယ်တိုင်းအတွက် မတူညီသော လက်ဂျာစာရင်းနှစ်ခုတွင် Debit တစ်ကြိမ်နှင့် Credit တစ်ကြိမ် သွင်းရပြီး၊ စုစုပေါင်း Debit တန်ဖိုးနှင့် Credit တန်ဖိုး အမြဲညီမျှနေစေသည့် စနစ်ဖြစ်ပါသည်။'
      },
      {
        en: 'What is the golden rule regarding total debits and total credits?',
        mm: 'စုစုပေါင်း Debit နှင့် စုစုပေါင်း Credit ဆိုင်ရာ အခြေခံစည်းမျဉ်းက အဘယ်နည်း?',
        ansEn: 'The total value of debits must always equal the total value of credits at any time.',
        ansMm: 'မည်သည့်အချိန်တွင်မဆို လက်ဂျာစာရင်းများရှိ စုစုပေါင်း Debit တန်ဖိုးသည် စုစုပေါင်း Credit တန်ဖိုးနှင့် အမြဲတမ်း ညီမျှနေရပါမည်။'
      },
      {
        en: 'What is the purpose of a journal entry?',
        mm: 'ဂျာနယ်စာရင်းသွင်းမှု (Journal entry) ၏ ရည်ရွယ်ချက်က အဘယ်နည်း?',
        ansEn: 'To specify which ledger accounts should be debited and credited, the monetary values, and a narrative explaining the transaction.',
        ansMm: 'မည်သည့်စာရင်းကို Debit/Credit လုပ်ရမည်၊ တန်ဖိုးမည်မျှဖြစ်သည်နှင့် အရောင်းအဝယ်၏ ရှင်းလင်းချက် (Narrative) ကို အတိအကျ ဖော်ပြရန် ဖြစ်ပါသည်။'
      },
      {
        en: 'What is a “narrative” in a journal entry?',
        mm: 'ဂျာနယ်စာရင်းထဲမှ “Narrative” ဆိုသည်မှာ အဘယ်နည်း?',
        ansEn: 'A brief written description under a journal entry explaining what the transaction is (e.g., “Being a cash sale”).',
        ansMm: 'ဂျာနယ်စာရင်းအောက်တွင် ထိုအရောင်းအဝယ်သည် မည်သည့်ကိစ္စဖြစ်ကြောင်း အတိုချုံးရှင်းပြထားသည့် ဖော်ပြချက် (ဥပမာ - Being a cash sale.) ဖြစ်ပါသည်။'
      },
      {
        en: 'Why do computerised accounting systems still allow manual journal entries?',
        mm: 'ကွန်ပျူတာသုံးစာရင်းကိုင်စနစ်များတွင် လက်ဖြင့်သွင်းသော ဂျာနယ် (Manual journals) ကို ဘာကြောင့် ဆက်သုံးနေရသလဲ?',
        ansEn: 'To record non-routine transactions and period-end adjustments that are not automatically processed.',
        ansMm: 'ပုံမှန်မဟုတ်သော အရောင်းအဝယ်များ (Non-routine transactions) နှင့် ဘဏ္ဍာရေးကာလအဆုံးသတ် ပြင်ဆင်မှုများ (Adjustments) ကို မှတ်တမ်းတင်ရန် အသုံးပြုပါသည်။'
      },
      {
        en: 'Which accounts are increased by a Debit entry? (Use DEAD)',
        mm: 'မည်သည့်စာရင်းအမျိုးအစားများ တိုးလာလျှင် Debit (Dr) သွင်းရသလဲ?',
        ansEn: 'Expenses, Assets, and Drawings (remember: DEAD).',
        ansMm: 'ကုန်ကျစရိတ်များ (Expenses)၊ ပိုင်ဆိုင်မှုများ (Assets) နှင့် ပိုင်ရှင်ထုတ်ယူငွေများ (Drawings) တိုးလာလျှင် Debit သွင်းရပါသည်။'
      },
      {
        en: 'Which accounts are increased by a Credit entry? (Use CLIC)',
        mm: 'မည်သည့်စာရင်းအမျိုးအစားများ တိုးလာလျှင် Credit (Cr) သွင်းရသလဲ?',
        ansEn: 'Liabilities, Income, and Capital (remember: CLIC).',
        ansMm: 'ကြွေးမြီများ (Liabilities)၊ ဝင်ငွေများ (Income) နှင့် မတည်ရင်းနှီးငွေ (Capital) တိုးလာလျှင် Credit သွင်းရပါသည်။'
      },
      {
        en: 'What is the double entry when an owner invests $5,000 cash into the business bank account?',
        mm: 'ပိုင်ရှင်က လုပ်ငန်းဘဏ်အကောင့်ထဲသို့ $5,000 ရင်းနှီးမြှုပ်နှံလျှင် မည်သို့စာရင်းသွင်းရမည်နည်း?',
        ansEn: 'Dr: Bank $5,000 / Cr: Capital $5,000.',
        ansMm: 'Dr: Bank $5,000 (Asset တိုး) / Cr: Capital $5,000 (Capital တိုး)။'
      },
      {
        en: 'If a business buys a delivery van for cash, does total Assets increase, decrease, or stay the same?',
        mm: 'လုပ်ငန်းက ပစ္စည်းပို့ယာဉ်တစ်စီးကို ငွေသားဖြင့်ဝယ်လျှင် စုစုပေါင်း Asset တန်ဖိုး ပြောင်းလဲပါသလား?',
        ansEn: 'Total Assets stay the same. One asset (Motor Vehicle) increases while another asset (Cash) decreases by the exact same amount.',
        ansMm: 'မပြောင်းလဲပါ။ ပိုင်ဆိုင်မှုတစ်ခု (Delivery Van) တိုးလာသလောက် အခြားပိုင်ဆိုင်မှုတစ်ခု (Cash) ပြန်လျော့သွားသောကြောင့် ဖြစ်ပါသည်။'
      },
      {
        en: 'What is the double entry for buying goods for resale on credit?',
        mm: 'ပြန်ရောင်းရန် ကုန်ပစ္စည်းကို အကြွေးဖြင့်ဝယ်ယူလျှင် မည်သို့စာရင်းသွင်းရမည်နည်း?',
        ansEn: 'Dr: Purchases (Expense) / Cr: Payables (Current Liability).',
        ansMm: 'Dr: Purchases (Expense တိုး) / Cr: Payables (Liability တိုး)။'
      },
      {
        en: 'What happens to a Liability account when you debit it?',
        mm: 'ကြွေးမြီစာရင်း (Liability account) ကို Debit သွင်းလိုက်လျှင် မည်သို့ဖြစ်သွားမည်နည်း?',
        ansEn: 'The liability decreases (e.g., when paying off a supplier or repaying a bank loan).',
        ansMm: 'ကြွေးမြီ (Liability) လျော့ကျသွားပါမည်။ (ဥပမာ - Supplier ထံ အကြွေးဆပ်ခြင်း သို့မဟုတ် ဘဏ်ချေးငွေ ပြန်ဆပ်ခြင်း)။'
      },
      {
        en: 'What is the difference between a Cash Sale and a Credit Sale in double entry?',
        mm: 'ငွေသားအရောင်း (Cash Sale) နှင့် အကြွေးအရောင်း (Credit Sale) ၏ စာရင်းသွင်းပုံ ကွာခြားချက်က အဘယ်နည်း?',
        ansEn: 'Both credit Sales. Cash sale debits Cash/Bank, whereas a credit sale debits Trade Receivables.',
        ansMm: 'နှစ်ခုစလုံး Cr Sales ဖြစ်သော်လည်း Cash Sale တွင် Dr Cash (သို့) Bank လုပ်ရပြီး၊ Credit Sale တွင် Dr Trade Receivables လုပ်ရပါသည်။'
      },
      {
        en: 'What is the double entry when an owner withdraws cash for personal use (Drawings)?',
        mm: 'ပိုင်ရှင်က ကိုယ်ရေးကိုယ်တာအတွက် လုပ်ငန်းမှ ငွေသားထုတ်ယူလျှင် မည်သို့စာရင်းသွင်းရမည်နည်း?',
        ansEn: 'Dr: Drawings / Cr: Cash.',
        ansMm: 'Dr: Drawings (Drawings တိုး) / Cr: Cash (Asset လျော့)။'
      },
      {
        en: 'When goods are returned by a credit customer (Sales returns), what is the double entry?',
        mm: 'အကြွေးဝယ်ယူသူထံမှ ပစ္စည်းပြန်လည်အပ်နှံလာလျှင် (Sales returns) မည်သို့စာရင်းသွင်းရမည်နည်း?',
        ansEn: 'Dr: Sales returns (reduces income) / Cr: Trade Receivables (reduces asset).',
        ansMm: 'Dr: Sales returns (ဝင်ငွေလျော့) / Cr: Trade Receivables (ရရန်ရှိငွေ လျော့)။'
      },
      {
        en: 'What is the purpose of a Trial Balance?',
        mm: 'အစမ်းရှင်းတမ်း (Trial Balance) ပြုလုပ်ရခြင်း၏ ရည်ရွယ်ချက်က အဘယ်နည်း?',
        ansEn: 'To summarize all ledger account balances and verify that total debits equal total credits (checking for mathematical errors).',
        ansMm: 'လက်ဂျာစာရင်းအားလုံး၏ လက်ကျန်များကို စုစည်းပြီး စုစုပေါင်း Debit နှင့် Credit ညီမျှခြင်း ရှိ/မရှိ စစ်ဆေးရန် ဖြစ်ပါသည်။'
      },
      {
        en: 'Which side of a ledger account is the Debit side and which is the Credit side?',
        mm: 'လက်ဂျာစာရင်း (T-account) တစ်ခုတွင် မည်သည့်ဘက်က Debit ဖြစ်ပြီး မည်သည့်ဘက်က Credit ဖြစ်သလဲ?',
        ansEn: 'The left-hand side is always Debit (Dr) and the right-hand side is always Credit (Cr).',
        ansMm: 'ဘယ်ဘက်ခြမ်းသည် အမြဲတမ်း Debit (Dr) ဖြစ်ပြီး ညာဘက်ခြမ်းသည် အမြဲတမ်း Credit (Cr) ဖြစ်ပါသည်။'
      }
    ];

    const qGrid = document.getElementById('questions-grid');
    shortQuestions.forEach((q, idx) => {
      const card = document.createElement('div');
      card.className = 'q-card';
      card.innerHTML = `
        <div>
          <span class="q-num">Q${idx + 1}</span>
          <div class="q-en">${q.en}</div>
          <div class="q-mm mm">${q.mm}</div>
        </div>
        <div>
          <button class="btn btn-primary btn-sm" onclick="toggleQuestionAns(${idx})">Show Answer / အဖြေကြည့်ရန်</button>
          <div id="q-ans-${idx}" class="hidden-answer">
            <div style="margin-bottom:0.35rem;"><strong>EN:</strong> ${q.ansEn}</div>
            <div class="mm"><strong>MM:</strong> ${q.ansMm}</div>
          </div>
        </div>
      `;
      qGrid.appendChild(card);
    });

    function toggleQuestionAns(idx) {
      document.getElementById(`q-ans-${idx}`).classList.toggle('show');
    }

    function toggleAllQuestions(show) {
      shortQuestions.forEach((_, idx) => {
        const el = document.getElementById(`q-ans-${idx}`);
        if (show) {
          el.classList.add('show');
        } else {
          el.classList.remove('show');
        }
      });
    }

    // Expose functions used by inline onclick handlers to global window scope
    window.toggleAccordion = toggleAccordion;
    window.toggleSection = toggleSection;
    window.toggleSingleAct4 = toggleSingleAct4;
    window.revealAllActivity4 = revealAllActivity4;
    window.checkActivity4 = checkActivity4;
    window.toggleQuestionAns = toggleQuestionAns;
    window.toggleAllQuestions = toggleAllQuestions;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAccaDoubleEntry);
  } else {
    initAccaDoubleEntry();
  }
})();
