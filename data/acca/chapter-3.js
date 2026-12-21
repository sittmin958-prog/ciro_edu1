/**
 * ACCA Level 2 – Cash Book (မြန်မာဘာသာ အသေးစိတ် ရှင်းလင်းချက်)
 * Converted from gemini-code-1797838889420.html to a standalone .js file.
 *
 * Usage in any HTML page:
 *   <script src="acca_level_2_cash_book_myanmar.js"></script>
 */
(function () {
  function initAccaCashBookMyanmar() {
    // 1. Set Document Title
    document.title = 'ACCA Level 2 – Cash Book (မြန်မာဘာသာ အသေးစိတ် ရှင်းလင်းချက်)';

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
      background: linear-gradient(135deg, #eef5f0 0%, #edf3f9 100%);
      border: 1px solid var(--border-soft);
      border-radius: var(--radius);
      padding: 36px 28px;
      text-align: center;
      margin-bottom: 24px;
      box-shadow: var(--shadow);
    }

    header h1 {
      font-size: 2rem;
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
      padding: 8px 16px;
      border-radius: 999px;
      font-size: 0.9rem;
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
      font-size: 1.45rem;
      color: var(--accent-green);
      border-bottom: 2px solid var(--bg-soft-green);
      padding-bottom: 8px;
      margin-bottom: 18px;
    }

    h3 {
      font-size: 1.15rem;
      color: var(--accent-blue);
      margin: 20px 0 10px;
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

    .mini-card h4 {
      color: var(--accent-blue);
      margin-bottom: 6px;
    }

    .table-wrap {
      overflow-x: auto;
      margin: 16px 0;
    }

    table {
      width: 100%;
      border-collapse: collapse;
      font-size: 0.92rem;
    }

    th, td {
      border: 1px solid var(--border-soft);
      padding: 9px 11px;
      text-align: left;
    }

    th {
      background: var(--bg-soft-blue);
      color: var(--accent-blue);
      font-weight: 600;
    }

    td.num, th.num {
      text-align: right;
      white-space: nowrap;
    }

    tr.total-row td {
      font-weight: 700;
      background: var(--bg-soft-green);
    }

    .dr-cr-header {
      text-align: center;
      font-weight: 700;
      background: #e8f1eb;
      color: var(--accent-green);
    }

    /* Interactive Question Cards */
    .quiz-item {
      border: 1px solid var(--border-soft);
      border-radius: 10px;
      padding: 16px;
      margin-bottom: 14px;
      background: #fcfcfb;
    }

    .quiz-q {
      font-weight: 600;
      margin-bottom: 6px;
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
      transition: background 0.2s ease;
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

    .practice-accordion {
      border: 1px solid var(--border-soft);
      border-radius: 10px;
      margin-bottom: 14px;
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

    .practice-body {
      padding: 16px 18px;
      display: none;
      background: #ffffff;
    }

    .practice-body.show {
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
      <h1>ACCA Level 2 (Foundation) – Cash Book</h1>
      <p>အင်္ဂလိပ်-မြန်မာ ဘာသာပြန်နှင့် ကိုယ်တိုင်ဖတ်ရုံဖြင့် နားလည်စေမည့် အသေးစိတ် သင်ခန်းစာ</p>
      <nav class="toc">
        <a href="#intro">1. Cash Book ဆိုတာဘာလဲ</a>
        <a href="#discounts">2. Discounts (လျှော့ဈေးများ)</a>
        <a href="#payments">3. Method of Payment</a>
        <a href="#columns">4. Two &amp; Three Column Cash Book</a>
        <a href="#examples">5. Worked Examples (Q1, Q3, Q4, Q5)</a>
        <a href="#quiz">6. Short Questions (15 ခု)</a>
      </nav>
    </header>

    <!-- SECTION 1: CASH BOOK INTRO -->
    <section id="intro" class="card">
      <h2>1. Cash Book (ငွေသားနှင့် ဘဏ်စာရင်းစာအုပ်)</h2>

      <div class="bilingual-box">
        <div class="en-text">"Book of prime entry for recording receipts into and payments from the business bank account. May also include the ledger account for cash and bank."</div>
        <div class="my-text">လုပ်ငန်း၏ ဘဏ်အကောင့်ထဲသို့ ဝင်ငွေ (receipts) နှင့် ဘဏ်အကောင့်မှ ထွက်ငွေ (payments) များကို ပထမဆုံး စတင်မှတ်တမ်းတင်သည့် မူလစာရင်းစာအုပ် (Book of prime entry) ဖြစ်သည်။ ထို့အပြင် ငွေသား (Cash) နှင့် ဘဏ် (Bank) တို့၏ Ledger Account အဖြစ်လည်း တစ်ပါတည်း ပါဝင်နိုင်သည်။</div>
      </div>

      <div class="explain-box">
        <strong>ကိုယ်တိုင်နားလည်အောင် ရှင်းလင်းချက်:</strong>
        <p>စာရင်းကိုင်ပညာမှာ <strong>Cash Book</strong> ကို "နှစ်မျိုးသုံး စာအုပ်" လို့ မှတ်ထားလို့ရပါတယ်။ ငွေသားအဝင်အထွက်နဲ့ ဘဏ်အဝင်အထွက်တွေကို နေ့စဉ် ပထမဆုံး ရေးမှတ်တဲ့ စာအုပ် (Day Book / Book of Prime Entry) လည်း ဖြစ်သလို၊ T-Account သဘောမျိုး <strong>Debit (ဘယ်ဘက် - ငွေဝင်)</strong> နဲ့ <strong>Credit (ညာဘက် - ငွေထွက်)</strong> ခွဲထားတဲ့အတွက် <strong>Ledger Account</strong> လည်း ဖြစ်ပါတယ်။</p>
        <ul style="margin-left: 20px; margin-top: 8px;">
          <li><strong>Debit (Dr) ဘက်:</strong> လုပ်ငန်းထဲသို့ ငွေသား သို့မဟုတ် ဘဏ်ငွေ <em>ဝင်လာလျှင်</em> ရေးသည်။ (ဥပမာ - ပစ္စည်းရောင်းရငွေ၊ ဖောက်သည်ထံမှ အကြွေးရငွေ)</li>
          <li><strong>Credit (Cr) ဘက်:</strong> လုပ်ငန်းထဲမှ ငွေသား သို့မဟုတ် ဘဏ်ငွေ <em>ထွက်သွားလျှင်</em> ရေးသည်။ (ဥပမာ - ကုန်ပစ္စည်းဝယ်ငွေ၊ လစာပေးငွေ၊ မီတာခပေးငွေ)</li>
        </ul>
      </div>
    </section>

    <!-- SECTION 2: DISCOUNTS -->
    <section id="discounts" class="card">
      <h2>2. Type of Discount (လျှော့ဈေး အမျိုးအစားများ)</h2>
      <p class="my-text">လုပ်ငန်းတစ်ခုမှာ လျှော့ဈေး (Discount) ကို အဓိကအားဖြင့် <strong>Trade Discount</strong> နဲ့ <strong>Cash Discount</strong> ဆိုပြီး (၂) မျိုး ခွဲထားပါတယ်။</p>

      <div class="grid-2">
        <div class="mini-card">
          <h4>Trade Discount (ကုန်သွယ်မှု လျှော့ဈေး)</h4>
          <p class="en-text">"It is a reduction from list price. Trade discount will not appear in the ledger."</p>
          <p class="my-text">မူရင်းစာရင်းပေါက်ဈေး (List price) မှ တိုက်ရိုက်လျှော့ချပေးခြင်း ဖြစ်သည်။ <strong>Ledger (စာရင်းစာအုပ်) ထဲတွင် သီးခြား လုံးဝထည့်မရေးပါ။</strong></p>
        </div>
        <div class="mini-card">
          <h4>Cash Discount (ငွေသား / အချိန်မီပေးချေမှု လျှော့ဈေး)</h4>
          <p class="en-text">"An optional reduction in the amount of money payable by a customer. Also called 'settlement discount' or 'prompt payment discount'."</p>
          <p class="my-text">ဖောက်သည်က ငွေပေးချေရမည့် ပမာဏထဲမှ စောစီးစွာ ပေးချေသည့်အတွက် ရွေးချယ်ခွင့်အနေဖြင့် လျှော့ပေးသောငွေ ဖြစ်သည်။ <strong>Ledger ထဲတွင် မှတ်တမ်းတင်ရပါသည်။</strong></p>
        </div>
      </div>

      <div class="bilingual-box">
        <div class="en-text">Discount Allowed: "A deduction from the amount due given to customer."</div>
        <div class="my-text"><strong>Discount Allowed (ပေးလိုက်ရသော လျှော့ဈေး):</strong> မိမိ၏ ဖောက်သည် (Customer) ထံသို့ ရရန်ရှိငွေမှ လျှော့ပေးလိုက်ခြင်း ဖြစ်သည်။ (လုပ်ငန်းအတွက် <strong>Expense / စရိတ်</strong> ဖြစ်သောကြောင့် Cash Book ၏ <strong>Debit ဘက်</strong> Discount ကော်လံတွင် ရေးသည်။)</div>
      </div>

      <div class="bilingual-box">
        <div class="en-text">Discount Received: "A deduction from the amount due given to a business by a supplier."</div>
        <div class="my-text"><strong>Discount Received (ရရှိသော လျှော့ဈေး):</strong> ကုန်ပစ္စည်းတင်သွင်းသူ (Supplier) က မိမိလုပ်ငန်းအပေါ် ပေးရန်ရှိငွေမှ လျှော့ပေးလိုက်ခြင်း ဖြစ်သည်။ (လုပ်ငန်းအတွက် <strong>Income / ဝင်ငွေ</strong> ဖြစ်သောကြောင့် Cash Book ၏ <strong>Credit ဘက်</strong> Discount ကော်လံတွင် ရေးသည်။)</div>
      </div>

      <div class="tip-box">
        <strong>အရေးကြီးသော စည်းမျဉ်း (Calculation Rule):</strong>
        Trade discount ရော Cash discount ရော နှစ်မျိုးလုံးပါလာလျှင် <strong>Trade discount ကို အရင်နှုတ်ပါ။</strong> ကျန်တဲ့ ပမာဏ (Net amount) အပေါ်မှာမှ <strong>Cash discount</strong> ကို တွက်ရပါမယ်။
      </div>
    </section>

    <!-- SECTION 3: METHOD OF PAYMENT -->
    <section id="payments" class="card">
      <h2>3. Method of Payment (ငွေပေးချေမှု နည်းလမ်းများ)</h2>

      <h3>Cash &amp; Cheques (ငွေသား နှင့် ချက်လက်မှတ်များ)</h3>
      <div class="bilingual-box">
        <p><strong>Cash (ငွေသား):</strong> Notes and coins (ငွေစက္ကူများနှင့် အကြွေစေ့များ)</p>
        <p style="margin-top: 6px;"><strong>Cheque (ချက်လက်မှတ်) အမျိုးအစားများ:</strong></p>
        <ul style="margin-left: 20px;">
          <li><strong>Bearer Cheque:</strong> ချက်လက်မှတ်ကိုင်ဆောင်လာသူ မည်သူမဆို ဘဏ်မှာ ငွေသားထုတ်ယူနိုင်သော ချက်။</li>
          <li><strong>Order Cheque:</strong> ချက်လက်မှတ်ပေါ်တွင် နာမည်ရေးထားသူ (သို့မဟုတ်) ထိုသူလွှဲပြောင်းပေးသူသာ ထုတ်ယူနိုင်သော ချက်။</li>
          <li><strong>Crossed Cheque:</strong> ချက်လက်မှတ်ထိပ်တွင် မျဉ်းပြိုင် (၂) ကြောင်း တားထားပြီး ငွေသားတိုက်ရိုက်မထုတ်ဘဲ ဘဏ်အကောင့်ထဲသို့သာ လွှဲဝင်စေသော ချက် (လုံခြုံမှုရှိသည်)။</li>
          <li><strong>Account Payee's Cheque:</strong> "A/C Payee only" ဟု ရေးထားပြီး သတ်မှတ်ထားသော လက်ခံသူ၏ ဘဏ်အကောင့်ထဲသို့သာ တိုက်ရိုက်ထည့်သွင်းရမည့် အလုံခြုံဆုံးချက်။</li>
        </ul>
      </div>

      <h3>Cards (ကတ်ဖြင့် ငွေပေးချေမှုများ)</h3>
      <div class="grid-2">
        <div class="mini-card">
          <h4>Credit Card (အကြွေးဝယ်ကတ်)</h4>
          <p class="en-text">Makes payment to a retailer from an agreed credit facility. Settled later by cardholder.</p>
          <p class="my-text">ဘဏ်နှင့် သဘောတူထားသော အကြွေးပမာဏဖြင့် အရင်ပေးချေပြီး၊ နောက်မှ ကတ်ကိုင်ဆောင်သူက Credit Card ကုမ္ပဏီသို့ ပြန်ဆပ်ရသောကတ်။ (အကုန်မဆပ်လျှင် အတိုးတက်သည်။)</p>
        </div>
        <div class="mini-card">
          <h4>Debit Card (ဒက်ဘစ်ကတ် / ATM ကတ်)</h4>
          <p class="en-text">Instant payment from a customer's bank account electronically.</p>
          <p class="my-text">ဝယ်ယူသည့်အချိန်တွင် ဖောက်သည်၏ ဘဏ်အကောင့်ထဲမှ လက်လီရောင်းသူထံသို့ အီလက်ထရွန်းနစ်နည်းဖြင့် <strong>ချက်ချင်း</strong> ငွေဖြတ်တောက်ပေးချေသောကတ်။</p>
        </div>
        <div class="mini-card">
          <h4>Cheque Guarantee Card</h4>
          <p class="en-text">Bank guarantees payment of cheque up to card limit (signed in presence of payee).</p>
          <p class="my-text">သတ်မှတ်ထားသော ပမာဏအထိ ချက်လက်မှတ်ငွေပေးချေမှုကို ဘဏ်က အာမခံပေးသောကတ်။ (ငွေလက်ခံသူရှေ့တွင် လက်မှတ်ထိုးရမည်။)</p>
        </div>
        <div class="mini-card">
          <h4>Charge Card</h4>
          <p class="en-text">Similar to a credit card, however, the balance must be paid in full every month.</p>
          <p class="my-text">Credit card နှင့် တူသော်လည်း၊ လစဉ်ကျသင့်ငွေ <strong>အားလုံး (အပြည့်အဝ)</strong> ကို လကုန်တိုင်း မဖြစ်မနေ ပြန်ဆပ်ရသောကတ်။</p>
        </div>
      </div>
    </section>

    <!-- SECTION 4: TWO & THREE COLUMN CASH BOOK -->
    <section id="columns" class="card">
      <h2>4. Two Column vs Three Column Cash Book &amp; Contra Entry</h2>
      <div class="grid-2">
        <div class="mini-card">
          <h4>Two Column Cash Book (၂ ကော်လံ)</h4>
          <p class="my-text">Debit ဘက်နှင့် Credit ဘက် တစ်ဖက်စီတွင် <strong>Cash</strong> နှင့် <strong>Bank</strong> ကော်လံ (၂) ခုစီ ပါဝင်သည်။</p>
        </div>
        <div class="mini-card">
          <h4>Three Column Cash Book (၃ ကော်လံ)</h4>
          <p class="my-text">Cash နှင့် Bank အပြင် <strong>Discount</strong> ကော်လံ တစ်ခု ထပ်ပေါင်းထည့်ထားသည်။ (Debit ဘက် = <em>Discount Allowed</em>, Credit ဘက် = <em>Discount Received</em>)</p>
        </div>
      </div>

      <div class="explain-box">
        <strong>Contra Entry ("C") ဆိုတာဘာလဲ? (အလွန်အရေးကြီးပါသည်)</strong>
        <p>လုပ်ငန်းရဲ့ ကိုယ်ပိုင်ငွေကို <strong>Cash</strong> ကနေ <strong>Bank</strong> ထဲထည့်တာ (သို့မဟုတ်) <strong>Bank</strong> ကနေ <strong>Cash</strong> အဖြစ် ပြန်ထုတ်တာကို Contra Entry လို့ ခေါ်ပါတယ်။ ဘာလို့လဲဆိုတော့ နှစ်ဖက်လုံးက Cash Book ထဲမှာပဲ ရှိနေလို့ပါ။</p>
        <ul style="margin-left: 20px; margin-top: 6px;">
          <li><strong>"Paid cash into bank $80" (ငွေသားကို ဘဏ်ထဲထည့်ခြင်း):</strong> Dr Bank $80 / Cr Cash $80</li>
          <li><strong>"Drew/Withdrew cash from bank for office cash $40" (ဘဏ်မှ ရုံးသုံးငွေသားထုတ်ခြင်း):</strong> Dr Cash $40 / Cr Bank $40</li>
        </ul>
      </div>

      <h3>Cash Receipts Book &amp; Cash Payments Book</h3>
      <p class="my-text">အရောင်းအဝယ်များသော လုပ်ငန်းကြီးများတွင် Cash Book တစ်အုပ်တည်းအစား <strong>Cash Receipts Book (ငွေဝင်စာအုပ်)</strong> နှင့် <strong>Cash Payments Book (ငွေထွက်စာအုပ်)</strong> ဆိုပြီး နှစ်အုပ်ခွဲထားလေ့ရှိသည်။ (PDF ပါ Q8, Q9, Q10 တို့တွင် လေ့ကျင့်နိုင်ပါသည်။)</p>
    </section>

    <!-- SECTION 5: WORKED EXAMPLES -->
    <section id="examples" class="card">
      <h2>5. PDF ပါ မေးခွန်းများနှင့် အသေးစိတ် တွက်ချက်ပြသမှု (Worked Examples)</h2>
      <p class="my-text">အောက်ပါ ခေါင်းစဉ်များကို နှိပ်၍ အဖြေနှင့် မြန်မာဘာသာ ရှင်းလင်းချက်များကို ကြည့်ရှုပါ။</p>

      <!-- Question 3 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (3) – Trade Discount &amp; Cash Discount တွက်နည်း</span>
          <span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <p class="my-text"><strong>မေးခွန်းအနှစ်ချုပ်:</strong> Ginger သည် Supplier ၃ ဦးထံမှ ကုန်ပစ္စည်းများ ဝယ်ယူခဲ့သည်။</p>
          <ul style="margin-left: 20px; margin-bottom: 12px;">
            <li><strong>Scary ($400):</strong> 5% trade discount → $400 × 5% = <strong>$20</strong></li>
            <li><strong>Posh ($700):</strong> ပထမ $100 မပါဘဲ ပိုသောငွေ ($700 − $100 = $600) အပေါ် 7% trade discount → $600 × 7% = <strong>$42</strong></li>
            <li><strong>Sporty ($350 cash &amp; $700 credit):</strong>
              <br/>- $350 လက်ငင်းပေးချေသဖြင့် 10% cash discount → $350 × 10% = <strong>$35</strong>
              <br/>- $700 သည် 3.1.X7 တွင်ဝယ်ပြီး 14.1.X7 (၁၁ ရက်အကြာ / ရက် ၃၀ အတွင်း) ပေးချေသဖြင့် 5% cash discount → $700 × 5% = <strong>$35</strong>
            </li>
          </ul>
          <div class="bilingual-box">
            <strong>အဖြေ (Answer):</strong><br/>
            Total Trade Discount = $20 + $42 = <strong>$62</strong><br/>
            Total Cash Discount = $35 + $35 = <strong>$70</strong><br/>
            Total Discounts Received = $62 + $70 = <strong>$132</strong>
          </div>
        </div>
      </div>

      <!-- Question 4 -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (4) – Pay Quick ($22,000 List Price)</span>
          <span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <p class="my-text">List price = $22,000 | Trade discount = 10% | Cash discount = 2% (ရက် ၂၀ အတွင်း ပေးလျှင်)</p>
          <ol style="margin-left: 20px; margin-top: 8px;">
            <li><strong>(a) ရက် ၂၀ ကျော်မှ ပေးလျှင် (Trade discount သာရမည်):</strong><br/>
              Trade discount = $22,000 × 10% = $2,200<br/>
              Amount to pay = $22,000 − $2,200 = <strong>$19,800</strong>
            </li>
            <li style="margin-top: 8px;"><strong>(b) ရက် ၂၀ အတွင်း ပေးလျှင် (Cash discount ပါ ထပ်ရမည်):</strong><br/>
              Net price after trade discount = $19,800<br/>
              Cash discount = $19,800 × 2% = $396<br/>
              Amount to pay = $19,800 − $396 = <strong>$19,404</strong>
            </li>
          </ol>
        </div>
      </div>

      <!-- Question 1 Full Two Column Cash Book -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (1) – Two Column Cash Book (July) အဖြေဇယား</span>
          <span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <p class="my-text">ဇူလိုင်လ ၂၊ ၉၊ ၂၀၊ ၃၁ တို့သည် ငွေသားနှင့် ဘဏ်အကြား အပြန်အလှန်လွှဲပြောင်းခြင်း <strong>Contra Entry ("C")</strong> များ ဖြစ်သည်။</p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr>
                  <th colspan="4" class="dr-cr-header">Debit (ငွေဝင် - Receipts)</th>
                  <th colspan="4" class="dr-cr-header">Credit (ငွေထွက် - Payments)</th>
                </tr>
                <tr>
                  <th>Date</th>
                  <th>Details</th>
                  <th class="num">Cash ($)</th>
                  <th class="num">Bank ($)</th>
                  <th>Date</th>
                  <th>Details</th>
                  <th class="num">Cash ($)</th>
                  <th class="num">Bank ($)</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>Jul 1</td><td>Balance b/d</td><td class="num">5</td><td class="num">800</td><td>Jul 2</td><td>Cash (C)</td><td class="num">—</td><td class="num">40</td></tr>
                <tr><td>Jul 2</td><td>Bank (C)</td><td class="num">40</td><td class="num">—</td><td>Jul 3</td><td>Sundry expenses</td><td class="num">3</td><td class="num">—</td></tr>
                <tr><td>Jul 8</td><td>Sales</td><td class="num">86</td><td class="num">—</td><td>Jul 4</td><td>Purchases</td><td class="num">—</td><td class="num">190</td></tr>
                <tr><td>Jul 9</td><td>Cash (C)</td><td class="num">—</td><td class="num">80</td><td>Jul 9</td><td>Bank (C)</td><td class="num">80</td><td class="num">—</td></tr>
                <tr><td>Jul 12</td><td>P. Lewes</td><td class="num">—</td><td class="num">26</td><td>Jul 17</td><td>Purchases</td><td class="num">18</td><td class="num">—</td></tr>
                <tr><td>Jul 19</td><td>Sales</td><td class="num">178</td><td class="num">—</td><td>Jul 20</td><td>Bank (C)</td><td class="num">120</td><td class="num">—</td></tr>
                <tr><td>Jul 20</td><td>Cash (C)</td><td class="num">—</td><td class="num">120</td><td>Jul 24</td><td>M. Newhaven</td><td class="num">—</td><td class="num">250</td></tr>
                <tr><td>Jul 31</td><td>Bank (C)</td><td class="num">15</td><td class="num">—</td><td>Jul 27</td><td>Stationery</td><td class="num">1</td><td class="num">—</td></tr>
                <tr><td></td><td></td><td class="num"></td><td class="num"></td><td>Jul 31</td><td>Cash (C)</td><td class="num">—</td><td class="num">15</td></tr>
                <tr><td></td><td></td><td class="num"></td><td class="num"></td><td>Jul 31</td><td><strong>Balance c/d</strong></td><td class="num"><strong>102</strong></td><td class="num"><strong>531</strong></td></tr>
                <tr class="total-row">
                  <td colspan="2">Total</td>
                  <td class="num">324</td>
                  <td class="num">1,026</td>
                  <td colspan="2">Total</td>
                  <td class="num">324</td>
                  <td class="num">1,026</td>
                </tr>
                <tr><td>Aug 1</td><td>Balance b/d</td><td class="num">102</td><td class="num">531</td><td colspan="4"></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <!-- Question 5 Tip -->
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>Question (5) – Three Column Cash Book &amp; Bank Overdraft သတိပြုရန်</span>
          <span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body">
          <p class="my-text"><strong>အရေးကြီးချက်:</strong> Oct 1 တွင် <strong>Bank Overdraft ($1,692)</strong> ရှိသောကြောင့် ဘဏ်လက်ကျန် Balance b/d ကို <strong>Credit ဘက်</strong> Bank ကော်လံတွင် $1,692 ရေးရပါမည်။ (Cash $68 ကိုမူ Debit ဘက်တွင် ပုံမှန်ရေးပါ။)</p>
          <ul style="margin-left: 20px; margin-top: 8px;">
            <li><strong>Discount Allowed (Debit ဘက် Discount ကော်လံ):</strong> Oct 2 ($168 − $160 = $8) + Oct 26 ($720 − $704 = $16) = <strong>Total $24</strong></li>
            <li><strong>Discount Received (Credit ဘက် Discount ကော်လံ):</strong> Oct 16 ($90 − $86 = $4) + Oct 30 ($260 − $254 = $6) = <strong>Total $10</strong></li>
          </ul>
          <p class="my-text" style="margin-top: 8px;"><strong>Oct 31 Closing Balance (c/d):</strong><br/>
            - Cash Balance b/d (Nov 1, Debit): $68 + $150 + $1,120 − ($35 + $35 + $40) = <strong>$1,228</strong><br/>
            - Bank Overdraft Balance b/d (Nov 1, Credit): ($1,692 + $75 + $86 + $150 + $254 + $167) − ($160 + $2,086 + $704) = <strong>$526 (Overdraft? ပြန်စစ်ရန်: Dr = 2,950, Cr = 2,424 → Debit Balance $526!)</strong>
          </p>
        </div>
      </div>
    </section>

    <!-- SECTION 6: 15 SHORT QUESTIONS -->
    <section id="quiz" class="card">
      <h2>6. Short Questions &amp; Answers (လေ့ကျင့်ရန် မေးခွန်းတို ၁၅ ခု)</h2>
      <p class="my-text">မေးခွန်းတစ်ခုချင်းစီကို ကိုယ်တိုင်စဉ်းစားပြီးမှ "အဖြေနှင့် ရှင်းလင်းချက် ကြည့်ရန်" ခလုတ်ကို နှိပ်ပါ။</p>

      <div id="quiz-container"></div>
    </section>

    <footer>
      ACCA Foundation (Level 2) – Cash Book Self-Study Guide • Made for easy reading in Myanmar &amp; English
    </footer>
  </div>`;

    // 4. Interactive Logic
    function toggleAccordion(header) {
      const body = header.nextElementSibling;
      body.classList.toggle("show");
    }

    const questions = [
      {
        en: "1. What is a Cash Book?",
        my: "Cash Book ဆိုတာ ဘာလဲ?",
        ansEn: "It is a book of prime entry for recording receipts into and payments from the business cash/bank account, and it can also act as the ledger account.",
        ansMy: "လုပ်ငန်း၏ ငွေသားနှင့် ဘဏ်အဝင်အထွက်များကို ပထမဆုံးမှတ်တမ်းတင်သည့် မူလစာရင်းစာအုပ် (Book of prime entry) ဖြစ်ပြီး Ledger account အဖြစ်လည်း အသုံးပြုနိုင်သည်။"
      },
      {
        en: "2. Which discount does NOT appear in the ledger accounts?",
        my: "မည်သည့် discount အမျိုးအစားကို Ledger စာရင်းထဲတွင် ထည့်မရေးရသနည်း?",
        ansEn: "Trade discount.",
        ansMy: "Trade discount (ကုန်သွယ်မှုလျှော့ဈေး) ကို List price မှ တိုက်ရိုက်နှုတ်ပြီး Net amount ကိုသာ ရေးရသောကြောင့် Ledger ထဲတွင် သီးခြားထည့်မရေးပါ။"
      },
      {
        en: "3. What are two other names for a Cash Discount?",
        my: "Cash Discount ကို အခြားမည်သည့် နာမည် (၂) မျိုးဖြင့်လည်း ခေါ်သနည်း?",
        ansEn: "Settlement discount or prompt payment discount.",
        ansMy: "Settlement discount သို့မဟုတ် prompt payment discount (အချိန်မီငွေပေးချေမှု လျှော့ဈေး) ဟုခေါ်သည်။"
      },
      {
        en: "4. On which side of the Three Column Cash Book is 'Discount Allowed' recorded?",
        my: "Discount Allowed ကို Three Column Cash Book ၏ မည်သည့်ဘက်တွင် ရေးသနည်း?",
        ansEn: "Debit (Dr) side, inside the Discount column.",
        ansMy: "Debit (ဘယ်ဘက်) ငွေဝင်ခြမ်း၏ Discount ကော်လံတွင် ရေးသည်။ (ဖောက်သည်ထံမှ ငွေရရှိချိန်တွင် ပေးလိုက်ရသော စရိတ်ဖြစ်သောကြောင့်ဖြစ်သည်။)"
      },
      {
        en: "5. What is 'Discount Received'?",
        my: "Discount Received ဆိုတာ ဘာလဲ?",
        ansEn: "A deduction from the amount due given to a business by a supplier.",
        ansMy: "ကုန်ပစ္စည်းတင်သွင်းသူ (Supplier) က မိမိလုပ်ငန်းအား ပေးရန်ရှိငွေမှ လျှော့ပေးလိုက်သောငွေ (ဝင်ငွေ) ဖြစ်သည်။"
      },
      {
        en: "6. If a supplier offers both a trade discount and a cash discount, which one is calculated first?",
        my: "Trade discount ရော Cash discount ရော ပေးလျှင် မည်သည့်တစ်ခုကို အရင်တွက်ရသနည်း?",
        ansEn: "Trade discount is deducted first; cash discount is calculated on the remaining net amount.",
        ansMy: "Trade discount ကို အရင်နှုတ်ပြီး ကျန်သောပမာဏ (Net amount) အပေါ်တွင်မှ Cash discount ကို တွက်ရသည်။"
      },
      {
        en: "7. What is the main difference between a Credit Card and a Charge Card?",
        my: "Credit Card နှင့် Charge Card တို့၏ အဓိကကွာခြားချက်က ဘာလဲ?",
        ansEn: "A Charge Card balance must be paid in full every month, whereas a Credit Card allows you to carry a balance over time.",
        ansMy: "Charge Card သည် လကုန်တိုင်း ကျသင့်ငွေအားလုံးကို အပြည့်အဝပြန်ဆပ်ရပြီး၊ Credit Card သည် အနည်းဆုံးပေးရန်သတ်မှတ်ငွေဆပ်ပြီး ကျန်ငွေကို နောက်လသို့ ရွှေ့ဆိုင်းနိုင်သည်။"
      },
      {
        en: "8. How does a Debit Card work?",
        my: "Debit Card က မည်သို့ အလုပ်လုပ်သနည်း?",
        ansEn: "It allows instant electronic payment directly from a customer's bank account to the retailer.",
        ansMy: "ဝယ်ယူသည့်အချိန်တွင် ဖောက်သည်၏ ဘဏ်အကောင့်ထဲမှ ရောင်းသူထံသို့ အီလက်ထရွန်းနစ်နည်းဖြင့် ချက်ချင်းငွေဖြတ်တောက်ပေးချေသည်။"
      },
      {
        en: "9. What does a Cheque Guarantee Card do?",
        my: "Cheque Guarantee Card ၏ အဓိကလုပ်ဆောင်ချက်က ဘာလဲ?",
        ansEn: "The bank guarantees payment of the cheque up to the card limit (if signed in the presence of the payee).",
        ansMy: "ငွေလက်ခံသူရှေ့တွင် လက်မှတ်ထိုးပါက ကတ်ပေါ်ရှိ သတ်မှတ်ပမာဏအထိ ချက်လက်မှတ်ငွေကို ဘဏ်က အာမခံပေးသည်။"
      },
      {
        en: "10. What is a 'Contra Entry' in a Cash Book?",
        my: "Cash Book တွင် Contra Entry ဆိုတာ ဘာလဲ?",
        ansEn: "A transaction affecting both Cash and Bank accounts within the Cash Book (e.g. paying cash into bank or withdrawing cash from bank for office use).",
        ansMy: "Cash Book ထဲရှိ Cash နှင့် Bank အကောင့် (၂) ခုလုံးကို တစ်ပြိုင်နက် သက်ရောက်သော ငွေလွှဲပြောင်းမှု (ဥပမာ - ငွေသားကို ဘဏ်ထဲထည့်ခြင်း / ဘဏ်မှ ရုံးသုံးငွေသားထုတ်ခြင်း) ဖြစ်သည်။"
      },
      {
        en: "11. On which side is an opening Bank Overdraft recorded in the Cash Book?",
        my: "စဖွင့်ချိန် Bank Overdraft (ဘဏ်အပိုထုတ်ငွေ) ကို မည်သည့်ဘက်တွင် ရေးသနည်း?",
        ansEn: "On the Credit (Cr) side in the Bank column.",
        ansMy: "Credit (ညာဘက်) Bank ကော်လံတွင် Balance b/d အဖြစ် ရေးသည်။ (ပေးရန်ရှိ အကြွေး Liability ဖြစ်သောကြောင့်ဖြစ်သည်။)"
      },
      {
        en: "12. Which columns are included in a Two Column Cash Book?",
        my: "Two Column Cash Book တွင် မည်သည့်ကော်လံ (၂) ခု ပါဝင်သနည်း?",
        ansEn: "Cash column and Bank column (on both Debit and Credit sides).",
        ansMy: "Debit နှင့် Credit တစ်ဖက်စီတွင် Cash ကော်လံနှင့် Bank ကော်လံတို့ ပါဝင်သည်။"
      },
      {
        en: "13. Which columns are added to turn a Two Column Cash Book into a Three Column Cash Book?",
        my: "Three Column Cash Book ဖြစ်ရန် မည်သည့်ကော်လံကို ထပ်ထည့်သနည်း?",
        ansEn: "The Discount column (Discount Allowed on Dr side, Discount Received on Cr side).",
        ansMy: "Discount ကော်လံကို ထပ်ထည့်သည်။ (Debit ဘက်တွင် Discount Allowed၊ Credit ဘက်တွင် Discount Received ဖြစ်သည်။)"
      },
      {
        en: "14. A business buys goods with a list price of $1,000, less 10% trade discount. How much is recorded in the Cash Book if paid immediately with no cash discount?",
        my: "List price $1,000 ရှိကုန်ပစ္စည်းကို 10% trade discount ဖြင့် လက်ငင်းဝယ်လျှင် Cash Book တွင် မည်မျှရေးသနည်း?",
        ansEn: "$900 (Credit side, because $1,000 − $100 trade discount = $900).",
        ansMy: "$900 ကို Credit ဘက်တွင် ရေးသည်။ (Trade discount $100 ကို နှုတ်ပြီး ကျန်ငွေသာ ရေးရမည်။)"
      },
      {
        en: "15. Is a 'crossed cheque' safer than a 'bearer cheque'?",
        my: "Crossed cheque သည် Bearer cheque ထက် ပိုလုံခြုံပါသလား?",
        ansEn: "Yes. A crossed cheque cannot be cashed over the counter; it must be paid into a bank account.",
        ansMy: "ဟုတ်ပါတယ်။ Crossed cheque ကို ကောင်တာတွင် ငွေသားတိုက်ရိုက်မထုတ်နိုင်ဘဲ ဘဏ်အကောင့်ထဲသို့သာ လွှဲဝင်ရသောကြောင့် ပိုလုံခြုံပါသည်။"
      }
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
      const el = document.getElementById(`ans-${idx}`);
      el.classList.toggle("show");
    }

    // Expose functions used by inline onclick handlers to global window scope
    window.toggleAccordion = toggleAccordion;
    window.toggleAnswer = toggleAnswer;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAccaCashBookMyanmar);
  } else {
    initAccaCashBookMyanmar();
  }
})();
