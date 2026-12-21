/**
 * ACCA Level 2 – Chapter 1: Basic Bookkeeping Procedure (မြန်မာဘာသာ အသေးစိတ်)
 * Converted from gemini-code-1797844442732.html to a standalone .js file.
 *
 * Usage in any HTML page:
 *   <script src="acca_level_2_chapter_1_basic_bookkeeping_procedure.js"></script>
 */
(function () {
  function initAccaChapter1() {
    // 1. Set Document Title
    document.title = 'ACCA Level 2 – Chapter 1: Basic Bookkeeping Procedure (မြန်မာဘာသာ အသေးစိတ်)';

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

    * { box-sizing: border-box; margin: 0; padding: 0; }

    body {
      font-family: "Segoe UI", "Pyidaungsu", "Myanmar Text", "Noto Sans Myanmar", sans-serif;
      background-color: var(--bg-body);
      color: var(--text-main);
      line-height: 1.75;
      padding: 20px;
    }

    .container { max-width: 1020px; margin: 0 auto; }

    header {
      background: linear-gradient(135deg, #eef5f0 0%, #edf3f9 100%);
      border: 1px solid var(--border-soft);
      border-radius: var(--radius);
      padding: 36px 28px;
      text-align: center;
      margin-bottom: 24px;
      box-shadow: var(--shadow);
    }

    header h1 { font-size: 1.95rem; color: var(--accent-green); margin-bottom: 8px; }
    header p { font-size: 1.05rem; color: var(--text-muted); }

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

    nav.toc a:hover { background: var(--accent-blue); color: #ffffff; }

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

    h3 { font-size: 1.12rem; color: var(--accent-blue); margin: 18px 0 8px; }
    h4 { color: var(--accent-blue); margin: 12px 0 6px; }

    .grid-2 {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(290px, 1fr));
      gap: 16px;
      margin-top: 12px;
    }

    .mini-card {
      background: var(--bg-soft-blue);
      border: 1px solid #dce6f0;
      border-radius: 10px;
      padding: 16px 18px;
    }

    .mini-card.green { background: var(--bg-soft-green); border-color: #d0e2d5; }
    .mini-card.peach { background: var(--bg-soft-peach); border-color: #eed4c4; }

    .bilingual-box {
      background: var(--bg-soft-green);
      border-left: 4px solid var(--accent-green);
      border-radius: 8px;
      padding: 12px 16px;
      margin: 12px 0;
    }

    .explain-box {
      background: var(--bg-soft-peach);
      border-left: 4px solid var(--accent-peach);
      border-radius: 8px;
      padding: 12px 16px;
      margin: 12px 0;
    }

    .explain-box strong { color: var(--accent-peach); }

    .tip-box {
      background: var(--bg-soft-lavender);
      border-left: 4px solid var(--accent-lavender);
      border-radius: 8px;
      padding: 12px 16px;
      margin: 12px 0;
    }

    .tip-box strong { color: var(--accent-lavender); }

    .table-wrap { overflow-x: auto; margin: 12px 0 16px; }

    table { width: 100%; border-collapse: collapse; font-size: 0.9rem; }

    th, td { border: 1px solid var(--border-soft); padding: 8px 10px; text-align: left; }

    th { background: var(--bg-soft-blue); color: var(--accent-blue); font-weight: 600; }

    td.num, th.num { text-align: right; white-space: nowrap; }
    tr.total-row td { font-weight: 700; background: var(--bg-soft-green); }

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

    .practice-header:hover { background: #e1ebf5; }
    .practice-body { padding: 16px 18px; display: none; background: #ffffff; }
    .practice-body.show { display: block; }

    .quiz-item {
      border: 1px solid var(--border-soft);
      border-radius: 10px;
      padding: 16px;
      margin-bottom: 14px;
      background: #fcfcfb;
    }

    .quiz-q { font-weight: 600; margin-bottom: 4px; }
    .quiz-q-my { color: var(--text-muted); font-size: 0.96rem; margin-bottom: 10px; }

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

    .btn-toggle:hover { background: #e6ddf2; }

    .answer-panel {
      display: none;
      margin-top: 12px;
      padding: 12px 16px;
      background: var(--bg-soft-green);
      border-radius: 8px;
      border-left: 3px solid var(--accent-green);
    }

    .answer-panel.show { display: block; }

    .en-text { font-weight: 600; color: #243b2e; margin-bottom: 4px; }
    .my-text { color: #374151; }

    footer { text-align: center; color: var(--text-muted); font-size: 0.9rem; padding: 20px 0 10px; }`;
    document.head.appendChild(styleEl);

    // 3. Inject HTML Content
    document.body.innerHTML = `<div class="container">
    <header>
      <h1>ACCA Level 2 – Chapter 1: Basic Bookkeeping Procedure</h1>
      <p>အခြေခံ စာရင်းရေးသွင်းခြင်း လုပ်ငန်းစဉ် – ဘာသာပြန်၊ Source Documents၊ Day Books နှင့် Q1–Q3 အဖြေအပြည့်အစုံ</p>
      <nav class="toc">
        <a href="#intro">1. Business &amp; Accounting</a>
        <a href="#cycle">2. Accounting Cycle &amp; Users</a>
        <a href="#docs">3. Financial Documents</a>
        <a href="#daybooks">4. Books of Prime Entry</a>
        <a href="#examples">5. Activity &amp; Q1–Q3</a>
        <a href="#quiz">6. Short Questions (15 ခု)</a>
      </nav>
    </header>

    <!-- SECTION 1: BUSINESS & ACCOUNTING -->
    <section id="intro" class="card">
      <h2>1.1 Bookkeeping and Accounting in Business</h2>

      <div class="bilingual-box">
        <p><strong>1.1.1 What is a Business?</strong> လုပ်ငန်းဆိုသည်မှာ ပိုင်ရှင်အတွက် အမြတ် (Profit) ရရှိစေရန် ရည်ရွယ်သော အဖွဲ့အစည်းဖြစ်သည်။ <strong>Profit = Income − Expenses</strong>။</p>
        <p style="margin-top: 6px;"><strong>1.1.2 Ownership &amp; Business Entity:</strong> ပိုင်ရှင်ထည့်သွင်းသော ပိုင်ဆိုင်မှုကို <strong>Capital</strong> ဟုခေါ်သည်။ FA1 တွင် <strong>Sole Trader</strong> (တစ်ဦးတည်းပိုင်လုပ်ငန်း) ကို အခြေခံထားပြီး လုပ်ငန်းစာရင်းတွင် ပိုင်ရှင်၏ ကိုယ်ပိုင်အသုံးစရိတ်များ မပါဝင်ရပါ (ထုတ်သုံးပါက <strong>Drawings</strong> အဖြစ်သာ မှတ်တမ်းတင်ရသည်)။</p>
      </div>

      <div class="grid-2">
        <div class="mini-card green">
          <h3 style="margin-top:0; color: var(--accent-green);">Bookkeeping (စာရင်းရေးသွင်းခြင်း)</h3>
          <p class="my-text">ဘဏ္ဍာရေးအရောင်းအဝယ်များကို အတိတ်မှတ်တမ်းအဖြစ် ပြည့်စုံတိကျစွာ နေ့စဉ်မှတ်တမ်းတင်ခြင်း။</p>
        </div>
        <div class="mini-card">
          <h3 style="margin-top:0;">Accounting (စာရင်းကိုင်ပညာ)</h3>
          <p class="my-text">Bookkeeper မှ စုစည်းထားသော အချက်အလက်များကို အသုံးပြု၍ ဘဏ္ဍာရေးရှင်းတမ်းများ (Financial Statements) ပြုစုခြင်း။</p>
        </div>
      </div>
    </section>

    <!-- SECTION 2: ACCOUNTING CYCLE & USERS -->
    <section id="cycle" class="card">
      <h2>1.1.4 Accounting Cycle &amp; 1.1.5 Users</h2>
      <div class="explain-box">
        <strong>Accounting Cycle (စာရင်းကိုင် လုပ်ငန်းစဉ် ၅ ဆင့်):</strong>
        <ol style="margin-left: 20px; margin-top: 6px;">
          <li><strong>Business Transactions:</strong> အရောင်း/အဝယ်/လစာ စသည့် လုပ်ငန်းဆောင်ရွက်ချက်များ ဖြစ်ပေါ်ခြင်း။</li>
          <li><strong>Financial Documents (Source Documents):</strong> အထောက်အထား စာရွက်စာတမ်းများ (Invoice, Credit note) ရရှိ/ထုတ်ပေးပြီး <strong>Recording</strong> (မှတ်တမ်းတင်ခြင်း)။</li>
          <li><strong>General Ledger Accounts:</strong> Double-entry စနစ်ဖြင့် သက်ဆိုင်ရာ Ledger အကောင့်များထဲ <strong>Classifying</strong> (ခွဲခြားထည့်သွင်းခြင်း)။</li>
          <li><strong>Trial Balance:</strong> Ledger လက်ကျန်များကို စုစည်းပြီး <strong>Summarising</strong> (အကျဉ်းချုပ်စစ်ဆေးခြင်း)။</li>
          <li><strong>Financial Statements:</strong> SPL နှင့် SOFP ပြုစုပြီး <strong>Communicating</strong> (တင်ပြခြင်း)။</li>
        </ol>
      </div>

      <h3>Users of Financial Information (ဘဏ္ဍာရေးရှင်းတမ်း အသုံးပြုသူများ)</h3>
      <div class="grid-2">
        <div class="mini-card"><strong>Tax Authorities:</strong> အခွန်မှန်ကန်စွာ တွက်ချက်ပေးဆောင်ခြင်း ရှိ/မရှိ စစ်ဆေးရန်။</div>
        <div class="mini-card"><strong>Future Investors:</strong> ငွေမမြှုပ်နှံမီ လုပ်ငန်း၏ စွမ်းဆောင်ရည်ကို သိရှိရန်။</div>
        <div class="mini-card"><strong>Bank Managers:</strong> ချေးငွေ (Bank loan) ခွင့်ပြုခြင်းမပြုမီ စစ်ဆေးရန်။</div>
        <div class="mini-card"><strong>Suppliers:</strong> အကြွေးစနစ် (Credit account) ပေးခြင်းမပေးမီ ငွေပေးချေနိုင်စွမ်းကို ကြည့်ရှုရန်။</div>
      </div>
    </section>

    <!-- SECTION 3: FINANCIAL DOCUMENTS -->
    <section id="docs" class="card">
      <h2>1.2 &amp; 1.3 Financial Documents (အထောက်အထား စာရွက်စာတမ်း ၁၁ မျိုး)</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Document (စာရွက်စာတမ်း)</th><th>အဓိပ္ပာယ်နှင့် အသုံးပြုပုံ</th></tr></thead>
          <tbody>
            <tr><td><strong>Quotation</strong></td><td>ရောင်းသူမှ ဈေးနှုန်းအသေးစိတ် ဖော်ပြပေးပို့သော စာရွက်။</td></tr>
            <tr><td><strong>Purchase Order</strong></td><td>ဝယ်သူမှ မှာယူလိုသော ပစ္စည်းစာရင်းကို ရေးသား၍ ရောင်းသူထံ ပို့သောစာရွက်။</td></tr>
            <tr><td><strong>Delivery Note</strong></td><td>ပစ္စည်းပို့ဆောင်စဉ် ပစ္စည်းနှင့်အတူ ပါလာသော စာရွက် (ဝယ်သူမှ လက်မှတ်ထိုးရသည်)။</td></tr>
            <tr><td><strong>Goods Received Note (GRN)</strong></td><td>မှာထားသည့်အတိုင်း အပြည့်အစုံ ရောက်/မရောက် ဝယ်သူဘက်မှ အတွင်းပိုင်းစစ်ဆေးသည့် စာရွက်။</td></tr>
            <tr><td><strong>Invoice</strong></td><td>အကြွေးရောင်းဝယ်မှုအတွက် ထုတ်ပေးသော ငွေတောင်းခံလွှာ။</td></tr>
            <tr><td><strong>Credit Note</strong></td><td>ပစ္စည်းပျက်စီး/မှားယွင်း၍ ပြန်အပ်သည့်အခါ မူလ Invoice တန်ဖိုးကို လျှော့ချပေးရန် ရောင်းသူ (Supplier) က ထုတ်ပေးသော စာရွက်။</td></tr>
            <tr><td><strong>Debit Note</strong></td><td>Credit Note ထုတ်ပေးရန် ဝယ်သူ (Customer) က တောင်းဆိုသည့် စာရွက်။</td></tr>
            <tr><td><strong>Statement of Account</strong></td><td>တစ်လအတွင်း အရောင်းအဝယ်အားလုံးနှင့် လကုန်ပေးရန်ကျန်ငွေကို ဖော်ပြပြီး Supplier က Customer ထံ ပို့သောစာရွက်။</td></tr>
            <tr><td><strong>Remittance Advice</strong></td><td>ငွေပေးချေပြီးကြောင်း ပြသရန် Customer က Supplier ထံ ပို့သောစာရွက်။</td></tr>
            <tr><td><strong>Cheque</strong></td><td>ဘဏ်မှ ငွေလွှဲပေးရန် ခွင့်ပြုသည့် စာရွက်စာတမ်း။</td></tr>
            <tr><td><strong>Petty Cash Voucher</strong></td><td>အသေးသုံးငွေသေတ္တာမှ ငွေထုတ်သုံးမှုကို မှတ်တမ်းတင်သည့် ဘောက်ချာ။</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- SECTION 4: BOOKS OF PRIME ENTRY -->
    <section id="daybooks" class="card">
      <h2>2.1 Cash vs Credit Transactions &amp; Books of Prime Entry</h2>
      <div class="tip-box">
        <strong>မူလစာရင်းသွင်းစာအုပ် (Books of Original Entry) ၇ အုပ်:</strong>
        <ol style="margin-left: 20px; margin-top: 6px;">
          <li><strong>Sales Day Book:</strong> အကြွေးအရောင်း (Credit sales) မှတ်တမ်းတင်ရန်။</li>
          <li><strong>Purchases Day Book:</strong> အကြွေးအဝယ် (Credit purchases) မှတ်တမ်းတင်ရန်။</li>
          <li><strong>Returns Inwards (Sales Returns) Day Book:</strong> ဖောက်သည်မှ ပြန်အပ်သော ပစ္စည်းများ (Credit notes to customers)။</li>
          <li><strong>Returns Outwards (Purchases Returns) Day Book:</strong> Supplier ထံ ပြန်ပို့သော ပစ္စည်းများ (Credit notes from suppliers)။</li>
          <li><strong>Cash Book:</strong> ငွေသားနှင့် ဘဏ်အဝင်/အထွက် မှတ်တမ်းတင်ရန်။</li>
          <li><strong>Petty Cash Book:</strong> အသေးသုံးငွေ အထွက်များ မှတ်တမ်းတင်ရန်။</li>
          <li><strong>General Journal:</strong> အခြားအထူးအရောင်းအဝယ်များ (Non-routine items) မှတ်တမ်းတင်ရန်။</li>
        </ol>
      </div>
    </section>

    <!-- SECTION 5: ACTIVITY & Q1-Q3 -->
    <section id="examples" class="card">
      <h2>အပိုင်း (၂) – ပါပြီးသား မေးခွန်းနှင့် အဖြေအပြည့်အစုံ (Activity 1 &amp; Q1–Q3)</h2>

      <!-- Activity 1 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Activity 1 – Q1 to Q3 Answers</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <p class="my-text"><strong>Q1 (Bookkeeping vs Accounting):</strong> Bookkeeping သည် နေ့စဉ် ဘဏ္ဍာရေးအရောင်းအဝယ်များကို တိကျစွာ မှတ်တမ်းတင်ခြင်း ဖြစ်ပြီး၊ Accounting သည် ထိုမှတ်တမ်းများဖြင့် ဘဏ္ဍာရေးရှင်းတမ်းများ ပြုစုတင်ပြခြင်း ဖြစ်သည်။</p>
          <p class="my-text" style="margin-top:6px;"><strong>Q2 (Profit):</strong> Profit = Income − Expenses (ဝင်ငွေမှ စရိတ်နုတ်ပြီး ကျန်သော ပိုလျှံငွေ)။</p>
          <p class="my-text" style="margin-top:6px;"><strong>Q3 (Personal expenses):</strong> No. လုပ်ငန်းစာရင်းတွင် ပိုင်ရှင်၏ ကိုယ်ပိုင်အသုံးစရိတ်များ မထည့်ရပါ (ထုတ်သုံးပါက Drawings အဖြစ်သာ မှတ်တမ်းတင်ရသည်)။</p>
        </div>
      </div>

      <!-- Q1 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (1) – Year 8 January (Trade Discount ပါဝင်သော Day Books ၄ အုပ်)</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <p class="my-text"><em>မှတ်ချက်: Trade discount ကို Day Book ထဲသို့ မထည့်မီ List price မှ တိုက်ရိုက်နုတ်ပေးရပါမည်။ ပြန်အပ်သည့်အခါတွင်လည်း မူလ % အတိုင်း နုတ်ရပါမည်။</em></p>
          <h4>1. Sales Day Book</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Date</th><th>Customer</th><th class="num">List Price ($)</th><th class="num">Trade Discount</th><th class="num">Net ($)</th></tr></thead>
              <tbody>
                <tr><td>Jan 1</td><td>K Devine</td><td class="num">320</td><td class="num">10% ($32)</td><td class="num">288</td></tr>
                <tr><td>Jan 9</td><td>P Starkey</td><td class="num">360</td><td class="num">15% ($54)</td><td class="num">306</td></tr>
                <tr><td>Jan 15</td><td>K Devine</td><td class="num">260</td><td class="num">15% ($39)</td><td class="num">221</td></tr>
                <tr><td>Jan 21</td><td>D Lemon</td><td class="num">520</td><td class="num">20% ($104)</td><td class="num">416</td></tr>
                <tr class="total-row"><td colspan="4">Total</td><td class="num">1,231</td></tr>
              </tbody>
            </table>
          </div>
          <h4>2. Purchases Day Book</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Date</th><th>Supplier</th><th class="num">List Price ($)</th><th class="num">Trade Discount</th><th class="num">Net ($)</th></tr></thead>
              <tbody>
                <tr><td>Jan 3</td><td>S Letts</td><td class="num">530</td><td class="num">10% ($53)</td><td class="num">477</td></tr>
                <tr><td>Jan 18</td><td>P Boyle</td><td class="num">89</td><td class="num">—</td><td class="num">89</td></tr>
                <tr class="total-row"><td colspan="4">Total</td><td class="num">566</td></tr>
              </tbody>
            </table>
          </div>
          <h4>3. Returns Inwards (Sales Returns) Day Book</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Date</th><th>Customer</th><th class="num">List Price ($)</th><th class="num">Trade Discount</th><th class="num">Net ($)</th></tr></thead>
              <tbody>
                <tr><td>Jan 6</td><td>K Devine (from Jan 1)</td><td class="num">60</td><td class="num">10% ($6)</td><td class="num">54</td></tr>
                <tr><td>Jan 31</td><td>D Lemon (from Jan 21)</td><td class="num">80</td><td class="num">20% ($16)</td><td class="num">64</td></tr>
                <tr class="total-row"><td colspan="4">Total</td><td class="num">118</td></tr>
              </tbody>
            </table>
          </div>
          <h4>4. Returns Outwards (Purchases Returns) Day Book</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Date</th><th>Supplier</th><th class="num">List Price ($)</th><th class="num">Trade Discount</th><th class="num">Net ($)</th></tr></thead>
              <tbody>
                <tr><td>Jan 12</td><td>S Letts (from Jan 3)</td><td class="num">56</td><td class="num">10% ($5.60)</td><td class="num">50.40</td></tr>
                <tr><td>Jan 24</td><td>P Boyle</td><td class="num">17</td><td class="num">—</td><td class="num">17.00</td></tr>
                <tr class="total-row"><td colspan="4">Total</td><td class="num">67.40</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Q2 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (2) – 20x8 May (Sales &amp; Returns Inwards Day Books)</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <div class="grid-2">
            <div class="table-wrap">
              <table>
                <thead><tr><th>Sales Day Book</th><th class="num">$</th></tr></thead>
                <tbody>
                  <tr><td>May 1 T Thompson</td><td class="num">56</td></tr>
                  <tr><td>May 1 L Rodrigue</td><td class="num">148</td></tr>
                  <tr><td>May 1 K Barton</td><td class="num">145</td></tr>
                  <tr><td>May 10 K Kelly</td><td class="num">89</td></tr>
                  <tr><td>May 10 N Mendes</td><td class="num">78</td></tr>
                  <tr><td>May 10 N Lee</td><td class="num">257</td></tr>
                  <tr class="total-row"><td>Total</td><td class="num">773</td></tr>
                </tbody>
              </table>
            </div>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Returns Inwards Day Book</th><th class="num">$</th></tr></thead>
                <tbody>
                  <tr><td>May 31 T Thompson</td><td class="num">5</td></tr>
                  <tr><td>May 31 K Barton</td><td class="num">11</td></tr>
                  <tr><td>May 31 K Kelly</td><td class="num">14</td></tr>
                  <tr class="total-row"><td>Total</td><td class="num">30</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>

      <!-- Q3 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (3) – 20x9 July (Sales &amp; Returns Inwards Day Books)</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <div class="grid-2">
            <div class="table-wrap">
              <table>
                <thead><tr><th>Sales Day Book</th><th class="num">$</th></tr></thead>
                <tbody>
                  <tr><td>July 10 E Ringby</td><td class="num">510</td></tr>
                  <tr><td>July 10 E Phillips</td><td class="num">246</td></tr>
                  <tr><td>July 10 F Thompson</td><td class="num">356</td></tr>
                  <tr><td>July 24 A Green</td><td class="num">307</td></tr>
                  <tr><td>July 24 H George</td><td class="num">250</td></tr>
                  <tr><td>July 24 J Ferguson</td><td class="num">185</td></tr>
                  <tr class="total-row"><td>Total</td><td class="num">1,854</td></tr>
                </tbody>
              </table>
            </div>
            <div class="table-wrap">
              <table>
                <thead><tr><th>Returns Inwards Day Book</th><th class="num">$</th></tr></thead>
                <tbody>
                  <tr><td>July 31 E Phillips</td><td class="num">18</td></tr>
                  <tr><td>July 31 F Thompson</td><td class="num">22</td></tr>
                  <tr class="total-row"><td>Total</td><td class="num">40</td></tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 6: 15 SHORT QUESTIONS -->
    <section id="quiz" class="card">
      <h2>Short Questions &amp; Answers (လေ့ကျင့်ရန် မေးခွန်းတို ၁၅ ခု)</h2>
      <div id="quiz-container"></div>
    </section>

    <footer>
      ACCA Foundation (Level 2) – Chapter 1: Basic Bookkeeping Procedure • Self-Study Guide
    </footer>
  </div>`;

    // 4. Interactive Logic
    function toggleAccordion(header) {
      header.nextElementSibling.classList.toggle("show");
    }

    const questions = [
      { en: "1. What is the main objective of a business?", my: "လုပ်ငန်းတစ်ခု၏ အဓိက ရည်ရွယ်ချက်က ဘာလဲ?", ansEn: "To make a profit for its owner (Profit = Income − Expenses).", ansMy: "ပိုင်ရှင်အတွက် အမြတ် (Profit) ရရှိစေရန် ဖြစ်သည်။" },
      { en: "2. What is the difference between Bookkeeping and Accounting?", my: "Bookkeeping နှင့် Accounting ဘာကွာသနည်း?", ansEn: "Bookkeeping records daily transactions; Accounting uses those records to prepare financial statements.", ansMy: "Bookkeeping သည် နေ့စဉ်အရောင်းအဝယ်များကို မှတ်တမ်းတင်ခြင်းဖြစ်ပြီး၊ Accounting သည် ဘဏ္ဍာရေးရှင်းတမ်းများ ပြုစုတင်ပြခြင်း ဖြစ်သည်။" },
      { en: "3. What are 'Drawings'?", my: "Drawings ဆိုတာ ဘာလဲ?", ansEn: "Assets (cash or goods) withdrawn by the owner from the business for personal use.", ansMy: "ပိုင်ရှင်က ကိုယ်ပိုင်သုံးရန် လုပ်ငန်းမှ ထုတ်သုံးသော ငွေ သို့မဟုတ် ကုန်ပစ္စည်း ဖြစ်သည်။" },
      { en: "4. Name the 4 main user groups of financial information listed in the chapter.", my: "ဘဏ္ဍာရေးရှင်းတမ်း အသုံးပြုသူ (၄) ဦးကို ပြောပါ။", ansEn: "Tax authorities, future investors, bank managers, and suppliers.", ansMy: "အခွန်အာဏာပိုင်များ၊ အနာဂတ်ရင်းနှီးမြှုပ်နှံသူများ၊ ဘဏ်မန်နေဂျာများနှင့် ပစ္စည်းသွင်းသူများ ဖြစ်သည်။" },
      { en: "5. What is a Quotation?", my: "Quotation ဆိုတာ ဘာလဲ?", ansEn: "A document sent by the seller giving details of prices for items.", ansMy: "ရောင်းသူမှ ဈေးနှုန်းအသေးစိတ် ဖော်ပြပေးပို့သော စာရွက် ဖြစ်သည်။" },
      { en: "6. What is the difference between a Delivery Note and a Goods Received Note (GRN)?", my: "Delivery Note နှင့် GRN ဘာကွာသနည်း?", ansEn: "Delivery note accompanies delivered goods (signed by buyer); GRN is the buyer's internal check document.", ansMy: "Delivery note သည် ပစ္စည်းနှင့်အတူပါလာသော စာရွက်ဖြစ်ပြီး၊ GRN သည် ဝယ်သူဘက်မှ အတွင်းပိုင်းစစ်ဆေးသည့် စာရွက်ဖြစ်သည်။" },
      { en: "7. Who issues a Credit Note and why?", my: "Credit Note ကို မည်သူက ဘာကြောင့် ထုတ်ပေးသနည်း?", ansEn: "The supplier (seller), to reduce the value of a previously issued invoice due to returned/faulty goods.", ansMy: "ပစ္စည်းပျက်စီး/ပြန်အပ်သည့်အခါ မူလ Invoice တန်ဖိုးကို လျှော့ချပေးရန် ရောင်းသူ (Supplier) က ထုတ်ပေးသည်။" },
      { en: "8. Who issues a Debit Note?", my: "Debit Note ကို မည်သူက ထုတ်ပေးသနည်း?", ansEn: "The customer (buyer), to request a credit note from the supplier.", ansMy: "Credit Note ထုတ်ပေးရန် ဝယ်သူ (Customer) က တောင်းဆိုသည့် စာရွက် ဖြစ်သည်။" },
      { en: "9. What is a Statement of Account?", my: "Statement of Account ဆိုတာ ဘာလဲ?", ansEn: "A monthly summary sent by a supplier showing all transactions and the balance owed.", ansMy: "တစ်လအတွင်း အရောင်းအဝယ်အားလုံးနှင့် လကုန်ပေးရန်ကျန်ငွေကို ဖော်ပြပြီး Supplier က Customer ထံ ပို့သောစာရွက် ဖြစ်သည်။" },
      { en: "10. What is Remittance Advice?", my: "Remittance Advice ဆိုတာ ဘာလဲ?", ansEn: "A document sent by a customer to a supplier showing that payment has been made.", ansMy: "ငွေပေးချေပြီးကြောင်း ပြသရန် Customer က Supplier ထံ ပို့သောစာရွက် ဖြစ်သည်။" },
      { en: "11. Which day book records credit sales?", my: "အကြွေးအရောင်း (Credit sales) ကို မည်သည့် Day Book တွင် မှတ်တမ်းတင်သနည်း?", ansEn: "Sales Day Book.", ansMy: "Sales Day Book တွင် မှတ်တမ်းတင်သည်။" },
      { en: "12. Which day book records credit purchases?", my: "အကြွေးအဝယ် (Credit purchases) ကို မည်သည့် Day Book တွင် မှတ်တမ်းတင်သနည်း?", ansEn: "Purchases Day Book.", ansMy: "Purchases Day Book တွင် မှတ်တမ်းတင်သည်။" },
      { en: "13. Which day book records goods returned by customers?", my: "ဖောက်သည်မှ ပြန်အပ်သော ပစ္စည်းများကို မည်သည့် Day Book တွင် ရေးသနည်း?", ansEn: "Returns Inwards (Sales Returns) Day Book.", ansMy: "Returns Inwards (Sales Returns) Day Book တွင် ရေးသည်။" },
      { en: "14. How is a trade discount treated when recording in Day Books?", my: "Day Book ထဲသို့ သွင်းရာတွင် Trade Discount ကို မည်သို့ လုပ်ဆောင်ရသနည်း?", ansEn: "Deduct it directly from the list price first; record only the net amount.", ansMy: "List price မှ တိုက်ရိုက်နုတ်ပြီး Net amount ကိုသာ ထည့်သွင်းရသည်။" },
      { en: "15. Goods with list price $60 (bought with 10% trade discount) are returned. What amount goes into Returns Inwards Day Book?", my: "10% Trade discount ဖြင့် ဝယ်ခဲ့သော $60 တန်ပစ္စည်း ပြန်အပ်လျှင် Returns Inwards Day Book တွင် မည်မျှရေးသနည်း?", ansEn: "$54 ($60 − $6 trade discount).", ansMy: "မူလ % အတိုင်း နုတ်ပြီး $54 ($60 − $6) ရေးရသည်။" }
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
    document.addEventListener('DOMContentLoaded', initAccaChapter1);
  } else {
    initAccaChapter1();
  }
})();
