/**
 * ACCA Level 2 – Chapter 8: Correction of Error (အသေးစိတ် ရှင်းလင်းချက်)
 * Converted from gemini-code-1797842631172.html to a standalone .js file.
 *
 * Note: The source HTML file ended mid-sentence inside Section 2 ("2. Double entry").
 * Closing HTML tags have been appended so the injected DOM renders cleanly.
 *
 * Usage in any HTML page:
 *   <script src="acca_level_2_chapter_8_correction_of_error.js"></script>
 */
(function () {
  function initAccaCorrectionOfError() {
    // 1. Set Document Title
    document.title = 'ACCA Level 2 – Chapter 8: Correction of Error (အသေးစိတ် ရှင်းလင်းချက်)';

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
      background: linear-gradient(135deg, #f3eff8 0%, #fdf2eb 100%);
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
    h4 { color: var(--accent-blue); margin: 12px 0 6px; }

    .bilingual-box {
      background: var(--bg-soft-green);
      border-left: 4px solid var(--accent-green);
      border-radius: 8px;
      padding: 12px 16px;
      margin: 10px 0;
    }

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

    .error-card {
      background: var(--bg-soft-blue);
      border: 1px solid #dce6f0;
      border-radius: 10px;
      padding: 14px 18px;
      margin-bottom: 12px;
    }

    .error-card h3 { margin: 0 0 6px; font-size: 1.06rem; }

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
      <h1>ACCA Level 2 – Chapter 8: Correction of Error</h1>
      <p>အမှားပြင်ဆင်ခြင်း – အမှား (၂) အုပ်စု ခွဲခြားနည်း၊ Suspense Account နှင့် Question 1–6 Step-by-Step</p>
      <nav class="toc">
        <a href="#group-a">1. TB ညီနေသေးသည့် အမှား (၆) မျိုး</a>
        <a href="#group-b">2. TB မညီစေသည့် အမှား &amp; Suspense</a>
        <a href="#examples">3. မေးခွန်းများ (Q1–Q6 Step-by-Step)</a>
        <a href="#quiz">4. Short Questions (15 ခု)</a>
      </nav>
    </header>

    <!-- SECTION 1: GROUP A -->
    <section id="group-a" class="card">
      <h2>အပိုင်း (၁) – အမှား (၂) အုပ်စု ခွဲခြားသိမြင်ခြင်း</h2>
      <div class="bilingual-box">
        <strong>အရင်ဆုံး စစ်ရမည့်မေးခွန်း:</strong> "ဒီအမှားက Trial Balance ကို မညီစေဘူးလား (Does it affect the Trial Balance?)"
      </div>

      <h3>အုပ်စု (က) Trial Balance ညီနေသေးသည့် အမှားများ (Suspense Account မလိုပါ)</h3>
      <p class="my-text" style="margin-bottom: 12px;">Dr ဘက်နဲ့ Cr ဘက် ပမာဏချင်း တူနေသေးလို့ Trial Balance ပေါင်းရင် ညီနေပါတယ်။ ဒါပေမဲ့ စာရင်းထဲမှာ မှားနေပါတယ်။</p>

      <div class="error-card">
        <h3>1. Error of Omission (လုံးဝ ချန်လှပ်ထားမိခြင်း)</h3>
        <p><strong>အဓိပ္ပာယ်:</strong> Dr ရော Cr ပါ နှစ်ဖက်လုံး မသွင်းမိတာ။<br/>
        <strong>ဥပမာ:</strong> Dellers Ltd ဆီကနေ $215 နဲ့ ပရိဘောဂအကြွေးဝယ်တာ လုံးဝမရေးမိတာ။<br/>
        <strong>ပြင်နည်း:</strong> <em>Dr Office furniture $215 / Cr Dellers Ltd (Payables) $215</em></p>
      </div>

      <div class="error-card">
        <h3>2. Error of Commission (အမျိုးအစားတူ အကောင့် မှားသွင်းခြင်း)</h3>
        <p><strong>အဓိပ္ပာယ်:</strong> နှစ်ယောက်လုံးက Receivable (Asset) ချင်းတူပေမယ့် လူနာမည်မှားထည့်မိတာ။<br/>
        <strong>ဥပမာ:</strong> T. Winter ဆီ $190 ရောင်းတာကို D. Winter အကောင့်ထဲ မှား Debit လုပ်မိတာ။<br/>
        <strong>ပြင်နည်း:</strong> မှားနေတဲ့ D. Winter ထဲက ပြန်ထုတ် (Cr) ပြီး၊ မှန်တဲ့ T. Winter ထဲ ပြန်ထည့် (Dr) → <em>Dr T. Winter $190 / Cr D. Winter $190</em></p>
      </div>

      <div class="error-card">
        <h3>3. Error of Principle (စာရင်းကိုင်အခြေခံမူ မှားယွင်းခြင်း)</h3>
        <p><strong>အဓိပ္ပာယ်:</strong> အမျိုးအစားမတူတဲ့ အကောင့်ထဲ မှားထည့်မိတာ (အများအားဖြင့် Asset နဲ့ Expense)။<br/>
        <strong>ဥပမာ:</strong> ကားပြင်ခ $315 (Expense) ကို Motor vehicle account (Asset) ထဲ မှား Debit လုပ်မိတာ။<br/>
        <strong>ပြင်နည်း:</strong> <em>Dr Motor repairs (Expense) $315 / Cr Motor vehicle (Asset) $315</em></p>
      </div>

      <div class="error-card">
        <h3>4. Complete Reversal of Entries (Dr/Cr ပြောင်းပြန် မှားသွင်းခြင်း)</h3>
        <p><strong>ဥပမာ:</strong> Cash purchases $100 ရဲ့ အမှန်က <em>Dr Purchases / Cr Cash</em> ပါ။ ဒါပေမဲ့ <em>Dr Cash / Cr Purchases</em> လို့ ပြောင်းပြန်မှားသွင်းမိတယ်။<br/>
        <strong>ဘာကြောင့် $200 နဲ့ ပြင်ရသလဲ?</strong> ပထမ $100 = အမှားကို ချေဖျက် (Cancel) ဖို့၊ ဒုတိယ $100 = အမှန်ကို ပြန်သွင်းဖို့ → <em>Dr Purchases $200 / Cr Cash $200</em></p>
      </div>

      <div class="error-card">
        <h3>5. Error of Original Entry (မူလဂဏန်း မှားယွင်းခြင်း)</h3>
        <p><strong>ဥပမာ:</strong> $87 ရောင်းတာကို နှစ်ဖက်လုံးမှာ $78 လို့ မှားသွင်းမိတာ ($87 − $78 = $9 လျော့နေ)။<br/>
        <strong>ပြင်နည်း:</strong> <em>Dr Receivables $9 / Cr Sales $9</em></p>
      </div>

      <div class="error-card">
        <h3>6. Compensating Error (အပြန်အလှန် ချေဖျက်သွားသော အမှား)</h3>
        <p><strong>ဥပမာ:</strong> Telephone Dr ဘက်မှာ $10 ပို၊ Sales Cr ဘက်မှာ $10 ပို → ပြင်ဖို့ <em>Dr Sales $10 / Cr Telephone $10</em></p>
      </div>
    </section>

    <!-- SECTION 2: GROUP B -->
    <section id="group-b" class="card">
      <h2>အုပ်စု (ခ) Trial Balance မညီစေသည့် အမှားများ (Suspense Account)</h2>
      <p class="my-text">တစ်ဖက်တည်း မှားတာ (Single-sided errors)၊ ဂဏန်းနေရာလွဲတာ (Transposition) နဲ့ Daybook စုစုပေါင်း အပေါင်းမှားတာ (Undercast/Overcast) တွေ ဖြစ်ပါတယ်။</p>

      <div class="tip-box">
        <strong>Suspense Account အမှားပြင်တဲ့နည်း (၃ ဆင့်):</strong>
        <ol style="margin-left: 20px; margin-top: 6px;">
          <li>အမှားကို အမှန်ဖြစ်အောင် ပြင်တဲ့ အကောင့်ဘက် (Dr သို့မဟုတ် Cr) ကို အရင်ဆုံး ရေးပါ။</li>
          <li>Double entry`;

    // 4. Interactive Logic
    function toggleAccordion(header) {
      if (header && header.nextElementSibling) {
        header.nextElementSibling.classList.toggle('show');
      }
    }

    function toggleAnswer(idx) {
      const el = document.getElementById(`ans-${idx}`);
      if (el) {
        el.classList.toggle('show');
      }
    }

    // Expose functions used by inline onclick handlers to global window scope
    window.toggleAccordion = toggleAccordion;
    window.toggleAnswer = toggleAnswer;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAccaCorrectionOfError);
  } else {
    initAccaCorrectionOfError();
  }
})();
