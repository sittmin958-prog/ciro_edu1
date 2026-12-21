/**
 * ACCA Level 2 – Chapter 13: Company Final Accounts (မြန်မာဘာသာ အသေးစိတ်)
 * Converted from gemini-code-1797844024719.html to a standalone .js file.
 *
 * Usage in any HTML page:
 *   <script src="acca_level_2_chapter_13_company_final_accounts.js"></script>
 */
(function () {
  function initAccaChapter13() {
    // 1. Set Document Title
    document.title = 'ACCA Level 2 – Chapter 13: Company Final Accounts (မြန်မာဘာသာ အသေးစိတ်)';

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
      background: linear-gradient(135deg, #f3eff8 0%, #eef5f0 100%);
      border: 1px solid var(--border-soft);
      border-radius: var(--radius);
      padding: 36px 28px;
      text-align: center;
      margin-bottom: 24px;
      box-shadow: var(--shadow);
    }

    header h1 { font-size: 1.95rem; color: var(--accent-lavender); margin-bottom: 8px; }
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

    .mini-card.green {
      background: var(--bg-soft-green);
      border-color: #d0e2d5;
    }

    .mini-card.peach {
      background: var(--bg-soft-peach);
      border-color: #eed4c4;
    }

    .bilingual-box {
      background: var(--bg-soft-green);
      border-left: 4px solid var(--accent-green);
      border-radius: 8px;
      padding: 12px 16px;
      margin: 12px 0;
    }

    .tip-box {
      background: var(--bg-soft-lavender);
      border-left: 4px solid var(--accent-lavender);
      border-radius: 8px;
      padding: 12px 16px;
      margin: 12px 0;
    }

    .tip-box strong { color: var(--accent-lavender); }

    .badge {
      display: inline-block;
      padding: 2px 10px;
      border-radius: 999px;
      font-size: 0.84rem;
      font-weight: 700;
    }

    .badge-debt { background: #fbeee6; color: var(--accent-peach); }
    .badge-equity { background: #e8f3eb; color: var(--accent-green); }

    .table-wrap { overflow-x: auto; margin: 14px 0; }

    table { width: 100%; border-collapse: collapse; font-size: 0.92rem; }

    th, td { border: 1px solid var(--border-soft); padding: 9px 12px; text-align: left; }

    th { background: var(--bg-soft-blue); color: var(--accent-blue); font-weight: 600; }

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
      <h1>ACCA Level 2 – Chapter 13: Company Final Accounts</h1>
      <p>ကုမ္ပဏီ ဘဏ္ဍာရေးရှင်းတမ်းများ – ရှယ်ယာအမျိုးအစား၊ Debt vs Equity နှင့် Redeemable/Irredeemable နှိုင်းယှဉ်ချက်</p>
      <nav class="toc">
        <a href="#companies">1. Companies &amp; Shares</a>
        <a href="#debt-equity">2. Debt vs Equity &amp; Loan Notes</a>
        <a href="#preference">3. Redeemable vs Irredeemable</a>
        <a href="#practice">4. Quick Practice (Q1–Q3)</a>
        <a href="#quiz">5. Short Questions (15 ခု)</a>
      </nav>
    </header>

    <!-- SECTION 1: COMPANIES & SHARES -->
    <section id="companies" class="card">
      <h2>1. Types of Company &amp; Shares (ကုမ္ပဏီနှင့် ရှယ်ယာအမျိုးအစားများ)</h2>

      <div class="grid-2">
        <div class="mini-card">
          <h3 style="margin-top:0;">Public Limited Company (Plc)</h3>
          <p class="my-text">အများနှင့်သက်ဆိုင်သော ကုမ္ပဏီ။ ရှယ်ယာများကို စတော့အိတ်ချိန်း (Stock exchange) တွင် အများပြည်သူထံ လွတ်လပ်စွာ ရောင်းချနိုင်သည်။</p>
        </div>
        <div class="mini-card peach">
          <h3 style="margin-top:0; color: var(--accent-peach);">Private Limited Company (Ltd)</h3>
          <p class="my-text">ပုဂ္ဂလိက ကုမ္ပဏီ။ ရှယ်ယာများကို အများပြည်သူထံ ရောင်းချခွင့် မရှိဘဲ ပုဂ္ဂလိကအချင်းချင်းသာ ပိုင်ဆိုင်သည်။</p>
        </div>
      </div>

      <h3>2. Number of Shares (ရှယ်ယာ အရေအတွက် ၂ မျိုး)</h3>
      <div class="bilingual-box">
        <ul style="margin-left: 20px;">
          <li><strong>Authorised shares (ခွင့်ပြုထားသော ရှယ်ယာ):</strong> ကုမ္ပဏီတစ်ခု အများဆုံး ထုတ်ရောင်းခွင့် ရှိသော ရှယ်ယာအရေအတွက် ကန့်သတ်ချက်။</li>
          <li><strong>Issued shares (ထုတ်ရောင်းပြီးသော ရှယ်ယာ):</strong> ရှယ်ယာရှင်များထံ အမှန်တကယ် ထုတ်ရောင်းပြီးသား ရှယ်ယာအရေအတွက်။ (<em>Issued shares သည် Authorised shares ထက် ပိုများ၍ မရပါ။</em>)</li>
        </ul>
      </div>

      <h3>3. Type of Shares (ရှယ်ယာ အမျိုးအစား ၂ မျိုး)</h3>
      <div class="grid-2">
        <div class="mini-card green">
          <h3 style="margin-top:0; color: var(--accent-green);">Ordinary Shares (သာမန်ရှယ်ယာ)</h3>
          <p class="my-text">ကုမ္ပဏီ၏ အဓိက ပိုင်ရှင်ရှယ်ယာ။ ဒါရိုက်တာများက အမြတ်ဝေစု (Dividend) ပေးရန် မဖြစ်မနေ တာဝန်မရှိပါ။ SOFP တွင် <strong>Equity</strong> အောက်၌ ပြသသည်။</p>
        </div>
        <div class="mini-card">
          <h3 style="margin-top:0;">% Preference Shares (ဦးစားပေးရှယ်ယာ)</h3>
          <p class="my-text">သတ်မှတ်ထားသော ရာခိုင်နှုန်း (ဥပမာ - 5% Preference shares) အတိုင်း အမြတ်ဝေစုကို Ordinary shareholders များထက် အရင် ဦးစားပေး ရရှိသည့် ရှယ်ယာ။</p>
        </div>
      </div>
    </section>

    <!-- SECTION 2: DEBT VS EQUITY -->
    <section id="debt-equity" class="card">
      <h2>4. Debt vs Equity &amp; Loan Notes (ချေးငွေနှင့် ရှယ်ယာအရင်းအနှီး)</h2>
      <div class="grid-2">
        <div class="mini-card peach">
          <h3 style="margin-top:0; color: var(--accent-peach);">Debt (ချေးငွေ/အကြွေး)</h3>
          <p class="my-text">ချေးငွေပေးသူသည် အတိုး (Interest) နှင့် အရင်း (Repayment of capital) ကို မဖြစ်မနေ ပြန်လည်ရရှိပိုင်ခွင့် ရှိသည် (<strong>Mandatory repayment</strong>)။</p>
        </div>
        <div class="mini-card green">
          <h3 style="margin-top:0; color: var(--accent-green);">Equity (ပိုင်ရှင်အရင်းအနှီး)</h3>
          <p class="my-text">ရှယ်ယာရှင်သည် မူလငွေကို ပြန်အမ်းရန် တောင်းဆိုပိုင်ခွင့် မရှိပါ။ ကုမ္ပဏီ လုပ်ငန်းရပ်ဆိုင်းသည့်အခါမှ အကြွေးများအားလုံး ဆပ်ပြီးကျန်ရှိသော ပိုင်ဆိုင်မှု (<strong>Residual assets</strong>) ကိုသာ ခွဲဝေရရှိသည်။</p>
        </div>
      </div>

      <div class="tip-box">
        <strong>Loan Notes (ငွေချေးစာချုပ်များ):</strong>
        ချေးငွေ (Debt) အမျိုးအစားဖြစ်ပြီး SOFP တွင် <strong>Non-current liability</strong> အောက်၌ ထားရှိသည်။ နှစ်စဉ် အတိုးငွေကို SPL တွင် <strong>Finance charge (Expense)</strong> အဖြစ် ပြသသည်။
      </div>
    </section>

    <!-- SECTION 3: REDEEMABLE VS IRREDEEMABLE -->
    <section id="preference" class="card">
      <h2>5. Redeemable vs Irredeemable Preference Shares (အရေးကြီးဆုံး)</h2>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th>အမျိုးအစား</th>
              <th>သဘောတရား (အရင်းပြန်ဆပ်ရန် တာဝန်)</th>
              <th>SOFP တွင် ပြသပုံ</th>
              <th>Dividend (အမြတ်ဝေစု) ပြသပုံ</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td><strong>Redeemable Preference Shares</strong><br/>(ပြန်လည်ရွေးယူ/ဆပ်ရမည့် ရှယ်ယာ)</td>
              <td>အရင်းပြန်ဆပ်ရန် တာဝန်ရှိ (Obligation to repay) → <span class="badge badge-debt">Debt</span></td>
              <td><strong>Liability</strong> (Non-current liability)</td>
              <td>SPL တွင် <strong>Finance charge (Expense)</strong> အဖြစ် ပြသသည်။</td>
            </tr>
            <tr>
              <td><strong>Irredeemable Preference Shares</strong><br/>(ပြန်ဆပ်ရန် မလိုသော ရှယ်ယာ)</td>
              <td>အရင်းပြန်ဆပ်ရန် တာဝန်မရှိ (No obligation to repay) → <span class="badge badge-equity">Equity</span></td>
              <td><strong>Equity</strong></td>
              <td>Ordinary dividends ကဲ့သို့ပင် သတ်မှတ်သည် (SPL Expense မဟုတ်ပါ)။</td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- SECTION 4: QUICK PRACTICE Q1-Q3 -->
    <section id="practice" class="card">
      <h2>အပိုင်း (၂) – သဘောတရား စမ်းသပ်ရန် မေးခွန်းတိုနှင့် အဖြေများ (Q1–Q3)</h2>

      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Q1: $100,000 Redeemable Preference Shares (6% annual dividend)</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <p class="my-text"><strong>Shares ($100,000):</strong> အနာဂတ်တွင် အရင်းပြန်ဆပ်ရန် တာဝန်ရှိသဖြင့် SOFP ၏ <strong>Liability (Non-current liability)</strong> အောက်တွင် ပြသရမည်။<br/>
          <strong>Dividend ($6,000):</strong> ချေးငွေအတိုးသဘော ဖြစ်သဖြင့် SPL တွင် <strong>Finance charge (Expense)</strong> အဖြစ် ပြသရမည်။</p>
        </div>
      </div>

      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Q2: Ordinary Share Capital vs Loan Notes in SOFP</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <p class="my-text"><strong>Ordinary Share Capital:</strong> <strong>Equity</strong> အောက်တွင် ပြသသည် (အမြတ်ဝေစုပေးရန် မဖြစ်မနေ တာဝန်မရှိပါ)။<br/>
          <strong>Loan Notes:</strong> <strong>Liability (Non-current liability)</strong> အောက်တွင် ပြသသည် (နှစ်စဉ်အတိုးနှင့် အရင်းကို ပြန်ဆပ်ရန် တာဝန်ရှိပါသည်)။</p>
        </div>
      </div>

      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Q3: Difference between Irredeemable &amp; Redeemable Preference Shares</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <p class="my-text"><strong>Redeemable:</strong> အရင်းပြန်ဆပ်ရန် တာဝန်ရှိသဖြင့် <strong>Liability</strong> (Dividend = SPL Finance charge) ဖြစ်သည်။<br/>
          <strong>Irredeemable:</strong> အရင်းပြန်ဆပ်ရန် တာဝန်မရှိသဖြင့် <strong>Equity</strong> (Dividend = Ordinary dividend ကဲ့သို့ပင် Equity တွင် ပြသသည်) ဖြစ်သည်။</p>
        </div>
      </div>
    </section>

    <!-- SECTION 5: 15 SHORT QUESTIONS -->
    <section id="quiz" class="card">
      <h2>Short Questions &amp; Answers (လေ့ကျင့်ရန် မေးခွန်းတို ၁၅ ခု)</h2>
      <div id="quiz-container"></div>
    </section>

    <footer>
      ACCA Foundation (Level 2) – Chapter 13: Company Final Accounts • Self-Study Guide
    </footer>
  </div>`;

    // 4. Interactive Logic
    function toggleAccordion(header) {
      header.nextElementSibling.classList.toggle("show");
    }

    const questions = [
      { en: "1. What is the main difference between a Plc and a Ltd company?", my: "Plc နှင့် Ltd ကုမ္ပဏီ ဘာကွာသနည်း?", ansEn: "A Plc can sell shares to the general public on a stock exchange; a Ltd cannot.", ansMy: "Plc သည် အများပြည်သူထံ စတော့အိတ်ချိန်းတွင် ရှယ်ယာရောင်းချနိုင်ပြီး၊ Ltd သည် ရောင်းချခွင့် မရှိပါ။" },
      { en: "2. What are Authorised Shares?", my: "Authorised Shares ဆိုတာ ဘာလဲ?", ansEn: "The maximum number of shares a company is legally allowed to issue.", ansMy: "ကုမ္ပဏီတစ်ခု အများဆုံး ထုတ်ရောင်းခွင့် ရှိသော ရှယ်ယာအရေအတွက် ကန့်သတ်ချက် ဖြစ်သည်။" },
      { en: "3. What are Issued Shares?", my: "Issued Shares ဆိုတာ ဘာလဲ?", ansEn: "The number of shares actually sold to shareholders.", ansMy: "ရှယ်ယာရှင်များထံ အမှန်တကယ် ထုတ်ရောင်းပြီးသား ရှယ်ယာအရေအတွက် ဖြစ်သည်။" },
      { en: "4. Can Issued Shares ever exceed Authorised Shares?", my: "Issued Shares သည် Authorised Shares ထက် ပိုများနိုင်သလား?", ansEn: "No.", ansMy: "မပိုများနိုင်ပါ။" },
      { en: "5. Are directors obligated to pay dividends on Ordinary Shares?", my: "Ordinary Shares အတွက် အမြတ်ဝေစု မဖြစ်မနေ ပေးရန် တာဝန်ရှိသလား?", ansEn: "No, dividends depend on profits and directors' decisions.", ansMy: "မရှိပါ။ အမြတ်ရရှိမှုပေါ် မူတည်၍သာ ပေးသည်။" },
      { en: "6. Where is Ordinary Share Capital classified in the SOFP?", my: "Ordinary Share Capital ကို SOFP တွင် မည်သည့်နေရာတွင် ပြသနည်း?", ansEn: "Within Equity.", ansMy: "Equity အောက်တွင် ပြသသည်။" },
      { en: "7. What is a Preference Share?", my: "Preference Share (ဦးစားပေးရှယ်ယာ) ဆိုတာ ဘာလဲ?", ansEn: "Shares that receive a fixed % dividend before ordinary shareholders.", ansMy: "သတ်မှတ်ရာခိုင်နှုန်းအတိုင်း Ordinary shareholders များထက် အရင် ဦးစားပေး အမြတ်ဝေစုရရှိသည့် ရှယ်ယာ ဖြစ်သည်။" },
      { en: "8. What defines Debt capital?", my: "Debt capital ၏ အဓိကလက္ခဏာက ဘာလဲ?", ansEn: "Mandatory repayment of both interest and capital.", ansMy: "အတိုးနှင့် အရင်းကို မဖြစ်မနေ ပြန်ဆပ်ရန် တာဝန်ရှိခြင်း (Mandatory repayment) ဖြစ်သည်။" },
      { en: "9. What do Equity holders receive if a company ceases to trade?", my: "ကုမ္ပဏီ ရပ်ဆိုင်းပါက Equity ရှယ်ယာရှင်များ မည်သည့်အရာ ရရှိသနည်း?", ansEn: "Residual assets left after all debts/liabilities are paid.", ansMy: "အကြွေးများအားလုံး ဆပ်ပြီးကျန်ရှိသော ပိုင်ဆိုင်မှု (Residual assets) ကိုသာ ခွဲဝေရရှိသည်။" },
      { en: "10. How are Loan Notes classified in the SOFP?", my: "Loan Notes ကို SOFP တွင် မည်သို့ ခွဲခြားပြသနည်း?", ansEn: "As a Non-current Liability (Debt).", ansMy: "Non-current liability (ပေးရန်တာဝန်) အဖြစ် ပြသသည်။" },
      { en: "11. Where is Loan Note interest shown in the SPL?", my: "Loan Notes အတိုးငွေကို SPL တွင် မည်သည့်နေရာတွင် ပြသနည်း?", ansEn: "As a Finance charge (Expense).", ansMy: "Finance charge (Expense) အဖြစ် ပြသသည်။" },
      { en: "12. How are Redeemable Preference Shares classified in the SOFP?", my: "Redeemable Preference Shares ကို SOFP တွင် မည်သို့ ပြသနည်း?", ansEn: "As a Liability (Non-current liability).", ansMy: "အရင်းပြန်ဆပ်ရန် တာဝန်ရှိသဖြင့် Liability အဖြစ် ပြသသည်။" },
      { en: "13. Where are dividends on Redeemable Preference Shares recorded?", my: "Redeemable Preference Shares အမြတ်ဝေစုကို မည်သည့်နေရာတွင် ပြသနည်း?", ansEn: "As a Finance charge (Expense) in the SPL.", ansMy: "SPL တွင် Finance charge (Expense) အဖြစ် ပြသသည်။" },
      { en: "14. How are Irredeemable Preference Shares classified in the SOFP?", my: "Irredeemable Preference Shares ကို SOFP တွင် မည်သို့ ပြသနည်း?", ansEn: "As Equity.", ansMy: "အရင်းပြန်ဆပ်ရန် တာဝန်မရှိသဖြင့် Equity အဖြစ် ပြသသည်။" },
      { en: "15. Are dividends on Irredeemable Preference Shares a Finance Charge in the SPL?", my: "Irredeemable Preference Shares အမြတ်ဝေစုသည် SPL Finance charge ဟုတ်ပါသလား?", ansEn: "No. They are treated the same way as ordinary dividends (not an SPL expense).", ansMy: "မဟုတ်ပါ။ Ordinary dividends ကဲ့သို့ပင် သတ်မှတ်ပြီး SPL Expense မဟုတ်ပါ။" }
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
    document.addEventListener('DOMContentLoaded', initAccaChapter13);
  } else {
    initAccaChapter13();
  }
})();
