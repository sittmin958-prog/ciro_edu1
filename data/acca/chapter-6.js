/**
 * ACCA Level 2 – Chapter 6: Maintaining Petty Cash (မြန်မာဘာသာ အသေးစိတ်)
 * Converted from gemini-code-1797841489485.html to a standalone .js file.
 *
 * Usage in any HTML page:
 *   <script src="acca_level_2_chapter_6_petty_cash.js"></script>
 */
(function () {
  function initAccaPettyCash() {
    // 1. Set Document Title
    document.title = 'ACCA Level 2 – Chapter 6: Maintaining Petty Cash (မြန်မာဘာသာ အသေးစိတ်)';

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
      --accent-red: #b84a4a;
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
      max-width: 1060px;
      margin: 0 auto;
    }

    header {
      background: linear-gradient(135deg, #fdf2eb 0%, #eef5f0 100%);
      border: 1px solid var(--border-soft);
      border-radius: var(--radius);
      padding: 36px 28px;
      text-align: center;
      margin-bottom: 24px;
      box-shadow: var(--shadow);
    }

    header h1 {
      font-size: 1.95rem;
      color: var(--accent-green);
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

    .voucher-card {
      background: #fcfcfb;
      border: 1px solid #d8d5cc;
      border-radius: 10px;
      padding: 14px 18px;
      margin-bottom: 12px;
    }

    .voucher-receipt {
      border-left: 4px solid var(--accent-red);
      background: #fdf6f6;
    }

    .table-wrap {
      overflow-x: auto;
      margin: 14px 0;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.9rem;
    }

    th, td {
      border: 1px solid var(--border-soft);
      padding: 8px 10px;
      text-align: left;
    }

    th {
      background: var(--bg-soft-blue);
      color: var(--accent-blue);
      font-weight: 600;
      white-space: nowrap;
    }

    td.num, th.num {
      text-align: right;
      white-space: nowrap;
    }

    tr.total-row td {
      font-weight: 700;
      background: var(--bg-soft-green);
    }

    tr.highlight-row td {
      background: var(--bg-soft-peach);
      font-weight: 600;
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
      <h1>ACCA Level 2 – Chapter 6: Maintaining Petty Cash</h1>
      <p>အသေးသုံးငွေ ထိန်းသိမ်းစာရင်းကိုင်ခြင်း – ဘာသာပြန်၊ အသေးစိတ်ရှင်းလင်းချက်နှင့် မေးခွန်းအဖြေအပြည့်အစုံ</p>
      <nav class="toc">
        <a href="#intro">1. What is Petty Cash?</a>
        <a href="#procedures">2. Procedures &amp; Vouchers</a>
        <a href="#imprest">3. Imprest vs Non-Imprest</a>
        <a href="#examples">4. Examples &amp; Q1 (M Leighton)</a>
        <a href="#quiz">5. Short Questions (15 ခု)</a>
      </nav>
    </header>

    <!-- SECTION 1: WHAT IS PETTY CASH -->
    <section id="intro" class="card">
      <h2>1.1 What is Petty Cash? (အသေးသုံးငွေ ဆိုတာဘာလဲ?)</h2>
      <div class="bilingual-box">
        <div class="my-text"><strong>ဘာသာပြန်:</strong> Petty cash (အသေးသုံးငွေ) ဆိုသည်မှာ လုပ်ငန်းတစ်ခုတွင် တန်ဖိုးနည်းသော ပစ္စည်းများ ဝယ်ယူရန်နှင့် ငွေသားဖြင့် ချက်ချင်းပေးချေရန် လိုအပ်သော အသေးစား အသုံးစရိတ်များအတွက် လက်ဝယ်ထားရှိသည့် ငွေသား (ငွေစက္ကူနှင့် အကြွေစေ့) ဖြစ်သည်။ ပုံမှန်အားဖြင့် သော့ခတ်နိုင်သော ငွေသေတ္တာငယ် (Cash tin/box) ထဲတွင် ထည့်၍ မီးခံသေတ္တာထဲ၌ သိမ်းဆည်းထားသည်။ ဘဏ်လွှဲ (Bank transfer) လုပ်ခြင်းထက် ပိုမိုမြန်ဆန် အဆင်ပြေသည်။</div>
        <p style="margin-top: 8px;"><strong>ဥပမာများ:</strong> ဝန်ထမ်းများအတွက် လက်ဖက်ရည်/ကော်ဖီ၊ ရုံးသုံးစာရေးကိရိယာအသေးစား (စာရွက်၊ တံဆိပ်ခေါင်း)၊ လုပ်ငန်းကိစ္စသွားသည့် တက္ကစီခ၊ ပန်းစည်း သို့မဟုတ် မွေးနေ့ကတ်များ။</p>
      </div>

      <div class="explain-box">
        <strong>Activity 1 (Petty Cash သုံးသင့်/မသုံးသင့် ခွဲခြားခြင်း):</strong>
        <ol style="margin-left: 20px; margin-top: 6px;">
          <li><strong>ရုံးအတွက် $105 တန် Printer ဝယ်ခြင်း:</strong> <strong>No.</strong> (တန်ဖိုးများသော လုပ်ငန်းသုံးပစ္စည်း ဖြစ်သဖြင့် Petty cash မှ မပေးဘဲ ဘဏ်အကောင့်မှ တိုက်ရိုက်ပေးချေသင့်သည်)။</li>
          <li><strong>ဆိုင်အလှဆင်ရန် $8.99 တန် ပန်းဝယ်ခြင်း:</strong> <strong>Yes.</strong> (တန်ဖိုးနည်းသဖြင့် Petty cash မှ ပေးချေနိုင်သည်)။</li>
          <li><strong>ဝန်ထမ်း Amit က ရေသန့်ခွက် $6.99 ကို ကိုယ်ပိုင်ငွေဖြင့် စိုက်ဝယ်ခြင်း:</strong> <strong>Yes.</strong> (တန်ဖိုးနည်းသဖြင့် Petty cash tin မှ ပြန်လည်ထုတ်ပေး/Reimburse လုပ်နိုင်သည်)။</li>
        </ol>
      </div>
    </section>

    <!-- SECTION 2: PROCEDURES & VOUCHERS -->
    <section id="procedures" class="card">
      <h2>1.2 &amp; 1.3 Petty Cash Procedures &amp; Vouchers (လုပ်ထုံးလုပ်နည်းနှင့် ဘောက်ချာ)</h2>
      <p class="my-text">အသေးသုံးငွေ ထုတ်သုံးတဲ့အခါ အောက်ပါ အဆင့် (၄) ဆင့်ကို လိုက်နာရပါမည်—</p>
      <ol style="margin-left: 20px; margin-top: 8px; margin-bottom: 14px;">
        <li><strong>I.O.U. Note (I Owe You):</strong> ငွေသေတ္တာထဲက ငွေကြိုထုတ်သွားရင် ဘယ်သူက၊ ဘယ်နေ့မှာ၊ ဘယ်လောက်ထုတ်သွားလဲဆိုတဲ့ I.O.U စာရွက်လေးကို ငွေသေတ္တာထဲ ထည့်ထားခဲ့ရပါမည်။</li>
        <li><strong>ပြန်အမ်းငွေထည့်ခြင်း:</strong> ပစ္စည်းဝယ်ပြီး ပိုလာတဲ့ ပြန်အမ်းငွေကို ငွေသေတ္တာထဲ ပြန်ထည့်ရပါမည်။</li>
        <li><strong>Petty Cash Voucher လဲလှယ်ခြင်း:</strong> I.O.U စာရွက်ကို ထုတ်ယူပြီး ဝယ်ယူခဲ့တဲ့ ဆိုင်ပြေစာ (Supporting receipt) နဲ့ တွဲထားတဲ့ <strong>Petty Cash Voucher</strong> နဲ့ အစားထိုး ထည့်ထားရပါမည်။</li>
        <li><strong>Reimbursement (စိုက်ဝယ်ငွေ ပြန်ထုတ်ပေးခြင်း):</strong> ဝန်ထမ်းက ကိုယ်ပိုင်ငွေစိုက်ဝယ်လာရင် ဆိုင်ပြေစာနဲ့ တွဲပြီး Petty cash voucher ဖွင့်ကာ ငွေသေတ္တာထဲကနေ ပြန်ထုတ်ပေးရပါမည်။</li>
      </ol>

      <div class="bilingual-box">
        <strong>Petty Cash Voucher တစ်စောင်တွင် ပါဝင်ရမည့် အချက်များ:</strong>
        <ul style="margin-left: 20px; margin-top: 6px;">
          <li>Date (ရက်စွဲ)၊ Voucher number (နံပါတ်စဉ် - စာအုပ်အတိုင်း အစဉ်လိုက်)၊ Details (အကြောင်းအရာ)</li>
          <li><strong>Net amount (အခွန်မပါ တန်ဖိုး = 100%)</strong>၊ <strong>Sales tax (Input tax - ပြန်တောင်းခံနိုင်သဖြင့် Current Asset)</strong>၊ <strong>Total/Gross amount (စုစုပေါင်း = 100% + Sales tax %)</strong></li>
          <li>Signature (ငွေလက်ခံသူ လက်မှတ်) နှင့် Authorised by (ခွင့်ပြုသူ လက်မှတ်)</li>
        </ul>
      </div>
    </section>

    <!-- SECTION 3: IMPREST VS NON-IMPREST -->
    <section id="imprest" class="card">
      <h2>1.4 Imprest System vs Non-Imprest System (ငွေပြန်ဖြည့်သည့် စနစ် ၂ မျိုး)</h2>
      <div class="grid-2">
        <div class="mini-card">
          <h4>Imprest System (Cash Float စနစ်)</h4>
          <p class="my-text">လစဉ်/အပတ်စဉ် အစမှာ ငွေသေတ္တာထဲမှာ <strong>ပုံသေငွေပမာဏ (Fixed Float)</strong> တစ်ခု ထားရှိပါတယ်။ ကာလကုန်ရင် သုံးလိုက်သမျှ ဘောက်ချာစုစုပေါင်းနဲ့ ညီမျှတဲ့ငွေကို ပြန်ဖြည့် (Top-up) ပေးပြီး မူလ Float ပမာဏအတိုင်း ပြန်ဖြစ်အောင် လုပ်တဲ့စနစ်ပါ။</p>
        </div>
        <div class="mini-card">
          <h4>Non-Imprest System</h4>
          <p class="my-text">မူလငွေပမာဏအတိုင်း ပြန်မညှိဘဲ သုံးလိုက်သမျှထက် ပိုဖြည့်တာ (သို့) ကျန်ငွေဘယ်လောက်ရှိရှိ အပတ်တိုင်း ပုံသေပမာဏ (ဥပမာ $30) ပဲ ထည့်ပေးတာမျိုး ဖြစ်ပါတယ်။</p>
        </div>
      </div>

      <div class="formula-bar">
        Imprest Amount = Cash in tin + IOUs + Payment Vouchers − Receipt Vouchers
      </div>
      <div class="formula-bar">
        Top-up Amount (ပြန်ဖြည့်ငွေ) = Payment Vouchers + IOUs − Receipt Vouchers
      </div>
    </section>

    <!-- SECTION 4: WORKED EXAMPLES & Q1 -->
    <section id="examples" class="card">
      <h2>အပိုင်း (၂) – ဥပမာနှင့် မေးခွန်းများ (အဖြေအပြည့်အစုံ)</h2>

      <!-- Example 1 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Example 1 – Petty Cash Vouchers ပြုစုခြင်း (Vouchers 103, 104, 105)</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <div class="voucher-card">
            <strong>Voucher No. 103 (2nd March 20X1) – Envelopes</strong><br/>
            Gross/Total (120%) = $18.00 | <strong>Net (100%)</strong> = $18 × 100/120 = <strong>$15.00</strong> | <strong>Sales tax (20%)</strong> = <strong>$3.00</strong><br/>
            Signature: Seema | Authorised by: Rajev
          </div>
          <div class="voucher-card">
            <strong>Voucher No. 104 (3rd March 20X1) – Travel (Train fare)</strong><br/>
            Net = <strong>$6.00</strong> | Sales tax = $0.00 | Total = <strong>$6.00</strong><br/>
            Signature: Puja | Authorised by: Seema
          </div>
          <div class="voucher-card voucher-receipt">
            <strong style="color: var(--accent-red);">Voucher No. 105 – RECEIPT (5th March 20X1) – Two stamps</strong><br/>
            Net = <strong>$1.00</strong> | Sales tax = $0.00 | Total = <strong>$1.00</strong> (ငွေဝင်လာခြင်းဖြစ်၍ အနီရောင်ဖြင့် မှတ်သားသည်)<br/>
            Signature: Kimmy | Authorised by: Seema
          </div>
        </div>
      </div>

      <!-- Example 2 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Example 2 – Imprest System တွက်ချက်မှုများ (၄ ပုဒ်)</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <ol style="margin-left: 20px;">
            <li>ကျန်ငွေ $50 + ဘောက်ချာ $150 = <strong>Imprest $200</strong></li>
            <li>Imprest $150 − ကျန်ငွေ $15 = <strong>ဘောက်ချာစုစုပေါင်း $135</strong></li>
            <li>အသုံးစရိတ် ($150 + $250 = $400) − ငွေဝင် ($10 + $50 = $60) = <strong>ပြန်ဖြည့်ရမည့်ငွေ (Top-up) $340</strong></li>
            <li>Imprest $500 − IOU $5 − Payment $400 + Receipt $60 = <strong>ငွေသေတ္တာထဲ ကျန်ငွေ $155</strong></li>
          </ol>
        </div>
      </div>

      <!-- Question 1 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (1) – M Leighton's Petty Cash Book (February 2017)</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <p class="my-text">Imprest = <strong>$100.00</strong> | Opening Balance b/d (Feb 1) = $9.34 | Feb 1 Top-up = $100 − $9.34 = <strong>$90.66</strong> | Voucher No: 21 မှ 28</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th class="num">Receipts ($)</th>
                  <th>Date</th>
                  <th>Particulars</th>
                  <th class="num">V. No.</th>
                  <th class="num">Total Pay ($)</th>
                  <th class="num">Wages ($)</th>
                  <th class="num">Stationery ($)</th>
                  <th class="num">Postage ($)</th>
                  <th class="num">Sundry ($)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td class="num">9.34</td><td>Feb 1</td><td>Balance b/d</td><td class="num"></td><td class="num"></td><td class="num"></td><td class="num"></td><td class="num"></td><td class="num"></td></tr>
                <tr><td class="num">90.66</td><td>Feb 1</td><td>Cash (Imprest restored)</td><td class="num"></td><td class="num"></td><td class="num"></td><td class="num"></td><td class="num"></td><td class="num"></td></tr>
                <tr><td class="num"></td><td>Feb 3</td><td>Wages</td><td class="num">21</td><td class="num">17.52</td><td class="num">17.52</td><td class="num"></td><td class="num"></td><td class="num"></td></tr>
                <tr><td class="num"></td><td>Feb 7</td><td>Postage stamps</td><td class="num">22</td><td class="num">5.88</td><td class="num"></td><td class="num"></td><td class="num">5.88</td><td class="num"></td></tr>
                <tr><td class="num"></td><td>Feb 10</td><td>Wages</td><td class="num">23</td><td class="num">18.22</td><td class="num">18.22</td><td class="num"></td><td class="num"></td><td class="num"></td></tr>
                <tr><td class="num"></td><td>Feb 14</td><td>Envelopes</td><td class="num">24</td><td class="num">4.56</td><td class="num"></td><td class="num">4.56</td><td class="num"></td><td class="num"></td></tr>
                <tr><td class="num"></td><td>Feb 17</td><td>Wages</td><td class="num">25</td><td class="num">17.68</td><td class="num">17.68</td><td class="num"></td><td class="num"></td><td class="num"></td></tr>
                <tr><td class="num"></td><td>Feb 20</td><td>A Bush (Payable)</td><td class="num">26</td><td class="num">8.32</td><td class="num"></td><td class="num"></td><td class="num"></td><td class="num">8.32</td></tr>
                <tr><td class="num"></td><td>Feb 21</td><td>Stationery</td><td class="num">27</td><td class="num">9.00</td><td class="num"></td><td class="num">9.00</td><td class="num"></td><td class="num"></td></tr>
                <tr><td class="num"></td><td>Feb 24</td><td>Wages</td><td class="num">28</td><td class="num">16.96</td><td class="num">16.96</td><td class="num"></td><td class="num"></td><td class="num"></td></tr>
                <tr class="total-row">
                  <td class="num"></td><td colspan="3">Total Payments</td>
                  <td class="num">98.14</td><td class="num">70.38</td><td class="num">13.56</td><td class="num">5.88</td><td class="num">8.32</td>
                </tr>
                <tr><td class="num"></td><td>Feb 28</td><td>Balance c/d ($100 − $98.14)</td><td class="num"></td><td class="num"><strong>1.86</strong></td><td colspan="4"></td></tr>
                <tr class="total-row"><td class="num">100.00</td><td colspan="3">Total</td><td class="num">100.00</td><td colspan="4"></td></tr>
                <tr class="highlight-row"><td class="num">1.86</td><td>Mar 1</td><td>Balance b/d</td><td colspan="6"></td></tr>
                <tr class="highlight-row"><td class="num">98.14</td><td>Mar 1</td><td>Cash (Imprest restored)</td><td colspan="6"></td></tr>
              </tbody>
            </table>
          </div>
          <p class="my-text"><strong>စစ်ဆေးချက်:</strong> $70.38 + $13.56 + $5.88 + $8.32 = <strong>$98.14</strong> (Total Payments နှင့် ကိုက်ညီပါသည်။)</p>
        </div>
      </div>
    </section>

    <!-- SECTION 5: 15 SHORT QUESTIONS -->
    <section id="quiz" class="card">
      <h2>Short Questions &amp; Answers (လေ့ကျင့်ရန် မေးခွန်းတို ၁၅ ခု)</h2>
      <div id="quiz-container"></div>
    </section>

    <footer>
      ACCA Foundation (Level 2) – Chapter 6: Maintaining Petty Cash • Self-Study Guide
    </footer>
  </div>`;

    // 4. Interactive Logic
    function toggleAccordion(header) {
      header.nextElementSibling.classList.toggle("show");
    }

    const questions = [
      { en: "1. What is Petty Cash used for?", my: "Petty Cash (အသေးသုံးငွေ) ကို မည်သည့်အရာအတွက် အသုံးပြုသနည်း?", ansEn: "To pay for low-value items and small immediate cash expenses (e.g., tea, stamps, taxi fares).", ansMy: "တန်ဖိုးနည်းသော ပစ္စည်းများနှင့် ငွေသားဖြင့် ချက်ချင်းပေးချေရန် လိုအပ်သော အသေးစား အသုံးစရိတ်များအတွက် သုံးသည်။" },
      { en: "2. Should a $105 office printer be paid from Petty Cash?", my: "$105 တန် ရုံးသုံး Printer ကို Petty Cash မှ ပေးချေသင့်သလား?", ansEn: "No. It is a higher-value item and should be paid directly from the bank account.", ansMy: "မပေးသင့်ပါ။ တန်ဖိုးများသော ပစ္စည်းဖြစ်သဖြင့် ဘဏ်အကောင့်မှ တိုက်ရိုက်ပေးချေသင့်သည်။" },
      { en: "3. What is an I.O.U. note?", my: "I.O.U. Note ဆိုတာ ဘာလဲ?", ansEn: "A temporary note placed in the petty cash tin showing who took cash, the date, and the amount.", ansMy: "ငွေသေတ္တာထဲမှ ငွေကြိုထုတ်သွားသူ၊ ရက်စွဲနှင့် ပမာဏကို မှတ်တမ်းတင်ထားသည့် ယာယီစာရွက် ဖြစ်သည်။" },
      { en: "4. What replaces an I.O.U. note after a purchase is made?", my: "ပစ္စည်းဝယ်ပြီးနောက် I.O.U. Note နေရာတွင် မည်သည့်အရာဖြင့် အစားထိုးရသနည်း?", ansEn: "A Petty Cash Voucher with the supporting purchase receipt attached.", ansMy: "ဆိုင်ပြေစာ (Supporting receipt) နှင့် တွဲထားသော Petty Cash Voucher ဖြင့် အစားထိုးရသည်။" },
      { en: "5. What is meant by 'reimbursement' in petty cash?", my: "Petty Cash တွင် Reimbursement ဆိုတာ ဘာလဲ?", ansEn: "Paying back an employee who spent their own money on a small business purchase.", ansMy: "ဝန်ထမ်းက ကိုယ်ပိုင်ငွေ စိုက်ဝယ်လာသည့်အတွက် ပြေစာနှင့်တကွ ငွေသေတ္တာမှ ပြန်ထုတ်ပေးခြင်း ဖြစ်သည်။" },
      { en: "6. In a petty cash voucher, what percentage is always the Net Amount?", my: "Petty Cash Voucher တွင် Net Amount သည် အမြဲတမ်း ရာခိုင်နှုန်း မည်မျှဖြစ်သနည်း?", ansEn: "100% (before sales tax).", ansMy: "100% (Sales tax မပါဝင်မီ မူရင်းတန်ဖိုး) ဖြစ်သည်။" },
      { en: "7. If a purchase costs $18 gross including 20% sales tax, what is the Net Amount?", my: "Sales tax 20% ပါဝင်ပြီး $18 ကျသင့်လျှင် Net Amount မည်မျှနည်း?", ansEn: "$15.00 ($18 × 100/120). Sales tax is $3.00.", ansMy: "$18 × 100/120 = $15.00 ဖြစ်ပြီး Sales tax မှာ $3.00 ဖြစ်သည်။" },
      { en: "8. Why is a petty cash receipt voucher (like Kimmy paying $1 for stamps) highlighted in red?", my: "Petty Cash Receipt Voucher ကို ဘာကြောင့် အနီရောင်ဖြင့် Highlight လုပ်သနည်း?", ansEn: "To clearly distinguish cash coming INTO the tin from cash payments going OUT.", ansMy: "ငွေထွက်သွားခြင်းမဟုတ်ဘဲ ငွေသေတ္တာထဲသို့ ငွေဝင်လာခြင်း (Receipt) ဖြစ်ကြောင်း ရှင်းရှင်းလင်းလင်း သိသာစေရန် ဖြစ်သည်။" },
      { en: "9. What is the Imprest System (Cash Float)?", my: "Imprest System (Cash Float) ဆိုတာ ဘာလဲ?", ansEn: "Keeping a fixed cash float and topping up exactly the net amount spent to restore the float.", ansMy: "ပုံသေငွေပမာဏ (Fixed Float) ထားရှိပြီး ကာလကုန်လျှင် သုံးလိုက်သမျှကို ပြန်ဖြည့်ကာ မူလ Float ပမာဏအတိုင်း ပြန်ညှိသည့်စနစ် ဖြစ်သည်။" },
      { en: "10. Write the formula for the Imprest Amount.", my: "Imprest Amount ရှာသည့် ဖော်မြူလာကို ရေးပါ။", ansEn: "Cash in tin + IOUs + Payment Vouchers − Receipt Vouchers.", ansMy: "Cash in tin + IOUs + Payment Vouchers − Receipt Vouchers ဖြစ်သည်။" },
      { en: "11. Write the formula for the Top-up Amount under the imprest system.", my: "Top-up Amount (ပြန်ဖြည့်ငွေ) ရှာသည့် ဖော်မြူလာကို ရေးပါ။", ansEn: "Payment Vouchers + IOUs − Receipt Vouchers.", ansMy: "Payment Vouchers + IOUs − Receipt Vouchers ဖြစ်သည်။" },
      { en: "12. What is a Non-Imprest System?", my: "Non-Imprest System ဆိုတာ ဘာလဲ?", ansEn: "Replenishing petty cash without restoring it to a fixed float (e.g., adding a fixed $30 each week regardless of spend).", ansMy: "မူလပုံသေ Float အတိုင်း ပြန်မညှိဘဲ သုံးငွေထက် ပိုဖြည့်ခြင်း (သို့) ပုံသေပမာဏတစ်ခုသာ ထည့်ပေးခြင်း ဖြစ်သည်။" },
      { en: "13. Cash in tin = $50, Vouchers = $150. What is the imprest amount?", my: "ကျန်ငွေ $50 နှင့် ဘောက်ချာ $150 ရှိလျှင် Imprest မည်မျှနည်း?", ansEn: "$200 ($50 + $150).", ansMy: "$50 + $150 = $200 ဖြစ်သည်။" },
      { en: "14. Imprest = $500, IOUs = $5, Payment vouchers = $400, Receipt vouchers = $60. What is the cash in the tin?", my: "Imprest $500, IOUs $5, Payments $400, Receipts $60 ရှိလျှင် ကျန်ငွေ မည်မျှနည်း?", ansEn: "$155 ($500 − $5 − $400 + $60).", ansMy: "$500 − $5 − $400 + $60 = $155 ဖြစ်သည်။" },
      { en: "15. In M Leighton's Petty Cash Book (Q1), which analysis column is used for paying A Bush (a payable)?", my: "M Leighton ပုစ္ဆာတွင် A Bush (Payable) ကို ပေးငွေ $8.32 အား မည်သည့်ကော်လံတွင် ထည့်ရသနည်း?", ansEn: "The Sundry column (since it does not fit Wages, Stationery, or Postage).", ansMy: "Wages, Stationery, Postage ထဲတွင် မပါဝင်သောကြောင့် Sundry ကော်လံထဲသို့ ထည့်ရသည်။" }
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
    document.addEventListener('DOMContentLoaded', initAccaPettyCash);
  } else {
    initAccaPettyCash();
  }
})();
