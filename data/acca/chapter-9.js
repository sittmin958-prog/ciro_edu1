/**
 * ACCA Level 2 – Chapter 9: Control Accounts (မြန်မာဘာသာ အသေးစိတ်)
 * Converted from gemini-code-1797843075092.html to a standalone .js file.
 *
 * Usage in any HTML page:
 *   <script src="acca_level_2_chapter_9_control_accounts.js"></script>
 */
(function () {
  function initAccaControlAccounts() {
    // 1. Set Document Title
    document.title = 'ACCA Level 2 – Chapter 9: Control Accounts (မြန်မာဘာသာ အသေးစိတ်)';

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

    .container { max-width: 1040px; margin: 0 auto; }

    header {
      background: linear-gradient(135deg, #eef5f0 0%, #f3eff8 100%);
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

    .bilingual-box {
      background: var(--bg-soft-green);
      border-left: 4px solid var(--accent-green);
      border-radius: 8px;
      padding: 12px 16px;
      margin: 10px 0;
    }

    .en-text { font-weight: 600; color: #243b2e; margin-bottom: 4px; }
    .my-text { color: #374151; }

    .explain-box {
      background: var(--bg-soft-peach);
      border-left: 4px solid var(--accent-peach);
      border-radius: 8px;
      padding: 12px 16px;
      margin: 10px 0;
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

    th.dr-cr {
      text-align: center;
      background: #e8f1eb;
      color: var(--accent-green);
      font-weight: 700;
    }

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

    footer { text-align: center; color: var(--text-muted); font-size: 0.9rem; padding: 20px 0 10px; }`;
    document.head.appendChild(styleEl);

    // 3. Inject HTML Content
    document.body.innerHTML = `<div class="container">
    <header>
      <h1>ACCA Level 2 – Chapter 9: Control Accounts</h1>
      <p>ထိန်းချုပ်စာရင်းများ – ဘာသာပြန်၊ RLCA/PLCA T-Account ပုံစံနှင့် Question 1–7 အဖြေအပြည့်အစုံ</p>
      <nav class="toc">
        <a href="#intro">1. Control Account ဆိုတာဘာလဲ?</a>
        <a href="#t-accounts">2. RLCA &amp; PLCA ဖွဲ့စည်းပုံ</a>
        <a href="#examples">3. မေးခွန်းများ (Q1–Q7)</a>
        <a href="#quiz">4. Short Questions (15 ခု)</a>
      </nav>
    </header>

    <!-- SECTION 1: INTRO -->
    <section id="intro" class="card">
      <h2>1. Control Account ဆိုတာ ဘာလဲ? ဘာကြောင့် ထားရှိရသလဲ?</h2>
      <div class="bilingual-box">
        <div class="my-text"><strong>ဘာသာပြန်:</strong> Control Account ဆိုသည်မှာ လူတစ်ဦးချင်းစီ၏ စာရင်းများ (Personal accounts) အားလုံး၏ စုစုပေါင်းတန်ဖိုးကို အကျဉ်းချုပ် ဖော်ပြထားသော General Ledger ထဲရှိ အဓိကစာရင်းဖြစ်သည်။</div>
      </div>

      <div class="explain-box">
        <strong>ထားရှိရသည့် အကြောင်းရင်း (၄) ချက်:</strong>
        <ol style="margin-left: 20px; margin-top: 6px;">
          <li><strong>Check accuracy:</strong> Personal accounts (ဖောက်သည်/Supplier တစ်ဦးချင်းစီ၏ စာရင်း) များတွင် စာရင်းသွင်းထားမှု မှန်ကန်ခြင်း ရှိ/မရှိ စစ်ဆေးရန်။</li>
          <li><strong>Assist in the location of errors:</strong> စာရင်းအမှားများ ဖြစ်ပေါ်ပါက မည်သည့်နေရာတွင် မှားနေကြောင်း အလွယ်တကူ ရှာဖွေနိုင်ရန်။</li>
          <li><strong>Internal check:</strong> စာရင်းကိုင်တာဝန်များကို ခွဲဝေလုပ်ဆောင်သည့်နေရာတွင် အချင်းချင်း အပြန်အလှန် စစ်ဆေးနိုင်ရန် (Fraud ကာကွယ်ရန်)။</li>
          <li><strong>Quick balance extraction:</strong> Trial Balance သို့မဟုတ် SOFP ပြုစုရာတွင် စုစုပေါင်းလက်ကျန်ကို လျင်မြန်စွာ ထုတ်ယူနိုင်ရန်။</li>
        </ol>
      </div>
    </section>

    <!-- SECTION 2: T-ACCOUNTS -->
    <section id="t-accounts" class="card">
      <h2>2. Control Account (၂) မျိုး၏ T-Account ဖွဲ့စည်းပုံ</h2>

      <h3>(က) Receivables Ledger Control Account (RLCA - ရရန်ရှိငွေ ထိန်းချုပ်စာရင်း)</h3>
      <p class="my-text">သဘောတရား: <strong>Asset</strong> ဖြစ်သောကြောင့် Debit ဘက်က တိုးပြီး Credit ဘက်က လျော့ပါသည်။</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th colspan="2" class="dr-cr">Dr ($) (ရရန်ရှိငွေ တိုးစေသော အရာများ)</th><th colspan="2" class="dr-cr">Cr ($) (ရရန်ရှိငွေ လျော့စေသော အရာများ)</th></tr></thead>
          <tbody>
            <tr><td>Balance b/d (နှစ်ဦး/လဦး ရရန်ရှိငွေ)</td><td class="num">X</td><td>Sales returns (Returns inwards)</td><td class="num">X</td></tr>
            <tr><td>Credit sales (Sales day book)</td><td class="num">X</td><td>Bank / Cash received from customers</td><td class="num">X</td></tr>
            <tr><td>Dishonoured cheque (ချက်လက်မှတ် ပျက်ခြင်း)</td><td class="num">X</td><td>Discount allowed (ပေးလိုက်သော လျှော့ဈေး)</td><td class="num">X</td></tr>
            <tr><td></td><td></td><td>Irrecoverable debts (ကြွေးဆုံး)</td><td class="num">X</td></tr>
            <tr><td></td><td></td><td>Contra (အပြန်အလှန် ချေဖျက်ငွေ)</td><td class="num">X</td></tr>
            <tr><td></td><td></td><td>Balance c/d (လကုန် ရရန်ရှိငွေ)</td><td class="num">X</td></tr>
            <tr class="total-row"><td>Total</td><td class="num">XX</td><td>Total</td><td class="num">XX</td></tr>
          </tbody>
        </table>
      </div>

      <h3>(ခ) Payables Ledger Control Account (PLCA - ပေးရန်ရှိငွေ ထိန်းချုပ်စာရင်း)</h3>
      <p class="my-text">သဘောတရား: <strong>Liability</strong> ဖြစ်သောကြောင့် Credit ဘက်က တိုးပြီး Debit ဘက်က လျော့ပါသည်။</p>
      <div class="table-wrap">
        <table>
          <thead><tr><th colspan="2" class="dr-cr">Dr ($) (ပေးရန်ရှိငွေ လျော့စေသော အရာများ)</th><th colspan="2" class="dr-cr">Cr ($) (ပေးရန်ရှိငွေ တိုးစေသော အရာများ)</th></tr></thead>
          <tbody>
            <tr><td>Purchase returns (Returns outwards)</td><td class="num">X</td><td>Balance b/d (နှစ်ဦး/လဦး ပေးရန်ရှိငွေ)</td><td class="num">X</td></tr>
            <tr><td>Bank / Cash paid to suppliers</td><td class="num">X</td><td>Credit purchases (Purchases day book)</td><td class="num">X</td></tr>
            <tr><td>Discount received (ရလိုက်သော လျှော့ဈေး)</td><td class="num">X</td><td></td><td></td></tr>
            <tr><td>Contra (အပြန်အလှန် ချေဖျက်ငွေ)</td><td class="num">X</td><td></td><td></td></tr>
            <tr><td>Balance c/d (လကုန် ပေးရန်ရှိငွေ)</td><td class="num">X</td><td></td><td></td></tr>
            <tr class="total-row"><td>Total</td><td class="num">XX</td><td>Total</td><td class="num">XX</td></tr>
          </tbody>
        </table>
      </div>

      <div class="tip-box">
        <strong>Contra (Set-off) ဆိုတာ ဘာလဲ?</strong>
        ဖောက်သည်တစ်ယောက်တည်းက ကိုယ့်ဆီက ပစ္စည်းလည်းဝယ် (Receivable)၊ ကိုယ့်ဆီကို ပစ္စည်းလည်း ပြန်သွင်း (Payable) နေတဲ့အခါ ငွေအဝင်အထွက် မလုပ်တော့ဘဲ နှစ်ဖက်စာရင်း အချင်းချင်း ပြန်ချေဖျက်လိုက်တာပါ။<br/>
        • <strong>RLCA မှာ → Credit</strong> (ရစရာ လျော့သွား) &nbsp;|&nbsp; • <strong>PLCA မှာ → Debit</strong> (ပေးစရာ လျော့သွား)
      </div>
    </section>

    <!-- SECTION 3: QUESTIONS 1-7 -->
    <section id="examples" class="card">
      <h2>အပိုင်း (၂) – ပါပြီးသား မေးခွန်းနှင့် အဖြေအပြည့်အစုံ (Questions 1–7)</h2>

      <!-- Q1 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (1) – Trade Receivables Ledger Control Account (Nov 2010)</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <div class="table-wrap">
            <table>
              <thead><tr><th colspan="2" class="dr-cr">Dr ($)</th><th colspan="2" class="dr-cr">Cr ($)</th></tr></thead>
              <tbody>
                <tr><td>Nov 1 Balance b/d</td><td class="num">24,000</td><td>Returns inwards day book</td><td class="num">1,000</td></tr>
                <tr><td>Sales day book</td><td class="num">14,000</td><td>Discount allowed</td><td class="num">500</td></tr>
                <tr><td></td><td></td><td>Irrecoverable debts</td><td class="num">300</td></tr>
                <tr><td></td><td></td><td>Received from receivables</td><td class="num">18,000</td></tr>
                <tr><td></td><td></td><td><strong>Nov 30 Balance c/d</strong></td><td class="num"><strong>18,200</strong></td></tr>
                <tr class="total-row"><td>Total</td><td class="num">38,000</td><td>Total</td><td class="num">38,000</td></tr>
                <tr><td>Dec 1 Balance b/d</td><td class="num">18,200</td><td></td><td></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Q2 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (2) – Trade Payables Ledger Control Account (April 2011)</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <div class="table-wrap">
            <table>
              <thead><tr><th colspan="2" class="dr-cr">Dr ($)</th><th colspan="2" class="dr-cr">Cr ($)</th></tr></thead>
              <tbody>
                <tr><td>Returns outwards day book</td><td class="num">246</td><td>Apr 1 Balance b/d</td><td class="num">11,241</td></tr>
                <tr><td>Payments to payables</td><td class="num">8,300</td><td>Purchases day book</td><td class="num">6,100</td></tr>
                <tr><td>Discounts received</td><td class="num">749</td><td></td><td></td></tr>
                <tr><td><strong>Apr 30 Balance c/d</strong></td><td class="num"><strong>8,046</strong></td><td></td><td></td></tr>
                <tr class="total-row"><td>Total</td><td class="num">17,341</td><td>Total</td><td class="num">17,341</td></tr>
                <tr><td></td><td></td><td>May 1 Balance b/d</td><td class="num">8,046</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Q3 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (3) – Lewis: Control Accounts (March 2015)</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <h4>1. Receivables Ledger Control Account</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th colspan="2" class="dr-cr">Dr ($)</th><th colspan="2" class="dr-cr">Cr ($)</th></tr></thead>
              <tbody>
                <tr><td>Mar 1 Balance b/d</td><td class="num">10,280</td><td>Sales returns</td><td class="num">281</td></tr>
                <tr><td>Sales on credit</td><td class="num">23,160</td><td>Cash received from receivables</td><td class="num">21,756</td></tr>
                <tr><td></td><td></td><td>Discount allowed</td><td class="num">530</td></tr>
                <tr><td></td><td></td><td>Irrecoverable debts written off</td><td class="num">280</td></tr>
                <tr><td></td><td></td><td>Contra</td><td class="num">460</td></tr>
                <tr><td></td><td></td><td><strong>Mar 31 Balance c/d</strong></td><td class="num"><strong>10,133</strong></td></tr>
                <tr class="total-row"><td>Total</td><td class="num">33,440</td><td>Total</td><td class="num">33,440</td></tr>
                <tr><td>Apr 1 Balance b/d</td><td class="num">10,133</td><td></td><td></td></tr>
              </tbody>
            </table>
          </div>
          <h4>2. Payables Ledger Control Account</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th colspan="2" class="dr-cr">Dr ($)</th><th colspan="2" class="dr-cr">Cr ($)</th></tr></thead>
              <tbody>
                <tr><td>Purchases returns</td><td class="num">412</td><td>Mar 1 Balance b/d</td><td class="num">6,120</td></tr>
                <tr><td>Cash paid to payables</td><td class="num">10,370</td><td>Purchases on credit</td><td class="num">11,650</td></tr>
                <tr><td>Discount received</td><td class="num">315</td><td></td><td></td></tr>
                <tr><td>Contra</td><td class="num">460</td><td></td><td></td></tr>
                <tr><td><strong>Mar 31 Balance c/d</strong></td><td class="num"><strong>6,213</strong></td><td></td><td></td></tr>
                <tr class="total-row"><td>Total</td><td class="num">17,770</td><td>Total</td><td class="num">17,770</td></tr>
                <tr><td></td><td></td><td>Apr 1 Balance b/d</td><td class="num">6,213</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Q4 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (4) – Jackson: Control Accounts (Year ended 31 Dec 20x1)</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <h4>1. Receivables Ledger Control Account</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th colspan="2" class="dr-cr">Dr ($)</th><th colspan="2" class="dr-cr">Cr ($)</th></tr></thead>
              <tbody>
                <tr><td>Jan 1 Balance b/d</td><td class="num">28,227</td><td>Returns inwards day book</td><td class="num">3,618</td></tr>
                <tr><td>Sales day book</td><td class="num">305,824</td><td>Cash received from customers</td><td class="num">287,317</td></tr>
                <tr><td></td><td></td><td>Discount allowed</td><td class="num">4,102</td></tr>
                <tr><td></td><td></td><td>Contra</td><td class="num">640</td></tr>
                <tr><td></td><td></td><td><strong>Dec 31 Balance c/d</strong></td><td class="num"><strong>38,374</strong></td></tr>
                <tr class="total-row"><td>Total</td><td class="num">334,051</td><td>Total</td><td class="num">334,051</td></tr>
              </tbody>
            </table>
          </div>
          <h4>2. Payables Ledger Control Account</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th colspan="2" class="dr-cr">Dr ($)</th><th colspan="2" class="dr-cr">Cr ($)</th></tr></thead>
              <tbody>
                <tr><td>Returns outwards day book</td><td class="num">1,425</td><td>Jan 1 Balance b/d</td><td class="num">19,420</td></tr>
                <tr><td>Paid to trade payables</td><td class="num">205,419</td><td>Purchases day book</td><td class="num">210,416</td></tr>
                <tr><td>Discount received</td><td class="num">1,721</td><td></td><td></td></tr>
                <tr><td>Contra</td><td class="num">640</td><td></td><td></td></tr>
                <tr><td><strong>Dec 31 Balance c/d</strong></td><td class="num"><strong>20,631</strong></td><td></td><td></td></tr>
                <tr class="total-row"><td>Total</td><td class="num">229,836</td><td>Total</td><td class="num">229,836</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Q5 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (5) – Smiles: Control Accounts (Year ended 31 Dec 20x2)</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <h4>1. Receivables Ledger Control Account</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th colspan="2" class="dr-cr">Dr ($)</th><th colspan="2" class="dr-cr">Cr ($)</th></tr></thead>
              <tbody>
                <tr><td>Jan 1 Balance b/d</td><td class="num">26,555</td><td>Sales returns</td><td class="num">4,140</td></tr>
                <tr><td>Credit sales</td><td class="num">268,187</td><td>Receipts from customers</td><td class="num">255,680</td></tr>
                <tr><td></td><td></td><td>Discount allowed</td><td class="num">5,520</td></tr>
                <tr><td></td><td></td><td>Irrecoverable debts</td><td class="num">780</td></tr>
                <tr><td></td><td></td><td>Contra</td><td class="num">70</td></tr>
                <tr><td></td><td></td><td><strong>Dec 31 Balance c/d</strong></td><td class="num"><strong>28,552</strong></td></tr>
                <tr class="total-row"><td>Total</td><td class="num">294,742</td><td>Total</td><td class="num">294,742</td></tr>
              </tbody>
            </table>
          </div>
          <h4>2. Payables Ledger Control Account</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th colspan="2" class="dr-cr">Dr ($)</th><th colspan="2" class="dr-cr">Cr ($)</th></tr></thead>
              <tbody>
                <tr><td>Purchases returns</td><td class="num">1,480</td><td>Jan 1 Balance b/d</td><td class="num">43,450</td></tr>
                <tr><td>Payment to trade payables</td><td class="num">489,530</td><td>Credit purchases</td><td class="num">496,600</td></tr>
                <tr><td>Discount received</td><td class="num">3,510</td><td></td><td></td></tr>
                <tr><td>Contra</td><td class="num">70</td><td></td><td></td></tr>
                <tr><td><strong>Dec 31 Balance c/d</strong></td><td class="num"><strong>45,460</strong></td><td></td><td></td></tr>
                <tr class="total-row"><td>Total</td><td class="num">540,050</td><td>Total</td><td class="num">540,050</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Q6 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (6) – Receivables Ledger Control Account Reconciliation</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <p class="my-text"><em>(မှတ်ချက် - မူရင်းစာအုပ်တွင် $3,785.20 ဟု ရေးထားသော်လည်း အမှန်မှာ Chapter 8 Q5 နှင့် တစ်ပုံစံတည်းဖြစ်ပြီး $3,765.20 ဖြစ်ပါသည်။)</em></p>
          <p class="my-text" style="margin-top: 8px;"><strong>1. Adjusted RLCA:</strong> $3,765.20 + $300.00 (SDB undercast) − $18.00 (SRDB undercast) = <strong>$4,047.20</strong><br/>
          <strong>2. Reconciliation of List:</strong> $4,137.20 − $90.00 (Transposition error) = <strong>$4,047.20</strong></p>
        </div>
      </div>

      <!-- Q7 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (7) – Colin Robbins: Payables Control Account Reconciliation</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <p class="my-text"><strong>1. Adjusted PLCA:</strong> $1,885 − $80 (PDB overcast) = <strong>$1,805</strong><br/>
          <strong>2. Reconciliation of List:</strong> $1,535 − $90 (Ball Ltd) + $312 (TE Ltd $156×2) + $48 (G Radcliffe) = <strong>$1,805</strong></p>
        </div>
      </div>
    </section>

    <!-- SECTION 4: 15 SHORT QUESTIONS -->
    <section id="quiz" class="card">
      <h2>Short Questions &amp; Answers (လေ့ကျင့်ရန် မေးခွန်းတို ၁၅ ခု)</h2>
      <div id="quiz-container"></div>
    </section>

    <footer>
      ACCA Foundation (Level 2) – Chapter 9: Control Accounts • Self-Study Guide
    </footer>
  </div>`;

    // 4. Interactive Logic
    function toggleAccordion(header) {
      header.nextElementSibling.classList.toggle("show");
    }

    const questions = [
      { en: "1. What is a Control Account?", my: "Control Account ဆိုတာ ဘာလဲ?", ansEn: "A summary account in the General Ledger showing the total of all individual personal accounts.", ansMy: "လူတစ်ဦးချင်းစီ၏ Personal accounts အားလုံး၏ စုစုပေါင်းတန်ဖိုးကို အကျဉ်းချုပ် ဖော်ပြထားသော General Ledger ထဲရှိ အဓိကစာရင်း ဖြစ်သည်။" },
      { en: "2. State four reasons for keeping control accounts.", my: "Control Account ထားရှိရသည့် အကြောင်းရင်း (၄) ချက်ကို ပြောပါ။", ansEn: "Check accuracy, assist in locating errors, internal check (fraud prevention), and quick balance extraction.", ansMy: "မှန်ကန်မှုစစ်ဆေးရန်၊ အမှားရှာရန်၊ Internal check (အချင်းချင်းစစ်ဆေးရန်) နှင့် လက်ကျန်မြန်မြန်ထုတ်ယူရန် တို့ ဖြစ်သည်။" },
      { en: "3. Which side increases the Receivables Ledger Control Account (RLCA)?", my: "RLCA ကို မည်သည့်ဘက်က တိုးစေသနည်း?", ansEn: "Debit (Dr) side, because receivables are an asset.", ansMy: "Asset ဖြစ်သောကြောင့် Debit (Dr) ဘက်က တိုးစေသည်။" },
      { en: "4. Which side increases the Payables Ledger Control Account (PLCA)?", my: "PLCA ကို မည်သည့်ဘက်က တိုးစေသနည်း?", ansEn: "Credit (Cr) side, because payables are a liability.", ansMy: "Liability ဖြစ်သောကြောင့် Credit (Cr) ဘက်က တိုးစေသည်။" },
      { en: "5. Where is a 'Dishonoured Cheque' recorded in the RLCA?", my: "Dishonoured cheque (ချက်လက်မှတ်ပျက်) ကို RLCA ၏ မည်သည့်ဘက်တွင် ရေးသနည်း?", ansEn: "Debit (Dr) side (it increases the amount owed by the customer again).", ansMy: "ဖောက်သည်ဆီက ရရန်ရှိငွေ ပြန်တိုးလာသဖြင့် Debit (Dr) ဘက်တွင် ရေးသည်။" },
      { en: "6. Where are 'Irrecoverable Debts' recorded in the RLCA?", my: "Irrecoverable debts (ကြွေးဆုံး) ကို RLCA ၏ မည်သည့်ဘက်တွင် ရေးသနည်း?", ansEn: "Credit (Cr) side (reduces receivables).", ansMy: "ရရန်ရှိငွေ လျော့သွားသဖြင့် Credit (Cr) ဘက်တွင် ရေးသည်။" },
      { en: "7. Where is 'Discount Allowed' recorded in the RLCA?", my: "Discount allowed ကို RLCA ၏ မည်သည့်ဘက်တွင် ရေးသနည်း?", ansEn: "Credit (Cr) side.", ansMy: "Credit (Cr) ဘက်တွင် ရေးသည်။" },
      { en: "8. Where is 'Discount Received' recorded in the PLCA?", my: "Discount received ကို PLCA ၏ မည်သည့်ဘက်တွင် ရေးသနည်း?", ansEn: "Debit (Dr) side.", ansMy: "Debit (Dr) ဘက်တွင် ရေးသည်။" },
      { en: "9. What is a Contra (Set-off) entry?", my: "Contra (Set-off) ဆိုတာ ဘာလဲ?", ansEn: "Offsetting balances when a customer is also a supplier to the business.", ansMy: "ဖောက်သည်တစ်ယောက်တည်းက ပစ္စည်းလည်းဝယ်၊ ပစ္စည်းလည်းပြန်သွင်းနေသည့်အခါ နှစ်ဖက်စာရင်း အချင်းချင်း ချေဖျက်လိုက်ခြင်း ဖြစ်သည်။" },
      { en: "10. Which side is a Contra recorded on in RLCA and PLCA?", my: "Contra ကို RLCA နှင့် PLCA တို့၏ မည်သည့်ဘက်တွင် ရေးသနည်း?", ansEn: "Credit (Cr) in RLCA, and Debit (Dr) in PLCA.", ansMy: "RLCA မှာ Credit၊ PLCA မှာ Debit ဖြစ်သည်။" },
      { en: "11. Where do Sales Returns (Returns Inwards) go in the RLCA?", my: "Sales returns ကို RLCA ၏ မည်သည့်ဘက်တွင် ရေးသနည်း?", ansEn: "Credit (Cr) side.", ansMy: "ရရန်ရှိငွေ လျော့စေသဖြင့် Credit (Cr) ဘက်တွင် ရေးသည်။" },
      { en: "12. Where do Purchase Returns (Returns Outwards) go in the PLCA?", my: "Purchase returns ကို PLCA ၏ မည်သည့်ဘက်တွင် ရေးသနည်း?", ansEn: "Debit (Dr) side.", ansMy: "ပေးရန်ရှိငွေ လျော့စေသဖြင့် Debit (Dr) ဘက်တွင် ရေးသည်။" },
      { en: "13. Where is 'Credit Sales' taken from when posting to RLCA?", my: "RLCA ထဲသို့ Credit Sales ကို မည်သည့်စာအုပ်မှ ယူရေးသနည်း?", ansEn: "Sales Day Book (total).", ansMy: "Sales Day Book စုစုပေါင်းမှ ယူရေးသည်။" },
      { en: "14. Where is 'Credit Purchases' taken from when posting to PLCA?", my: "PLCA ထဲသို့ Credit Purchases ကို မည်သည့်စာအုပ်မှ ယူရေးသနည်း?", ansEn: "Purchases Day Book (total).", ansMy: "Purchases Day Book စုစုပေါင်းမှ ယူရေးသည်။" },
      { en: "15. Opening RLCA = $24,000, Credit sales = $14,000, Returns = $1,000, Discounts = $500, Bad debts = $300, Cash received = $18,000. What is Closing RLCA?", my: "Question (1) အရ Closing RLCA လက်ကျန် မည်မျှနည်း?", ansEn: "$18,200 ($38,000 − $19,800).", ansMy: "$38,000 − $19,800 = $18,200 ဖြစ်သည်။" }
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
    document.addEventListener('DOMContentLoaded', initAccaControlAccounts);
  } else {
    initAccaControlAccounts();
  }
})();
