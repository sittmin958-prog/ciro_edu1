/**
 * ACCA Level 2 – Chapter 12: Ratio Analysis (မြန်မာဘာသာ အသေးစိတ်)
 * Converted from gemini-code-1797843760114.html to a standalone .js file.
 *
 * Usage in any HTML page:
 *   <script src="acca_level_2_chapter_12_ratio_analysis.js"></script>
 */
(function () {
  function initAccaChapter12() {
    // 1. Set Document Title
    document.title = 'ACCA Level 2 – Chapter 12: Ratio Analysis (မြန်မာဘာသာ အသေးစိတ်)';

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

    h3 { font-size: 1.12rem; color: var(--accent-blue); margin: 20px 0 8px; }
    h4 { color: var(--accent-blue); margin: 12px 0 6px; }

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

    .formula-bar {
      background: var(--bg-soft-blue);
      border: 1px dashed var(--accent-blue);
      border-radius: 10px;
      padding: 12px 18px;
      text-align: center;
      font-weight: 700;
      color: var(--accent-blue);
      font-size: 1.02rem;
      margin: 10px 0;
    }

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

    .table-wrap { overflow-x: auto; margin: 12px 0; }

    table { width: 100%; border-collapse: collapse; font-size: 0.92rem; }

    th, td { border: 1px solid var(--border-soft); padding: 9px 12px; text-align: left; }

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
      <h1>ACCA Level 2 – Chapter 12: Ratio Analysis</h1>
      <p>အချိုးအစား ခွဲခြမ်းစိတ်ဖြာမှု – ဘာသာပြန်၊ Profitability Ratios ဖော်မြူလာနှင့် ဥပမာတွက်နည်းအပြည့်အစုံ</p>
      <nav class="toc">
        <a href="#intro">1. Ratio Analysis</a>
        <a href="#gp">2. Gross Profit Margin &amp; Mark-up</a>
        <a href="#op">3. Operating Profit Margin</a>
        <a href="#roce">4. ROCE</a>
        <a href="#example">5. လက်တွေ့ ဥပမာ</a>
        <a href="#quiz">6. Short Questions (15 ခု)</a>
      </nav>
    </header>

    <!-- SECTION 1: INTRO -->
    <section id="intro" class="card">
      <h2>1. Ratio Analysis ဆိုတာ ဘာလဲ?</h2>
      <div class="bilingual-box">
        <div class="my-text"><strong>ဘာသာပြန်:</strong> Ratio analysis ဆိုသည်မှာ လုပ်ငန်းတစ်ခု၏ ဘဏ္ဍာရေးအခြေအနေကို ပိုမိုနားလည်သဘောပေါက်ရန်နှင့် နှိုင်းယှဉ်အကဲဖြတ်ရန် (ဥပမာ - ယခုနှစ်နှင့် မနှစ်က နှိုင်းယှဉ်ခြင်း၊ ပြိုင်ဘက်ကုမ္ပဏီနှင့် နှိုင်းယှဉ်ခြင်း) အသုံးပြုသည့် ကိရိယာတစ်ခု ဖြစ်သည်။ ဤအခန်းတွင် အမြတ်အစွန်းရရှိနိုင်စွမ်းကို တိုင်းတာသည့် <strong>Profitability ratios</strong> များကို အဓိက လေ့လာရမည်။</div>
      </div>
    </section>

    <!-- SECTION 2: GP MARGIN VS MARKUP -->
    <section id="gp" class="card">
      <h2>2. Gross Profit Margin vs Gross Profit Mark-up</h2>

      <div class="grid-2">
        <div class="mini-card green">
          <h3 style="margin-top:0; color: var(--accent-green);">Gross Profit Margin (အရောင်းပေါ် အခြေခံ)</h3>
          <div class="formula-bar" style="background:#fff; border-color:var(--accent-green); color:var(--accent-green);">
            Gross Profit ÷ Sales Revenue × 100%
          </div>
          <p class="my-text">ရောင်းရငွေ (Sales) <strong>$100</strong> တိုင်းမှာ အမြတ်ကြမ်း (Gross Profit) ဘယ်လောက် ကျန်သလဲ ဆိုတာကို ပြပါတယ်။</p>
        </div>

        <div class="mini-card">
          <h3 style="margin-top:0;">Gross Profit Mark-up (အရင်းပေါ် အခြေခံ)</h3>
          <div class="formula-bar" style="background:#fff;">
            Gross Profit ÷ Cost of Sales × 100%
          </div>
          <p class="my-text">ကုန်ပစ္စည်းအရင်း (Cost of sales) <strong>$100</strong> တိုင်းအပေါ်မှာ အမြတ်ဘယ်လောက် တင်ရောင်းသလဲ ဆိုတာကို ပြပါတယ်။</p>
        </div>
      </div>

      <div class="explain-box">
        <strong>Gross Profit Margin / Mark-up အတက်အကျ ဖြစ်စေသည့် အကြောင်းရင်း (၅) ချက်:</strong>
        <ul style="margin-left: 20px; margin-top: 6px;">
          <li><strong>Selling prices (ရောင်းဈေးနှုန်း):</strong> ဈေးနှုန်းတင်ရောင်းနိုင်ရင် Margin တက်ပြီး၊ လျှော့ဈေး (Discounts) များများပေးရင် Margin ကျမယ်။</li>
          <li><strong>Product mix (ကုန်ပစ္စည်းအမျိုးအစား အချိုးအစား):</strong> အမြတ်များတဲ့ ပစ္စည်းတွေ ပိုရောင်းရရင် Margin တက်မယ်။</li>
          <li><strong>Purchase costs (ဝယ်ယူစရိတ်):</strong> Supplier ဆီက အဝယ်ဈေး သက်သာရင် (သို့) Trade discount ပိုရရင် Margin တက်မယ်။</li>
          <li><strong>Production costs (ထုတ်လုပ်မှုစရိတ်):</strong> ကုန်ကြမ်း၊ အလုပ်သမားခ စရိတ်တွေ ပြောင်းလဲခြင်း။</li>
          <li><strong>Inventory valuations (ကုန်လက်ကျန် တန်ဖိုးဖြတ်မှု):</strong> Closing inventory တန်ဖိုးမြင့်နေရင် Cost of sales နည်းသွားပြီး Gross profit မြင့်လာတတ်ပါတယ်။</li>
        </ul>
      </div>
    </section>

    <!-- SECTION 3: OPERATING PROFIT MARGIN -->
    <section id="op" class="card">
      <h2>3. Operating Profit Margin (လုပ်ငန်းလည်ပတ်မှု အမြတ်ရာခိုင်နှုန်း)</h2>
      <div class="formula-bar">
        Operating Profit Margin = (Operating Profit ÷ Sales Revenue) × 100%
      </div>
      <p class="my-text">ကုန်ပစ္စည်းအရင်းတင်မကဘဲ နေ့စဉ်လုပ်ငန်းလည်ပတ်စရိတ် (Admin, Selling, Distribution expenses) အားလုံး နုတ်ပြီးမှ ရောင်းရငွေ $100 တိုင်းမှာ အမြတ်ဘယ်လောက်ကျန်လဲ ဆိုတာကို ပြပါတယ်။</p>

      <div class="tip-box">
        <strong>GP Margin ငြိမ်နေပေမယ့် Operating Profit Margin ပြောင်းလဲသွားရသည့် အကြောင်းရင်းများ:</strong>
        <ul style="margin-left: 20px; margin-top: 6px;">
          <li><strong>Changes in employment patterns:</strong> ဝန်ထမ်းအသစ် ထပ်ခန့်ခြင်း (Recruitment) သို့မဟုတ် လျှော့ချခြင်း (Redundancy)။</li>
          <li><strong>Changes to depreciation:</strong> စက်/ပစ္စည်း အကြီးစား ဝယ်ယူခြင်း သို့မဟုတ် ထုတ်ရောင်းခြင်း။</li>
          <li><strong>Significant write-offs of irrecoverable debt:</strong> ကြွေးဆုံးပမာဏ များပြားစွာ ဖျက်ထုတ်လိုက်ရခြင်း။</li>
          <li><strong>Changes in rental agreements:</strong> ဆိုင်ခန်း/ရုံးခန်း ငှားရမ်းခ စာချုပ် အပြောင်းအလဲ ဖြစ်ခြင်း။</li>
          <li><strong>Significant investments in advertising:</strong> ကြော်ငြာစရိတ် အများအပြား သုံးစွဲခြင်း။</li>
          <li><strong>Rapidly changing fuel costs:</strong> လောင်စာဆီ/သယ်ယူပို့ဆောင်ရေး ဈေးနှုန်းများ အလျင်အမြန် ပြောင်းလဲခြင်း။</li>
        </ul>
      </div>
    </section>

    <!-- SECTION 4: ROCE -->
    <section id="roce" class="card">
      <h2>4. Return on Capital Employed – ROCE</h2>
      <div class="formula-bar">
        ROCE = (Operating Profit ÷ Capital Employed) × 100%
      </div>
      <p class="my-text">လုပ်ငန်းထဲမှာ ရေရှည်ရင်းနှီးမြှုပ်နှံထားတဲ့ ငွေ (Capital Employed) <strong>$100</strong> တိုင်းကနေ တစ်နှစ်အတွင်း Operating Profit ဘယ်လောက် ပြန်ရှာပေးနိုင်သလဲ ဆိုတာကို တိုင်းတာတာ ဖြစ်ပါတယ်။</p>

      <div class="bilingual-box">
        <strong>Capital Employed တွက်ချက်နည်း (၂) မျိုး (အဖြေအတူတူ ထွက်ပါတယ်):</strong>
        <ol style="margin-left: 20px; margin-top: 6px;">
          <li><strong>Equity + Interest-bearing finance</strong> = Share capital &amp; reserves (Equity) + Non-current loans (နှစ်ရှည်ချေးငွေ)</li>
          <li><strong>Total assets − Current liabilities</strong> = (Non-current assets + Current assets) − Current liabilities</li>
        </ol>
      </div>
    </section>

    <!-- SECTION 5: WORKED EXAMPLE -->
    <section id="example" class="card">
      <h2>အပိုင်း (၂) – လက်တွေ့ နားလည်စေမည့် ဥပမာတွက်နည်း</h2>
      <div class="practice-accordion">
        <div class="practice-header" onclick="toggleAccordion(this)">
          <span>ဥပမာ ပုစ္ဆာ – Profitability Ratios (၄) ခုလုံး အဆင့်ဆင့် တွက်ချက်မှု</span><span>▼ ကြည့်ရန်</span>
        </div>
        <div class="practice-body show">
          <p class="my-text" style="margin-bottom: 10px;">
            • Sales Revenue = <strong>$200,000</strong> &nbsp;|&nbsp; • Cost of Sales = <strong>$120,000</strong> (Gross Profit = <strong>$80,000</strong>)<br/>
            • Operating Expenses = <strong>$50,000</strong> (Operating Profit = <strong>$30,000</strong>) &nbsp;|&nbsp; • Capital Employed = <strong>$150,000</strong>
          </p>
          <div class="table-wrap">
            <table>
              <thead>
                <tr><th>Ratio</th><th>တွက်နည်း</th><th class="num">အဖြေ</th><th>အဓိပ္ပာယ်</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>Gross Profit Margin</strong></td>
                  <td>$80,000 ÷ $200,000 × 100%</td>
                  <td class="num"><strong>40%</strong></td>
                  <td>ရောင်းရငွေ $100 တိုင်းမှာ အမြတ်ကြမ်း $40 ကျန်</td>
                </tr>
                <tr>
                  <td><strong>Gross Profit Mark-up</strong></td>
                  <td>$80,000 ÷ $120,000 × 100%</td>
                  <td class="num"><strong>66.67%</strong></td>
                  <td>ကုန်အရင်း $100 အပေါ်မှာ $66.67 တင်ရောင်း</td>
                </tr>
                <tr>
                  <td><strong>Operating Profit Margin</strong></td>
                  <td>$30,000 ÷ $200,000 × 100%</td>
                  <td class="num"><strong>15%</strong></td>
                  <td>စရိတ်အားလုံးနုတ်ပြီး ရောင်းရငွေ $100 တိုင်း $15 ကျန်</td>
                </tr>
                <tr>
                  <td><strong>ROCE</strong></td>
                  <td>$30,000 ÷ $150,000 × 100%</td>
                  <td class="num"><strong>20%</strong></td>
                  <td>ရင်းနှီးငွေ $100 တိုင်းက တစ်နှစ်ကို အမြတ် $20 ပြန်ရှာပေး</td>
                </tr>
              </tbody>
            </table>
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
      ACCA Foundation (Level 2) – Chapter 12: Ratio Analysis • Self-Study Guide
    </footer>
  </div>`;

    // 4. Interactive Logic
    function toggleAccordion(header) {
      header.nextElementSibling.classList.toggle("show");
    }

    const questions = [
      { en: "1. What is Ratio Analysis?", my: "Ratio Analysis ဆိုတာ ဘာလဲ?", ansEn: "A tool to help understand and compare a business's financial performance (year-on-year or against competitors).", ansMy: "လုပ်ငန်း၏ ဘဏ္ဍာရေးအခြေအနေကို နားလည်သဘောပေါက်ရန်နှင့် နှိုင်းယှဉ်အကဲဖြတ်ရန် အသုံးပြုသည့် ကိရိယာ ဖြစ်သည်။" },
      { en: "2. Write the formula for Gross Profit Margin.", my: "Gross Profit Margin ဖော်မြူလာကို ရေးပါ။", ansEn: "(Gross Profit ÷ Sales Revenue) × 100%.", ansMy: "(Gross Profit ÷ Sales Revenue) × 100% ဖြစ်သည်။" },
      { en: "3. Write the formula for Gross Profit Mark-up.", my: "Gross Profit Mark-up ဖော်မြူလာကို ရေးပါ။", ansEn: "(Gross Profit ÷ Cost of Sales) × 100%.", ansMy: "(Gross Profit ÷ Cost of Sales) × 100% ဖြစ်သည်။" },
      { en: "4. What is the main difference between Margin and Mark-up?", my: "Margin နှင့် Mark-up ဘာကွာသနည်း?", ansEn: "Margin is expressed as a % of Sales Revenue; Mark-up is expressed as a % of Cost of Sales.", ansMy: "Margin သည် အရောင်း (Sales) အပေါ် အခြေခံပြီး၊ Mark-up သည် အရင်း (Cost of sales) အပေါ် အခြေခံသည်။" },
      { en: "5. State three factors that can change the Gross Profit Margin.", my: "Gross Profit Margin အတက်အကျဖြစ်စေသည့် အကြောင်းရင်း (၃) ခု ပြောပါ။", ansEn: "Selling prices, product mix, purchase costs, production costs, or inventory valuations.", ansMy: "ရောင်းဈေးနှုန်း၊ ကုန်ပစ္စည်းအမျိုးအစား အချိုးအစား၊ ဝယ်ယူစရိတ်၊ ထုတ်လုပ်မှုစရိတ် သို့မဟုတ် ကုန်လက်ကျန်တန်ဖိုးဖြတ်မှု တို့ ဖြစ်သည်။" },
      { en: "6. If a business gives more sales discounts, what happens to its Gross Profit Margin?", my: "လျှော့ဈေး (Discounts) ပိုပေးလျှင် Gross Profit Margin မည်သို့ ဖြစ်မည်နည်း?", ansEn: "It decreases (falls).", ansMy: "ကျဆင်းသွားမည် ဖြစ်သည်။" },
      { en: "7. If closing inventory is valued higher, what happens to Cost of Sales and Gross Profit?", my: "Closing inventory တန်ဖိုးမြင့်နေလျှင် Cost of Sales နှင့် Gross Profit မည်သို့ ဖြစ်သနည်း?", ansEn: "Cost of Sales decreases, and Gross Profit increases.", ansMy: "Cost of sales နည်းသွားပြီး Gross profit မြင့်လာမည် ဖြစ်သည်။" },
      { en: "8. Write the formula for Operating Profit Margin.", my: "Operating Profit Margin ဖော်မြူလာကို ရေးပါ။", ansEn: "(Operating Profit ÷ Sales Revenue) × 100%.", ansMy: "(Operating Profit ÷ Sales Revenue) × 100% ဖြစ်သည်။" },
      { en: "9. If GP Margin stays the same but Operating Profit Margin drops, give two possible reasons.", my: "GP Margin ငြိမ်နေပြီး Operating Profit Margin ကျသွားရသည့် အကြောင်းရင်း (၂) ခု ပြောပါ။", ansEn: "Higher wages/recruitment, higher depreciation, large irrecoverable debt write-offs, rent increases, advertising, or fuel costs.", ansMy: "လစာစရိတ်တိုးခြင်း၊ Depreciation တိုးခြင်း၊ ကြွေးဆုံးများခြင်း၊ ဆိုင်လခတိုးခြင်း၊ ကြော်ငြာစရိတ် သို့မဟုတ် လောင်စာဆီဈေးတက်ခြင်း တို့ ဖြစ်သည်။" },
      { en: "10. Write the formula for ROCE (Return on Capital Employed).", my: "ROCE ဖော်မြူလာကို ရေးပါ။", ansEn: "(Operating Profit ÷ Capital Employed) × 100%.", ansMy: "(Operating Profit ÷ Capital Employed) × 100% ဖြစ်သည်။" },
      { en: "11. Give the two ways to calculate Capital Employed.", my: "Capital Employed တွက်နည်း (၂) မျိုးကို ပြောပါ။", ansEn: "(1) Equity + Non-current loans; or (2) Total Assets − Current Liabilities.", ansMy: "(၁) Equity + Non-current loans သို့မဟုတ် (၂) Total Assets − Current Liabilities ဖြစ်သည်။" },
      { en: "12. Sales = $200,000, Cost of Sales = $120,000. What is Gross Profit Margin?", my: "Sales $200,000 နှင့် Cost of Sales $120,000 ဖြစ်လျှင် GP Margin မည်မျှနည်း?", ansEn: "40% ($80,000 ÷ $200,000 × 100%).", ansMy: "$80,000 ÷ $200,000 × 100% = 40% ဖြစ်သည်။" },
      { en: "13. Using the same numbers (GP = $80,000, COS = $120,000), what is the Mark-up?", my: "GP $80,000 နှင့် COS $120,000 ဖြစ်လျှင် Mark-up မည်မျှနည်း?", ansEn: "66.67% ($80,000 ÷ $120,000 × 100%).", ansMy: "$80,000 ÷ $120,000 × 100% = 66.67% ဖြစ်သည်။" },
      { en: "14. Operating Profit = $30,000, Sales = $200,000. What is Operating Profit Margin?", my: "Operating Profit $30,000 နှင့် Sales $200,000 ဖြစ်လျှင် Operating Profit Margin မည်မျှနည်း?", ansEn: "15% ($30,000 ÷ $200,000 × 100%).", ansMy: "$30,000 ÷ $200,000 × 100% = 15% ဖြစ်သည်။" },
      { en: "15. Operating Profit = $30,000, Capital Employed = $150,000. What is ROCE?", my: "Operating Profit $30,000 နှင့် Capital Employed $150,000 ဖြစ်လျှင် ROCE မည်မျှနည်း?", ansEn: "20% ($30,000 ÷ $150,000 × 100%).", ansMy: "$30,000 ÷ $150,000 × 100% = 20% ဖြစ်သည်။" }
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
    document.addEventListener('DOMContentLoaded', initAccaChapter12);
  } else {
    initAccaChapter12();
  }
})();
