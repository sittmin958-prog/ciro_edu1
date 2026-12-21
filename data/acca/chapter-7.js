/**
 * ACCA Level 2 – Chapter 7: Sales Tax (မြန်မာဘာသာ အသေးစိတ်)
 * Converted from gemini-code-1797842375375.html to a standalone .js file.
 *
 * Usage in any HTML page:
 *   <script src="acca_level_2_chapter_7_sales_tax.js"></script>
 */
(function () {
  function initAccaSalesTax() {
    // 1. Set Document Title
    document.title = 'ACCA Level 2 – Chapter 7: Sales Tax (မြန်မာဘာသာ အသေးစိတ်)';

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
      background: linear-gradient(135deg, #edf3f9 0%, #f3eff8 100%);
      border: 1px solid var(--border-soft);
      border-radius: var(--radius);
      padding: 36px 28px;
      text-align: center;
      margin-bottom: 24px;
      box-shadow: var(--shadow);
    }

    header h1 {
      font-size: 1.95rem;
      color: var(--accent-blue);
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
      margin: 12px 0 6px;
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

    .formula-bar {
      background: var(--bg-soft-blue);
      border: 1px dashed var(--accent-blue);
      border-radius: 10px;
      padding: 14px 18px;
      text-align: center;
      font-weight: 700;
      color: var(--accent-blue);
      font-size: 1.02rem;
      margin: 14px 0;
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
      margin: 14px 0;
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

    th.dr-cr {
      text-align: center;
      background: #e8f1eb;
      color: var(--accent-green);
      font-weight: 700;
    }

    td.num {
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
      <h1>ACCA Level 2 – Chapter 7: Sales Tax</h1>
      <p>အရောင်းခွန် – ဘာသာပြန်၊ Output vs Input Sales Tax ရှင်းလင်းချက်နှင့် မေးခွန်းအဖြေအပြည့်အစုံ</p>
      <nav class="toc">
        <a href="#theory">1. Output vs Input Sales Tax</a>
        <a href="#t-account">2. Sales Tax Account</a>
        <a href="#formulas">3. Net vs Gross ဖော်မြူလာ</a>
        <a href="#examples">4. မေးခွန်းများ (Q1, Q2, Q3)</a>
        <a href="#quiz">5. Short Questions (15 ခု)</a>
      </nav>
    </header>

    <!-- SECTION 1: OUTPUT VS INPUT -->
    <section id="theory" class="card">
      <h2>1. Output Sales Tax vs Input Sales Tax</h2>
      <p class="my-text">အရောင်းခွန် (Sales Tax / VAT) ကို စာရင်းကိုင်တဲ့အခါ <strong>အရောင်း (Sales)</strong> နဲ့ <strong>အဝယ် (Purchases)</strong> ဆိုပြီး (၂) ပိုင်း ခွဲမှတ်ရပါမည်။</p>

      <div class="grid-2">
        <div class="mini-card">
          <h4>(က) Output Sales Tax (ရောင်းချမှုအပေါ် ကောက်ခံသော အခွန်)</h4>
          <p class="my-text">ဖောက်သည်ဆီ ပစ္စည်းရောင်းတဲ့အခါ Net price အပေါ်မှာ အခွန် (ဥပမာ 20%) ထပ်ပေါင်းပြီး Gross price နဲ့ ရောင်းပါတယ်။ ထိုအခွန်ငွေသည် လုပ်ငန်း၏ ဝင်ငွေမဟုတ်ဘဲ အစိုးရအခွန်ရုံးသို့ ပြန်ပေးရမည့် <strong>ပေးရန်တာဝန် (Liability)</strong> ဖြစ်လို့ <strong>Cr</strong> ဘက်တွင် သွင်းရပါသည်။</p>
          <div class="bilingual-box" style="margin-top: 10px;">
            <strong>ဥပမာ:</strong> Net $1,000 + Tax 20% ($200) = Gross $1,200<br/>
            Dr. Cash / Receivables <strong>$1,200</strong><br/>
            Cr. Sales <strong>$1,000</strong><br/>
            Cr. Sales Tax (Output) <strong>$200</strong>
          </div>
        </div>

        <div class="mini-card">
          <h4>(ခ) Input Sales Tax (ဝယ်ယူမှုအပေါ် ပေးဆောင်ရသော အခွန်)</h4>
          <p class="my-text">Supplier ဆီက ကုန်ပစ္စည်းဝယ်တဲ့အခါ Net price အပေါ်မှာ အခွန် (ဥပမာ 20%) ထပ်ပေါင်းပြီး Gross price နဲ့ ပေးချေရပါတယ်။ မှတ်ပုံတင်ထားသော လုပ်ငန်းဖြစ်ပါက ထိုအခွန်ကို အစိုးရထံမှ ပြန်နုတ်/ပြန်တောင်းခံခွင့် ရှိသည့် <strong>ပိုင်ဆိုင်မှု (Asset)</strong> ဖြစ်လို့ <strong>Dr</strong> ဘက်တွင် သွင်းရပါသည်။</p>
          <div class="bilingual-box" style="margin-top: 10px;">
            <strong>ဥပမာ:</strong> Net $1,500 + Tax 20% ($300) = Gross $1,800<br/>
            Dr. Purchases <strong>$1,500</strong><br/>
            Dr. Sales Tax (Input) <strong>$300</strong><br/>
            Cr. Cash / Payables <strong>$1,800</strong>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 2: T-ACCOUNT -->
    <section id="t-account" class="card">
      <h2>2. Sales Tax Account (T-Account ဖွဲ့စည်းပုံ)</h2>
      <p class="my-text">Sales Tax Control Account သည် ပုံမှန်အားဖြင့် Output Tax (ပေးရန်) က Input Tax (ပြန်ရရန်) ထက် များတတ်လို့ <strong>Liability (Cr Balance)</strong> အနေနဲ့ ရှိတတ်ပါသည်။</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th colspan="2" class="dr-cr">Dr ($)</th><th colspan="2" class="dr-cr">Cr ($)</th></tr></thead>
          <tbody>
            <tr><td>Sales tax on purchases (Input sales tax)</td><td class="num">XXX</td><td>Balance b/d (အစိုးရကို ပေးရန်ကျန်)</td><td class="num">XXX</td></tr>
            <tr><td>Tax paid to authority (အခွန်ဆောင်ငွေ)</td><td class="num">XXX</td><td>Sales tax on sales (Output sales tax)</td><td class="num">XXX</td></tr>
            <tr><td>Balance c/d (နှစ်ကုန် ပေးရန်ကျန်)</td><td class="num">XXX</td><td>Tax refund from authority (ပြန်အမ်းငွေ)</td><td class="num">XXX</td></tr>
            <tr class="total-row"><td>Total</td><td class="num">XXX</td><td>Total</td><td class="num">XXX</td></tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- SECTION 3: FORMULAS -->
    <section id="formulas" class="card">
      <h2>3. စာမေးပွဲအတွက် အလွယ်မှတ်နည်း ဖော်မြူလာ (Net vs Gross)</h2>
      <p class="my-text">အခွန်နှုန်းကို <strong>r%</strong> လို့ ထားရင် (ဥပမာ 20% ဆိုရင် 100% + 20% = 120%):</p>
      <div class="formula-bar">
        Exclusive of sales tax (Net 100%): &nbsp; Sales Tax = Net Amount × (r / 100)
      </div>
      <div class="formula-bar">
        Inclusive of sales tax (Gross 100 + r%): &nbsp; Sales Tax = Gross Amount × [r / (100 + r)]
      </div>
    </section>

    <!-- SECTION 4: WORKED QUESTIONS -->
    <section id="examples" class="card">
      <h2>အပိုင်း (၂) – ပါပြီးသား မေးခွန်းနှင့် အဖြေအပြည့်အစုံ (Q1, Q2, Q3)</h2>

      <!-- Q1 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (1) – Petra &amp; Shep (Trade Discount + Sales Tax)</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <p class="my-text">List price = $2,500 | Trade discount = 5% | Sales tax = 20%. Sales account ထဲတွင် မည်မျှ မှတ်တမ်းတင်ရမည်နည်း?</p>
          <ol style="margin-left: 20px; margin-top: 8px;">
            <li>Trade discount အရင်နုတ်ပါ: $2,500 × 5% = $125 → Net = $2,500 − $125 = <strong>$2,375</strong></li>
            <li>Sales account ထဲတွင် အခွန်မပါသော Net amount ကိုသာ ထည့်ရသဖြင့် Sales tax 20% ထပ်ပေါင်းစရာ မလိုပါ။</li>
          </ol>
          <div class="bilingual-box"><strong>အဖြေမှန်: C. $2,375</strong></div>
        </div>
      </div>

      <!-- Q2 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (2) – Janice (Gross Figures, 20% Sales Tax)</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <p class="my-text">Dress $130 + Shoes $70 + Jacket $190 (Gross figures, inclusive of 20% sales tax).</p>
          <ol style="margin-left: 20px; margin-top: 8px;">
            <li>စုစုပေါင်း Gross Amount (120%) = $130 + $70 + $190 = <strong>$390</strong></li>
            <li>Sales Tax (20%) = $390 × (20 / 120) = <strong>$65.00</strong></li>
          </ol>
          <div class="bilingual-box"><strong>အဖြေမှန်: A. $65.00</strong></div>
        </div>
      </div>

      <!-- Q3 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (3) – Ramsgate (17.5% Sales Tax Control Account)</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <p class="my-text">Outputs = $60,000 (exclusive) | Inputs = $40,286 (inclusive) | Opening owed = $3,400 | Paid = $2,600.</p>
          <ul style="margin-left: 20px; margin: 8px 0;">
            <li><strong>Output Tax:</strong> $60,000 × 17.5% = <strong>$10,500</strong></li>
            <li><strong>Input Tax:</strong> $40,286 × (17.5 / 117.5) = $6,000.04 ≈ <strong>$6,000</strong></li>
          </ul>
          <div class="table-wrap">
            <table>
              <thead><tr><th colspan="2" class="dr-cr">Dr ($)</th><th colspan="2" class="dr-cr">Cr ($)</th></tr></thead>
              <tbody>
                <tr><td>Input sales tax (Purchases)</td><td class="num">6,000</td><td>Balance b/d (နှစ်ဦး ပေးရန်ကျန်)</td><td class="num">3,400</td></tr>
                <tr><td>Tax paid to authority</td><td class="num">2,600</td><td>Output sales tax (Sales)</td><td class="num">10,500</td></tr>
                <tr><td><strong>Balance c/d (ကာလအဆုံး ပေးရန်ကျန်)</strong></td><td class="num"><strong>5,300</strong></td><td></td><td></td></tr>
                <tr class="total-row"><td>Total</td><td class="num">13,900</td><td>Total</td><td class="num">13,900</td></tr>
              </tbody>
            </table>
          </div>
          <div class="bilingual-box"><strong>အဖြေမှန်: D. $5,300</strong></div>
        </div>
      </div>
    </section>

    <!-- SECTION 5: 15 SHORT QUESTIONS -->
    <section id="quiz" class="card">
      <h2>Short Questions &amp; Answers (လေ့ကျင့်ရန် မေးခွန်းတို ၁၅ ခု)</h2>
      <div id="quiz-container"></div>
    </section>

    <footer>
      ACCA Foundation (Level 2) – Chapter 7: Sales Tax • Self-Study Guide
    </footer>
  </div>`;

    // 4. Interactive Logic
    function toggleAccordion(header) {
      header.nextElementSibling.classList.toggle("show");
    }

    const questions = [
      { en: "1. What is Output Sales Tax?", my: "Output Sales Tax ဆိုတာ ဘာလဲ?", ansEn: "Sales tax charged by a business on its sales to customers.", ansMy: "လုပ်ငန်းက ဖောက်သည်ထံ ပစ္စည်းရောင်းချရာတွင် ကောက်ခံသော အရောင်းခွန် ဖြစ်သည်။" },
      { en: "2. What is Input Sales Tax?", my: "Input Sales Tax ဆိုတာ ဘာလဲ?", ansEn: "Sales tax paid by a business on its purchases from suppliers.", ansMy: "လုပ်ငန်းက Supplier ထံမှ ကုန်ပစ္စည်းဝယ်ယူရာတွင် ပေးဆောင်ရသော အခွန် ဖြစ်သည်။" },
      { en: "3. Is Output Sales Tax an income or a liability for a registered business?", my: "Output Sales Tax သည် ဝင်ငွေလား၊ ပေးရန်တာဝန် (Liability) လား?", ansEn: "A Liability (owed to the tax authority).", ansMy: "အစိုးရအခွန်ရုံးသို့ ပြန်ပေးဆောင်ရမည်ဖြစ်သောကြောင့် Liability (Cr) ဖြစ်သည်။" },
      { en: "4. Is Input Sales Tax an expense or an asset for a registered business?", my: "Input Sales Tax သည် စရိတ်လား၊ ပိုင်ဆိုင်မှု (Asset) လား?", ansEn: "An Asset (reclaimable from the tax authority).", ansMy: "အစိုးရထံမှ ပြန်တောင်းခံ/ပြန်နုတ်ခွင့်ရှိသောကြောင့် Asset (Dr) ဖြစ်သည်။" },
      { en: "5. What is the journal entry for a credit sale of $1,000 net plus 20% sales tax?", my: "Net $1,000 ကို Sales tax 20% ဖြင့် အကြွေးရောင်းလျှင် Journal Entry က ဘာလဲ?", ansEn: "Dr Trade receivables $1,200 / Cr Sales $1,000 / Cr Sales tax $200.", ansMy: "Dr Trade receivables $1,200 / Cr Sales $1,000 / Cr Sales tax $200 ဖြစ်သည်။" },
      { en: "6. What is the journal entry for a credit purchase of $1,500 net plus 20% sales tax?", my: "Net $1,500 ကို Sales tax 20% ဖြင့် အကြွေးဝယ်လျှင် Journal Entry က ဘာလဲ?", ansEn: "Dr Purchases $1,500 / Dr Sales tax $300 / Cr Trade payables $1,800.", ansMy: "Dr Purchases $1,500 / Dr Sales tax $300 / Cr Trade payables $1,800 ဖြစ်သည်။" },
      { en: "7. Which amount is recorded in the Sales account: Net or Gross?", my: "Sales account ထဲတွင် Net amount ကို ထည့်သလား၊ Gross amount ကို ထည့်သလား?", ansEn: "The Net amount (excluding sales tax and after trade discount).", ansMy: "Sales tax မပါ၊ Trade discount နုတ်ပြီးသား Net amount ကိုသာ ထည့်ရသည်။" },
      { en: "8. Write the formula to find sales tax when given an exclusive (Net) amount and rate r%.", my: "Net amount ပေးထားလျှင် Sales tax ရှာသည့် ဖော်မြူလာကို ရေးပါ။", ansEn: "Net Amount × (r / 100).", ansMy: "Net Amount × (r / 100) ဖြစ်သည်။" },
      { en: "9. Write the formula to find sales tax when given an inclusive (Gross) amount and rate r%.", my: "Gross amount ပေးထားလျှင် Sales tax ရှာသည့် ဖော်မြူလာကို ရေးပါ။", ansEn: "Gross Amount × [r / (100 + r)].", ansMy: "Gross Amount × [r / (100 + r)] ဖြစ်သည်။" },
      { en: "10. On which side of the Sales Tax Control Account is Input Sales Tax recorded?", my: "Sales Tax Account ၏ မည်သည့်ဘက်တွင် Input Sales Tax ကို ရေးသနည်း?", ansEn: "The Debit (Dr) side.", ansMy: "Debit (ဘယ်ဘက်) တွင် ရေးသည်။" },
      { en: "11. On which side of the Sales Tax Control Account is Output Sales Tax recorded?", my: "Sales Tax Account ၏ မည်သည့်ဘက်တွင် Output Sales Tax ကို ရေးသနည်း?", ansEn: "The Credit (Cr) side.", ansMy: "Credit (ညာဘက်) တွင် ရေးသည်။" },
      { en: "12. On which side of the Sales Tax Account is tax paid to the authority recorded?", my: "အခွန်ရုံးသို့ အခွန်ဆောင်ငွေကို မည်သည့်ဘက်တွင် ရေးသနည်း?", ansEn: "The Debit (Dr) side (reduces the liability).", ansMy: "ပေးရန်တာဝန် လျော့သွားစေသောကြောင့် Debit (ဘယ်ဘက်) တွင် ရေးသည်။" },
      { en: "13. Gross purchases = $390 including 20% sales tax. How much is the sales tax?", my: "20% Sales tax ပါပြီးသား $390 တွင် Sales tax မည်မျှ ပါဝင်သနည်း?", ansEn: "$65.00 ($390 × 20/120).", ansMy: "$390 × 20/120 = $65.00 ဖြစ်သည်။" },
      { en: "14. List price = $2,500, trade discount = 5%, sales tax = 20%. How much goes into the Sales account?", my: "List price $2,500, Trade discount 5%, Sales tax 20% ဖြစ်လျှင် Sales account ထဲ မည်မျှထည့်သနည်း?", ansEn: "$2,375 ($2,500 − $125 trade discount).", ansMy: "$2,500 − $125 = $2,375 ဖြစ်သည်။" },
      { en: "15. Usually, does the Sales Tax Control Account have a Credit or Debit closing balance?", my: "Sales Tax Control Account သည် ပုံမှန်အားဖြင့် Credit လက်ကျန်လား၊ Debit လက်ကျန်လား?", ansEn: "Credit balance (a liability payable to the tax authority).", ansMy: "Output tax က Input tax ထက် များတတ်သောကြောင့် ပုံမှန်အားဖြင့် Credit balance (Liability) ဖြစ်သည်။" }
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
    document.addEventListener('DOMContentLoaded', initAccaSalesTax);
  } else {
    initAccaSalesTax();
  }
})();
