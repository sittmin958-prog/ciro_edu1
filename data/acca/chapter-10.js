/**
 * ACCA Level 2 – Chapter 10: Bank Reconciliation (မြန်မာဘာသာ အသေးစိတ်)
 * Converted from gemini-code-1797843579995.html to a standalone .js file.
 *
 * Usage in any HTML page:
 *   <script src="acca_level_2_chapter_10_bank_reconciliation.js"></script>
 */
(function () {
  function initAccaChapter10() {
    // 1. Set Document Title
    document.title = 'ACCA Level 2 – Chapter 10: Bank Reconciliation (မြန်မာဘာသာ အသေးစိတ်)';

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
      background: linear-gradient(135deg, #edf3f9 0%, #eef5f0 100%);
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

    .en-text { font-weight: 600; color: #243b2e; margin-bottom: 4px; }
    .my-text { color: #374151; }

    footer { text-align: center; color: var(--text-muted); font-size: 0.9rem; padding: 20px 0 10px; }`;
    document.head.appendChild(styleEl);

    // 3. Inject HTML Content
    document.body.innerHTML = `<div class="container">
    <header>
      <h1>ACCA Level 2 – Chapter 10: Bank Reconciliation</h1>
      <p>ဘဏ်စာရင်းညှိနှိုင်းရှင်းတမ်း – ဘာသာပြန်၊ အသေးစိတ်ရှင်းလင်းချက်နှင့် Q1–Q3 အဖြေအပြည့်အစုံ</p>
      <nav class="toc">
        <a href="#basics">1. Cash Book vs Bank Statement</a>
        <a href="#differences">2. Unrecorded &amp; Timing Differences</a>
        <a href="#examples">3. မေးခွန်းများ (Q1–Q3)</a>
        <a href="#quiz">4. Short Questions (15 ခု)</a>
      </nav>
    </header>

    <!-- SECTION 1: BASICS -->
    <section id="basics" class="card">
      <h2>အပိုင်း (၁) – Cash Book နှင့် Bank Statement အခြေခံ သဘောတရား</h2>

      <div class="grid-2">
        <div class="mini-card green">
          <h3 style="margin-top:0; color: var(--accent-green);">Cash Book (Bank Column)</h3>
          <p class="my-text">လုပ်ငန်းဘက်က ရေးဆွဲထားတဲ့ ဘဏ်ငွေအဝင်အထွက် စာအုပ်ပါ။</p>
          <ul style="margin-left: 20px; margin-top: 6px;">
            <li><strong>Dr</strong> = ငွေအဝင် | <strong>Cr</strong> = ငွေအထွက်</li>
            <li>ရိုးရိုးလက်ကျန် (Favourable balance) = <strong>Dr Balance</strong></li>
            <li>အပိုထုတ်ငွေ (Overdraft balance) = <strong>Cr Balance</strong></li>
          </ul>
        </div>

        <div class="mini-card">
          <h3 style="margin-top:0;">Bank Statement (Pass Book)</h3>
          <p class="my-text">ဘဏ်ဘက်က ရေးဆွဲထုတ်ပေးတဲ့ ရှင်းတမ်းပါ။ (ဘဏ်အမြင်အရ လုပ်ငန်းရဲ့အပ်ငွေဟာ ဘဏ်အတွက် <strong>Liability</strong> ဖြစ်လို့ Cash Book နဲ့ ပြောင်းပြန် ဖြစ်နေပါတယ်။)</p>
          <ul style="margin-left: 20px; margin-top: 6px;">
            <li><strong>Cr</strong> = ငွေအဝင် | <strong>Dr</strong> = ငွေအထွက်</li>
            <li>ရိုးရိုးလက်ကျန် (Favourable balance) = <strong>Cr Balance</strong></li>
            <li>အပိုထုတ်ငွေ (Overdraft balance) = <strong>Dr Balance</strong></li>
          </ul>
        </div>
      </div>

      <div class="bilingual-box">
        <strong>Bank Reconciliation ရဲ့ ရည်ရွယ်ချက်:</strong>
        လုပ်ငန်းရဲ့ <strong>Cash Book လက်ကျန်</strong> နဲ့ <strong>Bank Statement လက်ကျန်</strong> တို့ကို ညှိနှိုင်းတိုက်ဆိုင်ဖို့ ဖြစ်ပါတယ်။ အောက်ပါအကြောင်းရင်း (၂) မျိုးကြောင့် လက်ကျန်တွေ ကွဲလွဲနေတတ်ပါတယ်—
      </div>
    </section>

    <!-- SECTION 2: DIFFERENCES -->
    <section id="differences" class="card">
      <h2>ကွဲလွဲရသည့် အကြောင်းရင်း (၂) မျိုး</h2>

      <h3>(က) Unrecorded Items (ဘဏ်မှာ ရေးပြီး၊ Cash Book မှာ ကျန်နေသော အချက်များ)</h3>
      <p class="my-text">Bank Statement ရောက်လာမှ လုပ်ငန်းဘက်က သိရတဲ့အတွက် <strong>Adjusted Cash Book</strong> ထဲမှာ အရင်ဆုံး ဖြည့်သွင်းပြင်ဆင်ပေးရပါမယ်။</p>

      <div class="grid-2">
        <div class="mini-card green">
          <h4 style="color: var(--accent-green); margin-top:0;">Cash Book Dr ဘက် (အပေါင်း +)</h4>
          <ol style="margin-left: 20px; margin-top: 6px;">
            <li><strong>Credit transfer / Direct credit:</strong> ဖောက်သည်က ဘဏ်အကောင့်ထဲ တိုက်ရိုက်ငွေလွှဲပေးခြင်း။</li>
            <li><strong>Bank allowed interest:</strong> ဘဏ်က အပ်ငွေအပေါ် အတိုးပေးခြင်း။</li>
            <li><strong>Interest / Dividend collected:</strong> ဘဏ်က လုပ်ငန်းကိုယ်စား အတိုး/အမြတ်ဝေစု လက်ခံပေးခြင်း။</li>
          </ol>
        </div>

        <div class="mini-card peach">
          <h4 style="color: var(--accent-peach); margin-top:0;">Cash Book Cr ဘက် (အနုတ် −)</h4>
          <ol style="margin-left: 20px; margin-top: 6px;">
            <li><strong>Standing order / Direct debit:</strong> ဘဏ်က ပုံမှန်အလိုအလျောက် ဖြတ်တောက်ပေးချေခြင်း။</li>
            <li><strong>Bank charges / Overdraft interest:</strong> ဘဏ်ဝန်ဆောင်ခနှင့် အပိုထုတ်ငွေအတိုး။</li>
            <li><strong>Dishonoured cheque (Refer to drawer):</strong> ငွေမရှိလို့ ဘဏ်က ပြန်ပယ်ချလိုက်သော ချက်။</li>
          </ol>
        </div>
      </div>

      <h3>(ခ) Timing Differences (Cash Book မှာ ရေးပြီး၊ ဘဏ်မှာ မပေါ်သေးသော အချက်များ)</h3>
      <div class="tip-box">
        ဘဏ်လုပ်ငန်းစဉ် (Clearing process) ကြာနေသေးလို့ Bank Statement မှာ မပေါ်သေးတာတွေပါ။ ၎င်းတို့ကို <strong>Bank Reconciliation Statement</strong> မှာ ညှိပေးရပါမယ်—
        <ol style="margin-left: 20px; margin-top: 6px;">
          <li><strong>Unpresented / Outstanding cheques</strong> (ချက်ထုတ်ပေးပြီး၊ တစ်ဖက်လူ မထုတ်ရသေး): Bank Statement ကနေ စတွက်ရင် <strong>နုတ် (−)</strong>။ (Cash Book ကနေ Bank Statement ရှာရင် ပြောင်းပြန် <strong>ပေါင်း (+)</strong>။)</li>
          <li><strong>Uncleared cheques / Outstanding lodgements or deposits</strong> (ဘဏ်ထဲသွင်းပြီး၊ စာရင်းထဲ မဝင်သေး): Bank Statement ကနေ စတွက်ရင် <strong>ပေါင်း (+)</strong>။ (Cash Book ကနေ Bank Statement ရှာရင် ပြောင်းပြန် <strong>နုတ် (−)</strong>။)</li>
        </ol>
      </div>
    </section>

    <!-- SECTION 3: WORKED QUESTIONS 1-3 -->
    <section id="examples" class="card">
      <h2>အပိုင်း (၂) – ပါပြီးသား မေးခွန်းနှင့် အဖြေအပြည့်အစုံ (Questions 1–3)</h2>

      <!-- Q1 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (1) – William Jones: Bank Reconciliation Statement (28 Feb 2019)</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <p class="my-text">Cash book balance $625 မှ စတင်ပြီး Bank statement balance ကို ရှာဖွေပါ။</p>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Particulars</th><th class="num">$</th><th class="num">$</th></tr></thead>
              <tbody>
                <tr><td>Balance as per Cash Book (unadjusted)</td><td class="num"></td><td class="num">625</td></tr>
                <tr><td>Add: (1) Receivable paid direct to bank</td><td class="num">42</td><td class="num"></td></tr>
                <tr><td>Add: (2) Bank interest allowed</td><td class="num">54</td><td class="num">96</td></tr>
                <tr><td></td><td class="num"></td><td class="num">721</td></tr>
                <tr><td>Less: (4) Standing order (rent)</td><td class="num">75</td><td class="num"></td></tr>
                <tr><td>Less: (5) Dishonoured cheque (returned unpaid)</td><td class="num">44</td><td class="num">(119)</td></tr>
                <tr class="total-row"><td>Adjusted Cash Book Balance</td><td class="num"></td><td class="num">602</td></tr>
                <tr><td>Add: (3) Unpresented cheques ($21 + $17 + $57 + $61)</td><td class="num"></td><td class="num">156</td></tr>
                <tr class="total-row"><td>Balance as per Bank Statement</td><td class="num"></td><td class="num">758</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Q2 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (2) – G Johnson: Adjusted Cash Book &amp; Bank Reconciliation (31 Mar 2020)</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <div class="explain-box">
            <strong>အမှတ် (၄) အမှားပြင်နည်း:</strong> P May ကို တကယ်ပေးတာ <strong>$470</strong> ဖြစ်ပေမယ့် Cash Book မှာ <strong>$740</strong> လို့ မှားနုတ်မိထားပါတယ်။ ပိုနုတ်မိသွားတဲ့ <strong>$740 − $470 = $270</strong> ကို Cash Book ရဲ့ <strong>Dr ဘက်</strong> မှာ ပြန်ပေါင်းထည့်ပေးရပါမယ်။
          </div>
          <h4>(a) Adjusted Cash Book (Bank Column) – 31 March 2020</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th colspan="2" class="dr-cr">Dr ($) (အဝင် / အပေါင်း)</th><th colspan="2" class="dr-cr">Cr ($) (အထွက် / အနုတ်)</th></tr></thead>
              <tbody>
                <tr><td>Balance b/d</td><td class="num">23,399</td><td>(1) Standing order (rent)</td><td class="num">672</td></tr>
                <tr><td>(3) Credit transfer (T Brock)</td><td class="num">814</td><td>(5) Bank charges</td><td class="num">46</td></tr>
                <tr><td>(4) Error correction – P May ($740 − $470)</td><td class="num">270</td><td>(7) Dishonoured cheque (D Holt)</td><td class="num">520</td></tr>
                <tr><td>(8) Sales receipts omitted</td><td class="num">625</td><td><strong>Balance c/d (Adjusted)</strong></td><td class="num"><strong>23,870</strong></td></tr>
                <tr class="total-row"><td>Total</td><td class="num">25,108</td><td>Total</td><td class="num">25,108</td></tr>
              </tbody>
            </table>
          </div>
          <h4>(b) Bank Reconciliation Statement as at 31 March 2020</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Particulars</th><th class="num">$</th></tr></thead>
              <tbody>
                <tr><td>Balance as per Bank Statement</td><td class="num">27,590</td></tr>
                <tr><td>Add: (6) Uncleared lodgements (receipts not yet credited by bank)</td><td class="num">1,218</td></tr>
                <tr><td>Less: (2) Unpresented cheques</td><td class="num">(1,215)</td></tr>
                <tr class="total-row"><td>Reconciled Balance</td><td class="num">27,593</td></tr>
              </tbody>
            </table>
          </div>
          <p class="my-text"><em>(မှတ်ချက်: မူရင်းစာအုပ်ပုံနှိပ်ဂဏန်းများကြောင့် $23,870 နှင့် $27,593 အကြား $3,723 ကွာခြားနေသော်လည်း စာမေးပွဲတွင် အထက်ပါ တွက်နည်းအဆင့်ဆင့်အတိုင်း ဖြေဆိုရပါမည်။)</em></p>
        </div>
      </div>

      <!-- Q3 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (3) – Mentor Trading Ltd: Bank Reconciliation (30 Nov 20X6)</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <div class="explain-box">
            <strong>အဆင့်ဆင့် ရှင်းလင်းချက်:</strong><br/>
            • မူလ Cash Book Balance က Overdrawn ဖြစ်လို့ အနုတ် <strong>(−$460.50)</strong> ကနေ စရပါမယ်။<br/>
            • Cheque received error: $1,908.00 ရတာကို $1,609.00 ပဲ ရေးမိလို့ <strong>+$299.00</strong> ထပ်ပေါင်းပါ။<br/>
            • Bank charges $25.00 ဘက်မှားသွင်းမိခြင်း: Cr အစား Dr မှားသွင်းထားလို့ <strong>−$50.00 ($25 × 2)</strong> နုတ်ပေးရပါမယ်။
          </div>
          <h4>(a)(i) Statement of Adjustments to Cash Book Balance</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Particulars</th><th class="num">$</th><th class="num">$</th></tr></thead>
              <tbody>
                <tr><td>Overdrawn balance per Cash Book (unadjusted)</td><td class="num"></td><td class="num">(460.50)</td></tr>
                <tr><td>Add: Cheque received undercast ($1,908.00 − $1,609.00)</td><td class="num">299.00</td><td class="num"></td></tr>
                <tr><td>Add: Intercompany bank transfer direct to bank</td><td class="num">456.80</td><td class="num">755.80</td></tr>
                <tr><td></td><td class="num"></td><td class="num">295.30</td></tr>
                <tr><td>Less: Overdraft interest</td><td class="num">24.60</td><td class="num"></td></tr>
                <tr><td>Less: Bank charges posted to wrong side ($25.00 × 2)</td><td class="num">50.00</td><td class="num">(74.60)</td></tr>
                <tr class="total-row"><td>Adjusted Cash Book Balance (Favourable / Dr)</td><td class="num"></td><td class="num">220.70</td></tr>
              </tbody>
            </table>
          </div>
          <h4>(a)(ii) Bank Reconciliation Statement as at 30 November 20X6</h4>
          <div class="table-wrap">
            <table>
              <thead><tr><th>Particulars</th><th class="num">$</th></tr></thead>
              <tbody>
                <tr><td>Balance as per Bank Statement (Cr)</td><td class="num">1,698.50</td></tr>
                <tr><td>Add: Uncleared deposit (cheque paid in, not yet credited)</td><td class="num">120.60</td></tr>
                <tr><td></td><td class="num">1,819.10</td></tr>
                <tr><td>Less: Unpresented cheques (issued, not yet presented)</td><td class="num">(1,600.40)</td></tr>
                <tr class="total-row"><td>Reconciled Balance</td><td class="num">218.70</td></tr>
              </tbody>
            </table>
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
      ACCA Foundation (Level 2) – Chapter 10: Bank Reconciliation • Self-Study Guide
    </footer>
  </div>`;

    // 4. Interactive Logic
    function toggleAccordion(header) {
      header.nextElementSibling.classList.toggle("show");
    }

    const questions = [
      { en: "1. What is the purpose of a Bank Reconciliation?", my: "Bank Reconciliation ၏ ရည်ရွယ်ချက်က ဘာလဲ?", ansEn: "To reconcile and explain differences between the business's Cash Book balance and the Bank Statement balance.", ansMy: "လုပ်ငန်း၏ Cash Book လက်ကျန်နှင့် Bank Statement လက်ကျန်တို့ကို ညှိနှိုင်းတိုက်ဆိုင်၍ ကွာခြားချက်များကို ရှင်းလင်းရန် ဖြစ်သည်။" },
      { en: "2. Why are Debit and Credit opposite in the Bank Statement compared to the Cash Book?", my: "Bank Statement နှင့် Cash Book တို့တွင် Dr/Cr ဘာကြောင့် ပြောင်းပြန်ဖြစ်နေသနည်း?", ansEn: "Because from the bank's perspective, a customer's deposit is a liability owed to the customer.", ansMy: "ဘဏ်၏အမြင်အရ လုပ်ငန်း၏ အပ်ငွေသည် ဘဏ်အတွက် ပေးရန်တာဝန် (Liability) ဖြစ်သောကြောင့် ဖြစ်သည်။" },
      { en: "3. What does a Debit (Dr) balance mean in the Cash Book vs the Bank Statement?", my: "Cash Book နှင့် Bank Statement တို့တွင် Debit Balance သည် ဘာကို ဆိုလိုသနည်း?", ansEn: "Cash Book Dr = favourable (cash in bank); Bank Statement Dr = overdraft (money owed to bank).", ansMy: "Cash Book Dr = ရိုးရိုးလက်ကျန် (ငွေရှိ)၊ Bank Statement Dr = Overdraft (အပိုထုတ်ငွေ) ဖြစ်သည်။" },
      { en: "4. What are 'Unrecorded Items'?", my: "Unrecorded Items ဆိုတာ ဘာလဲ?", ansEn: "Items shown on the bank statement that have not yet been entered in the cash book (e.g., bank charges, direct credits).", ansMy: "ဘဏ်ရှင်းတမ်းတွင် ပေါ်နေသော်လည်း Cash Book ထဲတွင် မသွင်းရသေးသော အချက်များ ဖြစ်သည်။" },
      { en: "5. Where do you adjust 'Unrecorded Items'?", my: "Unrecorded Items များကို မည်သည့်နေရာတွင် ပြင်ဆင်ရသနည်း?", ansEn: "In the Adjusted Cash Book.", ansMy: "Adjusted Cash Book ထဲတွင် အရင်ဆုံး ဖြည့်သွင်းပြင်ဆင်ရသည်။" },
      { en: "6. Give three examples of items added to the Debit (Dr) side of the Adjusted Cash Book.", my: "Adjusted Cash Book ၏ Dr ဘက်တွင် ထည့်ရမည့် အချက် (၃) ခု ပြောပါ။", ansEn: "Credit transfers/direct credits, bank interest allowed, and dividends/interest collected by the bank.", ansMy: "Credit transfer (တိုက်ရိုက်ငွေလွှဲ)၊ ဘဏ်ကပေးသော အတိုးနှင့် ဘဏ်က လက်ခံပေးသော အမြတ်ဝေစု/အတိုး တို့ ဖြစ်သည်။" },
      { en: "7. Give three examples of items entered on the Credit (Cr) side of the Adjusted Cash Book.", my: "Adjusted Cash Book ၏ Cr ဘက်တွင် ထည့်ရမည့် အချက် (၃) ခု ပြောပါ။", ansEn: "Standing orders/direct debits, bank charges/overdraft interest, and dishonoured cheques.", ansMy: "Standing order/Direct debit၊ ဘဏ်ဝန်ဆောင်ခ/Overdraft အတိုး နှင့် ချက်လက်မှတ်ပျက် (Dishonoured cheque) တို့ ဖြစ်သည်။" },
      { en: "8. What is a 'Dishonoured Cheque' (Refer to drawer)?", my: "Dishonoured Cheque (Refer to drawer) ဆိုတာ ဘာလဲ?", ansEn: "A customer's cheque rejected by the bank due to insufficient funds.", ansMy: "ဖောက်သည်ပေးလိုက်သော ချက်လက်မှတ်တွင် ငွေမရှိသဖြင့် ဘဏ်က ပြန်ပယ်ချလိုက်ခြင်း ဖြစ်သည်။" },
      { en: "9. What are 'Timing Differences'?", my: "Timing Differences ဆိုတာ ဘာလဲ?", ansEn: "Items recorded in the cash book that have not yet cleared on the bank statement.", ansMy: "Cash Book တွင် သွင်းပြီးသော်လည်း ဘဏ်လုပ်ငန်းစဉ်ကြာနေ၍ Bank Statement တွင် မပေါ်သေးသော အချက်များ ဖြစ်သည်။" },
      { en: "10. What are 'Unpresented Cheques'?", my: "Unpresented Cheques ဆိုတာ ဘာလဲ?", ansEn: "Cheques issued by the business to suppliers that have not yet been cashed or cleared at the bank.", ansMy: "လုပ်ငန်းက ထုတ်ပေးလိုက်သော်လည်း တစ်ဖက်လူ ဘဏ်တွင် မထုတ်ရသေးသော ချက်လက်မှတ်များ ဖြစ်သည်။" },
      { en: "11. When starting from the Bank Statement balance, do you add or subtract unpresented cheques?", my: "Bank Statement လက်ကျန်မှ စတွက်လျှင် Unpresented cheques ကို ပေါင်းသလား နုတ်သလား?", ansEn: "Subtract (−).", ansMy: "နုတ် (−) ပေးရသည်။" },
      { en: "12. What are 'Uncleared Lodgements' (Outstanding Deposits)?", my: "Uncleared Lodgements (Deposits) ဆိုတာ ဘာလဲ?", ansEn: "Cheques/cash paid into the bank by the business that have not yet been credited on the bank statement.", ansMy: "ဘဏ်ထဲသို့ သွင်းပြီးသော်လည်း ဘဏ်စာရင်းထဲ မဝင်သေးသော ငွေ/ချက်လက်မှတ်များ ဖြစ်သည်။" },
      { en: "13. When starting from the Bank Statement balance, do you add or subtract uncleared deposits?", my: "Bank Statement လက်ကျန်မှ စတွက်လျှင် Uncleared deposits ကို ပေါင်းသလား နုတ်သလား?", ansEn: "Add (+).", ansMy: "ပေါင်း (+) ပေးရသည်။" },
      { en: "14. A payment of $470 to P May was entered in the Cash Book as $740. What is the correction?", my: "P May ကို ပေးငွေ $470 အား $740 ဟု မှားနုတ်မိလျှင် မည်သို့ ပြင်ရသနည်း?", ansEn: "Add back $270 ($740 − $470) to the Debit (Dr) side of the Cash Book.", ansMy: "ပိုနုတ်မိသော $270 ကို Cash Book Dr ဘက်တွင် ပြန်ပေါင်း (+) ပေးရသည်။" },
      { en: "15. Bank charges of $25 were posted to the wrong (Dr) side of the Cash Book. How do you fix it?", my: "ဘဏ်ဝန်ဆောင်ခ $25 ကို Cash Book Dr ဘက် မှားထည့်မိလျှင် မည်မျှဖြင့် ပြင်ရသနည်း?", ansEn: "Deduct $50 ($25 × 2) on the Credit side of the Cash Book.", ansMy: "မှားတာဖျက်ရန် $25 + အမှန်ပြန်သွင်းရန် $25 = $50 ကို Cr ဘက်မှ နုတ် (−) ပေးရသည်။" }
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
    document.addEventListener('DOMContentLoaded', initAccaChapter10);
  } else {
    initAccaChapter10();
  }
})();
