/**
 * ACCA Level 2 – Chapter 11: Capital and Revenue Expenditure (မြန်မာဘာသာ အသေးစိတ်)
 * Converted from gemini-code-1797843439409.html to a standalone .js file.
 *
 * Usage in any HTML page:
 *   <script src="acca_level_2_chapter_11_capital_and_revenue_expenditure.js"></script>
 */
(function () {
  function initAccaChapter11() {
    // 1. Set Document Title
    document.title = 'ACCA Level 2 – Chapter 11: Capital and Revenue Expenditure (မြန်မာဘာသာ အသေးစိတ်)';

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
      background: linear-gradient(135deg, #fdf2eb 0%, #edf3f9 100%);
      border: 1px solid var(--border-soft);
      border-radius: var(--radius);
      padding: 36px 28px;
      text-align: center;
      margin-bottom: 24px;
      box-shadow: var(--shadow);
    }

    header h1 { font-size: 1.95rem; color: var(--accent-blue); margin-bottom: 8px; }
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
      padding: 18px;
    }

    .mini-card.peach {
      background: var(--bg-soft-peach);
      border-color: #eed4c4;
    }

    .mini-card h3 { margin: 0 0 8px; }

    .tip-box {
      background: var(--bg-soft-lavender);
      border-left: 4px solid var(--accent-lavender);
      border-radius: 8px;
      padding: 14px 18px;
      margin: 16px 0 6px;
    }

    .tip-box strong { color: var(--accent-lavender); }

    .badge {
      display: inline-block;
      padding: 2px 10px;
      border-radius: 999px;
      font-size: 0.85rem;
      font-weight: 700;
    }

    .badge-capital {
      background: #e6eef8;
      color: var(--accent-blue);
    }

    .badge-revenue {
      background: #e8f3eb;
      color: var(--accent-green);
    }

    .table-wrap { overflow-x: auto; margin: 12px 0; }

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
      <h1>ACCA Level 2 – Chapter 11: Capital and Revenue Expenditure</h1>
      <p>မတည်အသုံးစရိတ်နှင့် ဝင်ငွေ/နေ့စဉ်အသုံးစရိတ် – ဘာသာပြန်၊ ရှင်းလင်းချက်နှင့် Q1–Q2 အဖြေအပြည့်အစုံ</p>
      <nav class="toc">
        <a href="#theory">1. Capital vs Revenue</a>
        <a href="#examples">2. မေးခွန်းများ (Q1 &amp; Q2)</a>
        <a href="#quiz">3. Short Questions (15 ခု)</a>
      </nav>
    </header>

    <!-- SECTION 1: THEORY -->
    <section id="theory" class="card">
      <h2>အပိုင်း (၁) – သင်ခန်းစာ ဘာသာပြန်နှင့် အသေးစိတ် ရှင်းလင်းချက်</h2>

      <div class="grid-2">
        <div class="mini-card">
          <h3>Capital Expenditure (မတည်အသုံးစရိတ်)</h3>
          <p class="my-text"><strong>ဘာသာပြန်:</strong> တစ်နှစ်ထက် ပိုပြီး အသုံးပြုမည့် အသုံးစရိတ် ဖြစ်သည်။ (ဥပမာ - Non-current assets ဝယ်ယူခြင်း)</p>
          <p class="my-text" style="margin-top: 8px;"><strong>ရှင်းလင်းချက်:</strong> လုပ်ငန်းမှာ နှစ်ရှည်သုံးဖို့ ဝယ်တဲ့ ပစ္စည်းတွေ (ဆိုင်ခန်း၊ ကား၊ စက်၊ ပရိဘောဂ) အပြင် ပို့ခ၊ တပ်ဆင်ခ (Installation) နဲ့ ရှိပြီးသား Asset ကို ပိုကောင်းအောင် အကြီးစားအဆင့်မြှင့်တင်စရိတ်တွေ ပါဝင်ပါတယ်။ <strong>SOFP</strong> ထဲမှာ Non-current asset အဖြစ် ပြရပါတယ်။</p>
        </div>

        <div class="mini-card peach">
          <h3 style="color: var(--accent-peach);">Revenue Expenditure (နေ့စဉ်အသုံးစရိတ်)</h3>
          <p class="my-text"><strong>ဘာသာပြန်:</strong> တစ်နှစ်အတွင်း အသုံးပြုကုန်ဆုံးမည့် အသုံးစရိတ် ဖြစ်သည်။ (ဥပမာ - လုပ်ခလစာ၊ ဆိုင်ခန်းငှားခ)</p>
          <p class="my-text" style="margin-top: 8px;"><strong>ရှင်းလင်းချက်:</strong> လုပ်ငန်းနေ့စဉ် လည်ပတ်နိုင်ဖို့ သုံးရတဲ့ စရိတ်တွေ၊ ပြန်ရောင်းဖို့ ဝယ်တဲ့ ကုန်ပစ္စည်းဖိုးနဲ့ ပုံမှန်ပြင်ဆင်ထိန်းသိမ်းခ (Servicing, repainting, repairs) တွေ ဖြစ်ပါတယ်။ <strong>SPL</strong> ထဲမှာ Expense အဖြစ် နုတ်ပေးရပါတယ်။</p>
        </div>
      </div>

      <div class="tip-box">
        <strong>စာမေးပွဲအတွက် အလွယ်မှတ်နည်း:</strong><br/>
        • <strong>တစ်နှစ်ထက်ပိုသုံးမယ် / အသစ်ဝယ် / အဆင့်မြှင့်တပ်ဆင်</strong> = <strong>Capital Expenditure (SOFP)</strong><br/>
        • <strong>တစ်နှစ်အတွင်းကုန် / ပြန်ရောင်းဖို့ဝယ် / ပုံမှန်ပြင်ဆင်ထိန်းသိမ်း</strong> = <strong>Revenue Expenditure (SPL)</strong>
      </div>
    </section>

    <!-- SECTION 2: Q1 & Q2 -->
    <section id="examples" class="card">
      <h2>အပိုင်း (၂) – ပါပြီးသား မေးခွန်းနှင့် အဖြေအပြည့်အစုံ (Q1 &amp; Q2)</h2>

      <!-- Q1 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (1) – DL's Local Supermarket (a – k)</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>No.</th><th>Transaction (အသုံးစရိတ်)</th><th>အမျိုးအစား</th><th>အကြောင်းရင်း (ရှင်းလင်းချက်)</th></tr>
              </thead>
              <tbody>
                <tr><td>(a)</td><td>Purchase of goods for re-sale (ပြန်ရောင်းရန် ကုန်ပစ္စည်းဝယ်ခြင်း)</td><td><span class="badge badge-revenue">Revenue</span></td><td>တစ်နှစ်အတွင်း ပြန်ရောင်းချမည့် ကုန်ပစ္စည်း (Inventory/Purchases) ဖြစ်သည်။</td></tr>
                <tr><td>(b)</td><td>Purchase of a cash register (ငွေသိမ်းစက် ဝယ်ခြင်း)</td><td><span class="badge badge-capital">Capital</span></td><td>နှစ်ရှည်အသုံးပြုမည့် လုပ်ငန်းသုံးစက်ပစ္စည်း (Non-current asset) ဖြစ်သည်။</td></tr>
                <tr><td>(c)</td><td>Payment of a bill for advertising (ကြော်ငြာခ ပေးချေခြင်း)</td><td><span class="badge badge-revenue">Revenue</span></td><td>နေ့စဉ်လုပ်ငန်းလည်ပတ်မှုနှင့် အရောင်းမြှင့်တင်ရေးစရိတ် ဖြစ်သည်။</td></tr>
                <tr><td>(d)</td><td>Payment of wages of sales staff (အရောင်းဝန်ထမ်း လစာပေးခြင်း)</td><td><span class="badge badge-revenue">Revenue</span></td><td>လစဉ်/နေ့စဉ် ကုန်ကျသော လုပ်ငန်းလည်ပတ်စရိတ် ဖြစ်သည်။</td></tr>
                <tr><td>(e)</td><td>Purchase of a delivery vehicle (ပစ္စည်းပို့ကား ဝယ်ခြင်း)</td><td><span class="badge badge-capital">Capital</span></td><td>၁ နှစ်ထက်ပိုပြီး သုံးမည့် Non-current asset ဖြစ်သည်။</td></tr>
                <tr><td>(f)</td><td>Payment for insurance (အာမခံကြေး ပေးချေခြင်း)</td><td><span class="badge badge-revenue">Revenue</span></td><td>ပုံမှန်အားဖြင့် ၁ နှစ်စာ ကုန်ကျသော စရိတ်ဖြစ်သည်။</td></tr>
                <tr><td>(g)</td><td>Purchase of business premises (ဆိုင်ခန်း/အဆောက်အအုံ ဝယ်ခြင်း)</td><td><span class="badge badge-capital">Capital</span></td><td>နှစ်ပေါင်းများစွာ သုံးမည့် Non-current asset ဖြစ်သည်။</td></tr>
                <tr><td>(h)</td><td>Bank charges (ဘဏ်ဝန်ဆောင်ခ)</td><td><span class="badge badge-revenue">Revenue</span></td><td>နေ့စဉ်ဘဏ်လုပ်ငန်းသုံး ဝန်ဆောင်မှုစရိတ် ဖြစ်သည်။</td></tr>
                <tr><td>(i)</td><td>Charges for servicing of delivery vehicle (ကားပုံမှန်စစ်ဆေးပြင်ဆင်ခ)</td><td><span class="badge badge-revenue">Revenue</span></td><td>Asset ကို မူလအတိုင်း ထိန်းသိမ်းသည့် ပုံမှန်စရိတ် (Repairs &amp; maintenance) ဖြစ်သည်။</td></tr>
                <tr><td>(j)</td><td>Purchases of fixtures and fittings (ဆိုင်သုံးစင်/ပရိဘောဂ ဝယ်ခြင်း)</td><td><span class="badge badge-capital">Capital</span></td><td>၁ နှစ်ထက်ပိုပြီး သုံးမည့် Non-current asset ဖြစ်သည်။</td></tr>
                <tr><td>(k)</td><td>Installing of security equipment (လုံခြုံရေးပစ္စည်း တပ်ဆင်ခြင်း)</td><td><span class="badge badge-capital">Capital</span></td><td>နှစ်ရှည်သုံးမည့် လုံခြုံရေးစနစ် တပ်ဆင်စရိတ် (Asset အဆင့်မြှင့်တင်မှု) ဖြစ်သည်။</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Q2 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (2) – Capital vs Revenue Classification (i – vi)</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>No.</th><th>Transaction (အသုံးစရိတ်)</th><th>အမျိုးအစား</th><th>အကြောင်းရင်း (ရှင်းလင်းချက်)</th></tr>
              </thead>
              <tbody>
                <tr><td>(i)</td><td>Insurance premium for a delivery vehicle (ကားအာမခံကြေး)</td><td><span class="badge badge-revenue">Revenue</span></td><td>၁ နှစ်စာ ပုံမှန်ပေးဆောင်ရသည့် စရိတ်ဖြစ်သည်။</td></tr>
                <tr><td>(ii)</td><td>Repainting of the shop door (ဆိုင်တံခါး ဆေးပြန်သုတ်ခြင်း)</td><td><span class="badge badge-revenue">Revenue</span></td><td>မူလအခြေအနေအတိုင်း ထိန်းသိမ်းသည့် ပုံမှန်ပြင်ဆင်စရိတ် ဖြစ်သည်။</td></tr>
                <tr><td>(iii)</td><td>Installation of a burglar alarm system (သူခိုးအချက်ပေးစနစ် တပ်ဆင်ခြင်း)</td><td><span class="badge badge-capital">Capital</span></td><td>နှစ်ရှည်သုံးမည့် စနစ်အသစ် တပ်ဆင်ခြင်း (Non-current asset) ဖြစ်သည်။</td></tr>
                <tr><td>(iv)</td><td>Purchase of a shop display counter (ဆိုင်ပစ္စည်းပြစင်/ကောင်တာ ဝယ်ခြင်း)</td><td><span class="badge badge-capital">Capital</span></td><td>၁ နှစ်ထက်ပိုပြီး သုံးမည့် ပရိဘောဂ (Non-current asset) ဖြစ်သည်။</td></tr>
                <tr><td>(v)</td><td>Purchase of inventory for resale (ပြန်ရောင်းရန် ကုန်ပစ္စည်းဝယ်ခြင်း)</td><td><span class="badge badge-revenue">Revenue</span></td><td>ပြန်ရောင်းချရန် ဝယ်ယူသည့် ကုန်ပစ္စည်း (Inventory) ဖြစ်သည်။</td></tr>
                <tr><td>(vi)</td><td>Wages of the shop assistant (ဆိုင်အကူဝန်ထမ်း လစာ)</td><td><span class="badge badge-revenue">Revenue</span></td><td>နေ့စဉ်လုပ်ငန်းလည်ပတ်စရိတ် ဖြစ်သည်။</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>

    <!-- SECTION 3: 15 SHORT QUESTIONS -->
    <section id="quiz" class="card">
      <h2>Short Questions &amp; Answers (လေ့ကျင့်ရန် မေးခွန်းတို ၁၅ ခု)</h2>
      <div id="quiz-container"></div>
    </section>

    <footer>
      ACCA Foundation (Level 2) – Chapter 11: Capital and Revenue Expenditure • Self-Study Guide
    </footer>
  </div>`;

    // 4. Interactive Logic
    function toggleAccordion(header) {
      header.nextElementSibling.classList.toggle("show");
    }

    const questions = [
      { en: "1. What is Capital Expenditure?", my: "Capital Expenditure ဆိုတာ ဘာလဲ?", ansEn: "Expenditure on acquiring, installing, or improving non-current assets used for more than one year.", ansMy: "တစ်နှစ်ထက်ပိုပြီး အသုံးပြုမည့် Non-current assets ဝယ်ယူခြင်း၊ တပ်ဆင်ခြင်း သို့မဟုတ် အဆင့်မြှင့်တင်ခြင်း အသုံးစရိတ် ဖြစ်သည်။" },
      { en: "2. What is Revenue Expenditure?", my: "Revenue Expenditure ဆိုတာ ဘာလဲ?", ansEn: "Day-to-day running costs of a business used up within one year.", ansMy: "တစ်နှစ်အတွင်း အသုံးပြုကုန်ဆုံးမည့် လုပ်ငန်းနေ့စဉ် လည်ပတ်စရိတ် ဖြစ်သည်။" },
      { en: "3. Where is Capital Expenditure recorded in the financial statements?", my: "Capital Expenditure ကို မည်သည့်ဘဏ္ဍာရေးရှင်းတမ်းတွင် ဖော်ပြသနည်း?", ansEn: "In the Statement of Financial Position (SOFP) as a Non-Current Asset.", ansMy: "SOFP ထဲတွင် Non-current asset အဖြစ် ဖော်ပြသည်။" },
      { en: "4. Where is Revenue Expenditure recorded in the financial statements?", my: "Revenue Expenditure ကို မည်သည့်ဘဏ္ဍာရေးရှင်းတမ်းတွင် ဖော်ပြသနည်း?", ansEn: "In the Statement of Profit or Loss (SPL) as an Expense.", ansMy: "SPL ထဲတွင် Expense အဖြစ် နုတ်ပေးရသည်။" },
      { en: "5. Is purchasing goods for resale capital or revenue expenditure?", my: "ပြန်ရောင်းရန် ကုန်ပစ္စည်းဝယ်ခြင်းသည် Capital လား Revenue လား?", ansEn: "Revenue expenditure (Inventory/Purchases).", ansMy: "Revenue expenditure ဖြစ်သည်။" },
      { en: "6. Is buying a cash register for a supermarket capital or revenue?", my: "ငွေသိမ်းစက် ဝယ်ခြင်းသည် Capital လား Revenue လား?", ansEn: "Capital expenditure (Non-current asset).", ansMy: "နှစ်ရှည်သုံးမည့် စက်ပစ္စည်းဖြစ်၍ Capital expenditure ဖြစ်သည်။" },
      { en: "7. Is servicing a delivery vehicle capital or revenue?", my: "ကားပုံမှန်စစ်ဆေးပြင်ဆင်ခ (Servicing) သည် Capital လား Revenue လား?", ansEn: "Revenue expenditure (routine maintenance).", ansMy: "ပုံမှန်ထိန်းသိမ်းစရိတ် ဖြစ်၍ Revenue expenditure ဖြစ်သည်။" },
      { en: "8. Is repainting the shop door capital or revenue?", my: "ဆိုင်တံခါး ဆေးပြန်သုတ်ခြင်းသည် Capital လား Revenue လား?", ansEn: "Revenue expenditure (keeps the asset in its original condition).", ansMy: "မူလအတိုင်း ထိန်းသိမ်းခြင်းဖြစ်၍ Revenue expenditure ဖြစ်သည်။" },
      { en: "9. Is installing a burglar alarm system capital or revenue?", my: "သူခိုးအချက်ပေးစနစ် တပ်ဆင်ခြင်းသည် Capital လား Revenue လား?", ansEn: "Capital expenditure (new system used for more than one year).", ansMy: "နှစ်ရှည်သုံး စနစ်အသစ် တပ်ဆင်ခြင်းဖြစ်၍ Capital expenditure ဖြစ်သည်။" },
      { en: "10. Are advertising bills and bank charges capital or revenue?", my: "ကြော်ငြာခနှင့် ဘဏ်ဝန်ဆောင်ခများသည် Capital လား Revenue လား?", ansEn: "Revenue expenditure.", ansMy: "နေ့စဉ်လုပ်ငန်းလည်ပတ်စရိတ်များ ဖြစ်၍ Revenue expenditure ဖြစ်သည်။" },
      { en: "11. Is purchasing business premises capital or revenue?", my: "ဆိုင်ခန်း/အဆောက်အအုံ ဝယ်ခြင်းသည် Capital လား Revenue လား?", ansEn: "Capital expenditure.", ansMy: "နှစ်ပေါင်းများစွာ သုံးမည့် Non-current asset ဖြစ်၍ Capital expenditure ဖြစ်သည်။" },
      { en: "12. Are insurance premiums for a delivery vehicle capital or revenue?", my: "ကားအာမခံကြေးသည် Capital လား Revenue လား?", ansEn: "Revenue expenditure (annual recurring cost).", ansMy: "၁ နှစ်စာ ပုံမှန်စရိတ်ဖြစ်၍ Revenue expenditure ဖြစ်သည်။" },
      { en: "13. Is purchasing a shop display counter capital or revenue?", my: "ဆိုင်ပစ္စည်းပြစင်/ကောင်တာ ဝယ်ခြင်းသည် Capital လား Revenue လား?", ansEn: "Capital expenditure (fixtures and fittings).", ansMy: "၁ နှစ်ထက်ပိုသုံးမည့် ပရိဘောဂဖြစ်၍ Capital expenditure ဖြစ်သည်။" },
      { en: "14. Are wages of sales staff and shop assistants capital or revenue?", my: "ဝန်ထမ်းလစာများသည် Capital လား Revenue လား?", ansEn: "Revenue expenditure.", ansMy: "နေ့စဉ်လုပ်ငန်းလည်ပတ်စရိတ်ဖြစ်၍ Revenue expenditure ဖြစ်သည်။" },
      { en: "15. What type of error occurs if capital expenditure is wrongly recorded as revenue expenditure?", my: "Capital Expenditure ကို Revenue Expenditure ထဲ မှားသွင်းမိလျှင် မည်သည့်အမှား ဖြစ်သနည်း?", ansEn: "Error of Principle.", ansMy: "Error of Principle (အမျိုးအစားမတူသော အကောင့်ထဲ မှားသွင်းမိခြင်း) ဖြစ်သည်။" }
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
    document.addEventListener('DOMContentLoaded', initAccaChapter11);
  } else {
    initAccaChapter11();
  }
})();
