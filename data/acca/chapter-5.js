/**
 * ACCA Level 2 – Irrecoverable Debts & Allowance (မြန်မာဘာသာ အသေးစိတ်)
 * Converted from gemini-code-1797841164918.html to a standalone .js file.
 *
 * Usage in any HTML page:
 *   <script src="acca_level_2_irrecoverable_debts.js"></script>
 */
(function () {
  function initAccaIrrecoverableDebts() {
    // 1. Set Document Title
    document.title = 'ACCA Level 2 – Irrecoverable Debts & Allowance (မြန်မာဘာသာ အသေးစိတ်)';

    // 2. Inject CSS Styles
    const styleEl = document.createElement('style');
    styleEl.textContent = `:root {
      --bg-body: #f8f7f4;
      --bg-card: #ffffff;
      --bg-soft-green: #eef5f0;
      --bg-soft-blue: #edf3f9;
      --bg-soft-peach: #fdf2eb;
      --bg-soft-lavender: #f3eff8;
      --border-soft: #e2e0da;
      --text-main: #2d3436;
      --text-muted: #5f6769;
      --accent-green: #4a7c59;
      --accent-blue: #4a6fa5;
      --accent-lavender: #6b5b95;
      --accent-peach: #c07a52;
      --radius: 14px;
      --shadow: 0 4px 14px rgba(0, 0, 0, 0.04);
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: "Segoe UI", "Pyidaungsu", "Myanmar Text", "Noto Sans Myanmar", sans-serif;
      background-color: var(--bg-body);
      color: var(--text-main);
      line-height: 1.75;
      padding: 20px;
    }

    .container {
      max-width: 1020px;
      margin: 0 auto;
    }

    header {
      background: linear-gradient(135deg, #f3eff8 0%, #eef5f0 100%);
      border: 1px solid var(--border-soft);
      border-radius: var(--radius);
      padding: 36px 28px;
      text-align: center;
      margin-bottom: 24px;
      box-shadow: var(--shadow);
    }

    header h1 {
      font-size: 1.95rem;
      color: var(--accent-lavender);
      margin-bottom: 8px;
    }

    header p {
      font-size: 1.05rem;
      color: var(--text-muted);
    }

    nav.toc {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      justify-content: center;
      margin-top: 20px;
    }

    nav.toc a {
      text-decoration: none;
      background: #ffffff;
      color: var(--accent-blue);
      padding: 8px 15px;
      border-radius: 999px;
      font-size: 0.88rem;
      border: 1px solid #d4e0ec;
      transition: all 0.2s ease;
    }

    nav.toc a:hover {
      background: var(--accent-blue);
      color: #ffffff;
    }

    section.card {
      background: var(--bg-card);
      border: 1px solid var(--border-soft);
      border-radius: var(--radius);
      padding: 28px;
      margin-bottom: 24px;
      box-shadow: var(--shadow);
    }

    h2 {
      font-size: 1.4rem;
      color: var(--accent-green);
      border-bottom: 2px solid var(--bg-soft-green);
      padding-bottom: 8px;
      margin-bottom: 18px;
    }

    h3 {
      font-size: 1.12rem;
      color: var(--accent-blue);
      margin: 20px 0 10px;
    }

    h4 {
      color: var(--accent-blue);
      margin: 14px 0 6px;
    }

    .bilingual-box {
      background: var(--bg-soft-green);
      border-left: 4px solid var(--accent-green);
      border-radius: 8px;
      padding: 14px 18px;
      margin: 12px 0;
    }

    .en-text {
      font-weight: 600;
      color: #243b2e;
      margin-bottom: 4px;
    }

    .my-text {
      color: #374151;
    }

    .explain-box {
      background: var(--bg-soft-peach);
      border-left: 4px solid var(--accent-peach);
      border-radius: 8px;
      padding: 14px 18px;
      margin: 12px 0;
    }

    .explain-box strong {
      color: var(--accent-peach);
    }

    .tip-box {
      background: var(--bg-soft-lavender);
      border-left: 4px solid var(--accent-lavender);
      border-radius: 8px;
      padding: 14px 18px;
      margin: 14px 0;
    }

    .tip-box strong {
      color: var(--accent-lavender);
    }

    .grid-2 {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
      gap: 16px;
      margin-top: 12px;
    }

    .mini-card {
      background: var(--bg-soft-blue);
      border: 1px solid #dce6f0;
      border-radius: 10px;
      padding: 16px;
    }

    .table-wrap {
      overflow-x: auto;
      margin: 12px 0 18px;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.92rem;
    }

    th, td {
      border: 1px solid var(--border-soft);
      padding: 8px 12px;
      text-align: left;
    }

    th {
      background: var(--bg-soft-blue);
      color: var(--accent-blue);
      font-weight: 600;
    }

    th.dr-cr {
      text-align: center;
      background: #e8f1eb;
      color: var(--accent-green);
      font-weight: 700;
    }

    td.num, th.num {
      text-align: right;
      white-space: nowrap;
    }

    tr.total-row td {
      font-weight: 700;
      background: var(--bg-soft-green);
    }

    .practice-accordion {
      border: 1px solid var(--border-soft);
      border-radius: 10px;
      margin-bottom: 12px;
      overflow: hidden;
    }

    .practice-header {
      background: var(--bg-soft-blue);
      padding: 12px 18px;
      font-weight: 700;
      color: var(--accent-blue);
      cursor: pointer;
      display: flex;
      justify-content: space-between;
      align-items: center;
    }

    .practice-header:hover {
      background: #e1ebf5;
    }

    .practice-body {
      padding: 16px 18px;
      display: none;
      background: #ffffff;
    }

    .practice-body.show {
      display: block;
    }

    .quiz-item {
      border: 1px solid var(--border-soft);
      border-radius: 10px;
      padding: 16px;
      margin-bottom: 14px;
      background: #fcfcfb;
    }

    .quiz-q {
      font-weight: 600;
      margin-bottom: 4px;
    }

    .quiz-q-my {
      color: var(--text-muted);
      font-size: 0.96rem;
      margin-bottom: 10px;
    }

    .btn-toggle {
      background: var(--bg-soft-lavender);
      color: var(--accent-lavender);
      border: 1px solid #d5cce3;
      padding: 6px 14px;
      border-radius: 8px;
      cursor: pointer;
      font-size: 0.9rem;
      font-weight: 600;
    }

    .btn-toggle:hover {
      background: #e6ddf2;
    }

    .answer-panel {
      display: none;
      margin-top: 12px;
      padding: 12px 16px;
      background: var(--bg-soft-green);
      border-radius: 8px;
      border-left: 3px solid var(--accent-green);
    }

    .answer-panel.show {
      display: block;
    }

    footer {
      text-align: center;
      color: var(--text-muted);
      font-size: 0.9rem;
      padding: 20px 0 10px;
    }`;
    document.head.appendChild(styleEl);

    // 3. Inject HTML Content
    document.body.innerHTML = `<div class="container">
    <header>
      <h1>ACCA Level 2 – Irrecoverable Debts &amp; Allowance</h1>
      <p>ကြွေးဆုံး၊ ကြွေးဆုံးလျာထားချက်၊ T-Account Logic နှင့် မေးခွန်းအဖြေအပြည့်အစုံ</p>
      <nav class="toc">
        <a href="#theory">1. Irrecoverable Debts &amp; Allowance</a>
        <a href="#logic">2. Dr/Cr Logic &amp; စာမေးပွဲလှည့်ကွက်</a>
        <a href="#examples">3. ဥပမာနှင့် မေးခွန်းများ (Ex 8, Q1–Q3)</a>
        <a href="#quiz">4. Short Questions (15 ခု)</a>
      </nav>
    </header>

    <!-- SECTION 1: THEORY -->
    <section id="theory" class="card">
      <h2>အပိုင်း (၁) – သင်ခန်းစာ ဘာသာပြန်နှင့် အသေးစိတ် ရှင်းလင်းချက်</h2>

      <h3>1.1 What are Irrecoverable Debts? (ပြန်လည်ရရှိရန် မဖြစ်နိုင်သော ကြွေးမြီ / ကြွေးဆုံး)</h3>
      <div class="bilingual-box">
        <div class="my-text"><strong>ဘာသာပြန်:</strong> Irrecoverable debts (ယခင်အခေါ် Bad debts) ဆိုသည်မှာ ဖောက်သည် (Customer) များက ပြန်လည်ပေးဆပ်နိုင်ခြင်း မရှိတော့သည့် အကြွေး (Receivables) များဖြစ်ပြီး <strong>Irrecoverable Debt expense (ကြွေးဆုံးစရိတ်)</strong> အဖြစ် စာရင်းမှ ဖယ်ရှား (Written off) ပေးရသော အကြွေးများ ဖြစ်သည်။</div>
        <ul style="margin-left: 20px; margin-top: 8px;">
          <li>ဖောက်သည်သည် ငွေကြေးအခက်အခဲ ရင်ဆိုင်နေရခြင်း (Financial difficulties)</li>
          <li>ဖောက်သည် ဒေဝါလီခံလိုက်ရခြင်း (Bankrupt)</li>
          <li>ဖောက်သည်ဘက်က လိမ်လည်လိုသော ရည်ရွယ်ချက် ရှိခြင်း (Fraudulent intentions)</li>
        </ul>
      </div>

      <div class="explain-box">
        <strong>အသေးစိတ် ရှင်းလင်းချက် &amp; Journal Entry:</strong>
        <p><strong>Write off လုပ်တယ်</strong> ဆိုတာ အဲဒီဖောက်သည်ဆီက ပိုက်ဆံ ဘယ်တော့မှ ပြန်မရနိုင်တော့ဘူး လို့ သေချာသွားလို့ စာရင်းထဲကနေ အပြီးတိုင် ဖျက်ထုတ်လိုက်တာပါ (တန်ဖိုးကို 0 သတ်မှတ်လိုက်ခြင်း)။ အကြွေးတစ်စိတ်တစ်ပိုင်း ဆပ်နိုင်ရင် မဆပ်နိုင်ဘဲ ကျန်တဲ့အပိုင်းကိုပဲ Write off လုပ်ရပါမယ်။</p>
        <ul style="margin-left: 20px; margin-top: 6px;">
          <li><strong>Dr. Irrecoverable debt (Expense)</strong> → ကြွေးဆုံးစရိတ် တိုးလာမယ် (SPL မှာ Expense အဖြစ် ပြမယ်)</li>
          <li><strong>Cr. Trade receivables (Asset)</strong> → ဖောက်သည်ဆီက ရရန်ရှိငွေ (ပိုင်ဆိုင်မှု) လျော့သွားမယ်</li>
        </ul>
      </div>

      <h3>1.2 Allowance for Irrecoverable Debts (ကြွေးဆုံးလျာထားချက်)</h3>
      <div class="bilingual-box">
        <div class="my-text"><strong>ဘာသာပြန်:</strong> ပြန်လည်ရရှိမည်ဟု မသေချာသော ရရန်ရှိငွေ (Receivables) များ၏ ခန့်မှန်းတန်ဖိုး ဖြစ်သည်။ SOFP တွင် လုပ်ငန်းအမှန်တကယ် ပြန်ရမည်ဟု မျှော်လင့်ထားသော ပမာဏ (<strong>Net trade receivables</strong>) ကိုသာ ပြသနိုင်ရန် ဤလျာထားချက်ကို Trade receivables လက်ကျန်မှ နုတ်ပေးရသည်။</div>
      </div>

      <div class="grid-2">
        <div class="mini-card">
          <h4>Irrecoverable Debt (ကြွေးဆုံး)</h4>
          <p class="my-text">ဖောက်သည် ဒေဝါလီခံသွားပြီ / ပျောက်သွားပြီ → ပြန်မရဖို့ <strong>သေချာပြီ</strong> → စာရင်းထဲက အပြီးတိုင် ဖျက်ထုတ် (Write off) လိုက်တယ်။</p>
        </div>
        <div class="mini-card">
          <h4>Allowance for Receivables (လျာထားချက်)</h4>
          <p class="my-text">ရက်လွန်နေပြီ / အခက်အခဲရှိနေတယ် → ရမလား မရဘူးလား <strong>မသေချာသေးဘူး</strong> → စာရင်းထဲက မဖျက်သေးဘဲ ကြိုတင်ကာကွယ်တဲ့အနေနဲ့ ခန့်မှန်းလျာထားငွေ သတ်မှတ်ထားတာ ဖြစ်ပါတယ်။</p>
        </div>
      </div>

      <h3>1.3 Accounting for Allowance (တိုး/လျော့ စာရင်းသွင်းနည်း)</h3>
      <div class="tip-box">
        <strong>နှစ်ကုန်တိုင်း Allowance အသစ်ကို ပြန်တွက်ရပါမယ် (ကွာခြားချက် Movement ကိုပဲ စာရင်းသွင်းပါ):</strong>
        <ul style="margin-left: 20px; margin-top: 6px;">
          <li><strong>Allowance တိုးလာရင် (Closing &gt; Opening):</strong> Dr. Irrecoverable Debts (Expense) / Cr. Allowance for Receivables</li>
          <li><strong>Allowance လျော့သွားရင် (Closing &lt; Opening):</strong> Dr. Allowance for Receivables / Cr. Irrecoverable Debts (Expense လျော့သွားမယ်)</li>
          <li><strong>Aged Receivables Analysis:</strong> ဖောက်သည်အကြွေးတွေကို သက်တမ်းအလိုက် (0–30 ရက်၊ 31–60 ရက်၊ 60+ ရက်) ခွဲပြတဲ့ ဇယားဖြစ်ပြီး Credit control ထိရောက်ဖို့ သုံးပါတယ်။</li>
        </ul>
      </div>
    </section>

    <!-- SECTION 2: LOGIC & EXAM TRICKS -->
    <section id="logic" class="card">
      <h2>T-Account Dr/Cr Logic နှင့် စာမေးပွဲလှည့်ကွက်များ</h2>

      <div class="grid-2">
        <div class="mini-card">
          <h4>1. Trade Receivables (Asset)</h4>
          <p class="my-text">Dr ဘက်က တိုးပြီး (Balance b/d, Credit sales) Cr ဘက်က လျော့ပါတယ် (Cash received, Irrecoverable debts written off)။</p>
        </div>
        <div class="mini-card">
          <h4>2. Allowance for Receivables (Contra-Asset)</h4>
          <p class="my-text">Asset ကို လျှော့ချပေးတဲ့ ပြောင်းပြန်အကောင့်ဖြစ်လို့ Cr ဘက်မှာ အမြဲနေပါတယ်။ တိုးလာရင် Cr၊ လျော့သွားရင် Dr။</p>
        </div>
      </div>

      <div class="explain-box">
        <strong>Percentage Allowance တွက်နည်း အဆင့် (၂) ဆင့်:</strong>
        <ol style="margin-left: 20px; margin-top: 6px;">
          <li><strong>ပထမအဆင့်:</strong> Closing Receivables ထဲကနေ တကယ်ဆုံးရှုံးသွားတဲ့ Irrecoverable debts (Write off) ကို အရင်ဆုံး နုတ်ပစ်ပါ။ (Write off လုပ်ပြီးသားအကြွေးကို ထပ်ပြီး % တွက်လို့ မရပါ။)</li>
          <li><strong>ဒုတိယအဆင့်:</strong> အဲဒီကျန်တဲ့ အသားတင် Closing Receivables အပေါ်မှာမှ % (ဥပမာ 5%) မြှောက်ပြီး Closing Allowance အသစ်ကို ရှာပါ။</li>
        </ol>
      </div>

      <div class="tip-box">
        <strong>Decrease in Allowance ဥပမာ:</strong>
        Opening Allowance = $500 | Closing Allowance = $350 → လျော့ကျငွေ <strong>$150</strong> (Dr. Allowance $150 / Cr. Irrecoverable debts expense $150)။ တခြား Write off $400 ရှိရင် SPL မှာ ပြရမယ့် Irrecoverable debt expense က <strong>$400 − $150 = $250</strong> ပဲ ရှိပါတော့မယ်။
      </div>
    </section>

    <!-- SECTION 3: WORKED EXAMPLES -->
    <section id="examples" class="card">
      <h2>အပိုင်း (၂) – ဥပမာနှင့် မေးခွန်းများ (အဖြေအပြည့်အစုံ)</h2>

      <!-- Example 8 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Example 8 – Sakura &amp; Bakura (Write-off Journal Entries)</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <p class="my-text"><strong>1. Sakura (ဒေဝါလီခံသွားသဖြင့် အားလုံး Write off):</strong></p>
          <p class="my-text">Dr. Irrecoverable debt (expense) <strong>$7,845.36</strong> / Cr. Trade receivables (asset) <strong>$7,845.36</strong></p>
          <p class="my-text" style="margin-top: 10px;"><strong>2. Bakura ($780 ပေးရန်ရှိရာ $1 လျှင် $0.20 သာ ဆပ်နိုင်):</strong></p>
          <p class="my-text">Cash received = $780 × 0.20 = <strong>$156</strong> | Write off = $780 − $156 = <strong>$624</strong></p>
          <p class="my-text">Dr. Irrecoverable debt (expense) <strong>$624</strong> / Cr. Trade receivables (asset) <strong>$624</strong></p>
        </div>
      </div>

      <!-- Question 1 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (1) – Total Receivables &amp; Irrecoverable Debts Account</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <p class="my-text">Opening = $8,600 | Credit sales = $44,000 | Receipts = $49,000 | Write-off = $180 + $420 = $600 (Sales tax % ပေးမထားသဖြင့် စုစုပေါင်း $600 ကို တိုက်ရိုက် Write off လုပ်သည်)</p>
          <h4>Total Receivables Account</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th colspan="2" class="dr-cr">Dr ($)</th><th colspan="2" class="dr-cr">Cr ($)</th></tr></thead>
              <tbody>
                <tr><td>Balance b/d (1.10.X7)</td><td class="num">8,600</td><td>Cash received</td><td class="num">49,000</td></tr>
                <tr><td>Credit sales</td><td class="num">44,000</td><td>Irrecoverable debts (180+420)</td><td class="num">600</td></tr>
                <tr><td></td><td class="num"></td><td><strong>Balance c/d</strong></td><td class="num"><strong>3,000</strong></td></tr>
                <tr class="total-row"><td>Total</td><td class="num">52,600</td><td>Total</td><td class="num">52,600</td></tr>
                <tr><td>Balance b/d (1.10.X8)</td><td class="num">3,000</td><td></td><td></td></tr>
              </tbody>
            </table>
          </div>
          <h4>Irrecoverable Debts Account</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th colspan="2" class="dr-cr">Dr ($)</th><th colspan="2" class="dr-cr">Cr ($)</th></tr></thead>
              <tbody>
                <tr><td>Total receivables</td><td class="num">180</td><td>SPL</td><td class="num">600</td></tr>
                <tr><td>Total receivables</td><td class="num">420</td><td></td><td class="num"></td></tr>
                <tr class="total-row"><td>Total</td><td class="num">600</td><td>Total</td><td class="num">600</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Question 2 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (2) – John Stamp (Full T-Accounts &amp; SOFP Extract)</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <p class="my-text">Opening Allowance = $3,400 | Closing Allowance = $5,000 → Increase = <strong>$1,600</strong></p>
          <h4>Trade Receivables Control Account</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th colspan="2" class="dr-cr">Dr ($)</th><th colspan="2" class="dr-cr">Cr ($)</th></tr></thead>
              <tbody>
                <tr><td>Balance b/d (1.1.X6)</td><td class="num">68,000</td><td>Cash collected</td><td class="num">340,000</td></tr>
                <tr><td>Credit sales</td><td class="num">354,000</td><td>Irrecoverable debts</td><td class="num">2,000</td></tr>
                <tr><td></td><td class="num"></td><td><strong>Balance c/d</strong></td><td class="num"><strong>80,000</strong></td></tr>
                <tr class="total-row"><td>Total</td><td class="num">422,000</td><td>Total</td><td class="num">422,000</td></tr>
              </tbody>
            </table>
          </div>
          <h4>Irrecoverable Debts Account</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th colspan="2" class="dr-cr">Dr ($)</th><th colspan="2" class="dr-cr">Cr ($)</th></tr></thead>
              <tbody>
                <tr><td>Trade receivables</td><td class="num">2,000</td><td>SPL</td><td class="num">3,600</td></tr>
                <tr><td>Allowance (Increase)</td><td class="num">1,600</td><td></td><td class="num"></td></tr>
                <tr class="total-row"><td>Total</td><td class="num">3,600</td><td>Total</td><td class="num">3,600</td></tr>
              </tbody>
            </table>
          </div>
          <div class="bilingual-box">
            <strong>SOFP Extract (Current Assets):</strong> Trade receivables $80,000 − Allowance $5,000 = <strong>Net Trade Receivables $75,000</strong>
          </div>
        </div>
      </div>

      <!-- Question 3 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (3) – 5% Allowance on Closing Receivables</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <p class="my-text">Closing Receivables = $5,000 + $2,000 − $4,000 − $120 = <strong>$2,880</strong><br/>
            Closing Allowance (5%) = $2,880 × 5% = <strong>$144</strong><br/>
            Increase in Allowance = $144 − $100 = <strong>$44</strong><br/>
            Total Irrecoverable Debts Expense (SPL) = $120 + $44 = <strong>$164</strong>
          </p>
          <div class="bilingual-box">
            <strong>SOFP Extract (Current Assets):</strong> Trade receivables $2,880 − Allowance (5%) $144 = <strong>Net Trade Receivables $2,736</strong>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 4: 15 SHORT QUESTIONS -->
    <section id="quiz" class="card">
      <h2>Short Questions &amp; Answers (လေ့ကျင့်ရန် မေးခွန်းတို ၁၅ ခု)</h2>
      <div id="quiz-container"></div>
    </section>

    <footer>
      ACCA Foundation (Level 2) – Irrecoverable Debts &amp; Allowance • Self-Study Guide
    </footer>
  </div>`;

    // 4. Interactive Logic
    function toggleAccordion(header) {
      header.nextElementSibling.classList.toggle("show");
    }

    const questions = [
      { en: "1. What is an Irrecoverable Debt?", my: "Irrecoverable debt (ကြွေးဆုံး) ဆိုတာ ဘာလဲ?", ansEn: "A receivable owed by a customer that is confirmed as uncollectable and written off as an expense.", ansMy: "ဖောက်သည်ထံမှ ပြန်လည်ရရှိရန် မဖြစ်နိုင်တော့ကြောင်း သေချာသွားသဖြင့် စာရင်းမှ အပြီးတိုင်ဖျက်ထုတ်လိုက်ရသော အကြွေး ဖြစ်သည်။" },
      { en: "2. What is the former name of Irrecoverable Debts?", my: "Irrecoverable debts ကို ယခင်က မည်သို့ခေါ်သနည်း?", ansEn: "Bad debts.", ansMy: "Bad debts ဟု ခေါ်ပါသည်။" },
      { en: "3. What is the journal entry to write off an irrecoverable debt?", my: "ကြွေးဆုံးတစ်ခုကို Write off လုပ်ရန် Journal Entry က ဘာလဲ?", ansEn: "Dr Irrecoverable debt expense / Cr Trade receivables.", ansMy: "Dr Irrecoverable debt (Expense) / Cr Trade receivables (Asset) ဖြစ်သည်။" },
      { en: "4. What is the difference between an Irrecoverable Debt and an Allowance for Receivables?", my: "ကြွေးဆုံးနှင့် ကြွေးဆုံးလျာထားချက် ဘာကွာသနည်း?", ansEn: "Irrecoverable debt is confirmed uncollectable and written off; Allowance is an estimate of doubtful debts still being pursued.", ansMy: "ကြွေးဆုံးသည် ပြန်မရဖို့သေချာ၍ အပြီးဖျက်ထုတ်ခြင်းဖြစ်ပြီး၊ လျာထားချက်သည် မသေချာသေးသောကြောင့် ကြိုတင်ခန့်မှန်းထားခြင်း ဖြစ်သည်။" },
      { en: "5. What type of account is Allowance for Receivables?", my: "Allowance for Receivables သည် မည်သည့်အကောင့်အမျိုးအစား ဖြစ်သနည်း?", ansEn: "A contra-asset account (always has a Credit balance).", ansMy: "Asset တန်ဖိုးကို လျှော့ချပေးသည့် Contra-asset အကောင့် (Credit balance) ဖြစ်သည်။" },
      { en: "6. How is Allowance for Receivables presented in the SOFP?", my: "SOFP တွင် Allowance ကို မည်သို့ ဖော်ပြသနည်း?", ansEn: "Deducted from closing Trade Receivables to show Net Trade Receivables.", ansMy: "Current Assets အောက်ရှိ Trade receivables ထဲမှ နုတ် (−) ၍ Net trade receivables ကို ပြသည်။" },
      { en: "7. Which amount of allowance goes into the SPL?", my: "SPL ထဲသို့ မည်သည့် Allowance ပမာဏကို ထည့်ရသနည်း?", ansEn: "Only the movement (increase or decrease) between opening and closing allowance.", ansMy: "Opening နှင့် Closing allowance ၏ ကွာခြားချက် (တိုးလာငွေ သို့မဟုတ် လျော့သွားငွေ) ကိုသာ ထည့်ရသည်။" },
      { en: "8. What is the journal entry for an increase in Allowance for Receivables?", my: "Allowance တိုးလာလျှင် မည်သို့ စာရင်းသွင်းရသနည်း?", ansEn: "Dr Irrecoverable debt expense / Cr Allowance for receivables.", ansMy: "Dr Irrecoverable debt expense / Cr Allowance for receivables ဖြစ်သည်။" },
      { en: "9. What is the journal entry for a decrease in Allowance for Receivables?", my: "Allowance လျော့သွားလျှင် မည်သို့ စာရင်းသွင်းရသနည်း?", ansEn: "Dr Allowance for receivables / Cr Irrecoverable debt expense.", ansMy: "Dr Allowance for receivables / Cr Irrecoverable debt expense (Expense လျော့ကျခြင်း) ဖြစ်သည်။" },
      { en: "10. Should written-off debts be included when calculating a percentage allowance?", my: "ရာခိုင်နှုန်းဖြင့် Allowance တွက်ရာတွင် Write off လုပ်ပြီးသားအကြွေးများကို ထည့်တွက်ရသလား?", ansEn: "No. Deduct write-offs first, then apply the percentage to remaining receivables.", ansMy: "မထည့်ရပါ။ Write off ကို အရင်နုတ်ပြီး ကျန်သော Receivables အပေါ်တွင်သာ % တွက်ရသည်။" },
      { en: "11. What is an Aged Receivables Analysis?", my: "Aged Receivables Analysis ဆိုတာ ဘာလဲ?", ansEn: "A report classifying customer balances by how long they have been overdue (e.g., 0–30, 31–60, 60+ days).", ansMy: "ဖောက်သည်အကြွေးများကို ရက်သက်တမ်းအလိုက် ခွဲပြထားသော ဇယားဖြစ်ပြီး ကြွေးတောင်းရန် (Credit control) အသုံးပြုသည်။" },
      { en: "12. If a customer owes $780 and pays $0.20 per $1, how much is written off?", my: "$780 ပေးရန်ရှိသူက $1 လျှင် $0.20 သာ ဆပ်နိုင်လျှင် မည်မျှ Write off လုပ်ရသနည်း?", ansEn: "$624 ($780 − $156 cash received).", ansMy: "ရရှိငွေ $156 ကို နုတ်လိုက်လျှင် $624 ကို Write off လုပ်ရမည်။" },
      { en: "13. Opening allowance is $500 and closing allowance is $350. If write-offs are $400, what is the SPL expense?", my: "Opening $500, Closing $350, Write-off $400 ဖြစ်လျှင် SPL expense မည်မျှနည်း?", ansEn: "$250 ($400 write-off − $150 decrease in allowance).", ansMy: "$400 − $150 (လျော့ကျငွေ) = $250 ဖြစ်သည်။" },
      { en: "14. Trade receivables = $80,000, Closing Allowance = $5,000. What is Net Trade Receivables?", my: "Trade receivables $80,000 နှင့် Allowance $5,000 ဖြစ်လျှင် Net Trade Receivables မည်မျှနည်း?", ansEn: "$75,000.", ansMy: "$80,000 − $5,000 = $75,000 ဖြစ်သည်။" },
      { en: "15. Give two common reasons why a customer debt becomes irrecoverable.", my: "အကြွေးတစ်ခု ကြွေးဆုံးဖြစ်ရသည့် အကြောင်းရင်း (၂) ခုကို ပြောပါ။", ansEn: "Customer bankruptcy, financial difficulties, or fraudulent intentions.", ansMy: "ဖောက်သည် ဒေဝါလီခံခြင်း၊ ငွေကြေးအခက်အခဲဖြစ်ခြင်း (သို့မဟုတ်) လိမ်လည်လိုသော ရည်ရွယ်ချက်ရှိခြင်း တို့ ဖြစ်သည်။" }
    ];

    const container = document.getElementById("quiz-container");
    questions.forEach((q, idx) => {
      const div = document.createElement("div");
      div.className = "quiz-item";
      div.innerHTML = `
        <div class="quiz-q">${q.en}</div>
        <div class="quiz-q-my">${q.my}</div>
        <button class="btn-toggle" onclick="toggleAnswer(${idx})">အဖြေနှင့် ရှင်းလင်းချက် ကြည့်ရန် (Show Answer)</button>
        <div class="answer-panel" id="ans-${idx}">
          <div class="en-text">${q.ansEn}</div>
          <div class="my-text">${q.ansMy}</div>
        </div>
      `;
      container.appendChild(div);
    });

    function toggleAnswer(idx) {
      document.getElementById(`ans-${idx}`).classList.toggle("show");
    }

    // Expose functions used by inline onclick handlers to global window scope
    window.toggleAccordion = toggleAccordion;
    window.toggleAnswer = toggleAnswer;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAccaIrrecoverableDebts);
  } else {
    initAccaIrrecoverableDebts();
  }
})();
