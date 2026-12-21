/**
 * ACCA Level 2 - Cash Book (English & Burmese Study Guide)
 * Converted from gemini-code-1797837461786.html to a standalone .js file.
 *
 * Usage in any HTML page:
 *   <script src="acca_level_2_cash_book.js"></script>
 */
(function () {
  function initAccaCashBook() {
    // 1. Set Document Title
    document.title = 'ACCA Level 2 - Cash Book (English & Burmese Study Guide)';

    // 2. Inject Google Fonts (Poppins & Noto Sans Myanmar)
    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Myanmar:wght@400;600;700&family=Poppins:wght@400;500;600;700&display=swap';
    document.head.appendChild(fontLink);

    // 3. Inject CSS Styles
    const styleEl = document.createElement('style');
    styleEl.textContent = `:root {
            --bg-cream: #F9F7F3;
            --card-white: #FFFFFF;
            --soft-sage: #E3EFE8;
            --sage-accent: #5C8D73;
            --soft-blue: #E6F0F8;
            --blue-accent: #4A7C9D;
            --soft-peach: #FBECE5;
            --peach-accent: #C77B58;
            --text-dark: #2C3E35;
            --text-muted: #5A6B63;
            --border-soft: #DCE4DF;
        }

        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
        }

        body {
            font-family: 'Poppins', 'Noto Sans Myanmar', sans-serif;
            background-color: var(--bg-cream);
            color: var(--text-dark);
            line-height: 1.75;
            padding: 20px;
        }

        .container {
            max-width: 1000px;
            margin: 0 auto;
        }

        header {
            background: linear-gradient(135deg, var(--soft-sage), var(--soft-blue));
            padding: 35px 25px;
            border-radius: 16px;
            text-align: center;
            margin-bottom: 30px;
            border: 1px solid var(--border-soft);
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.03);
        }

        header h1 {
            color: var(--sage-accent);
            font-size: 2rem;
            margin-bottom: 8px;
        }

        header p {
            color: var(--text-muted);
            font-size: 1.05rem;
        }

        .section-card {
            background: var(--card-white);
            border-radius: 14px;
            padding: 25px;
            margin-bottom: 25px;
            border: 1px solid var(--border-soft);
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.02);
        }

        h2 {
            color: var(--blue-accent);
            border-bottom: 2px solid var(--soft-blue);
            padding-bottom: 8px;
            margin-bottom: 18px;
            font-size: 1.4rem;
        }

        h3 {
            color: var(--sage-accent);
            margin-top: 15px;
            margin-bottom: 10px;
            font-size: 1.15rem;
        }

        .translation-block {
            background-color: #FAFCFB;
            border-left: 4px solid var(--sage-accent);
            padding: 12px 16px;
            margin-bottom: 14px;
            border-radius: 0 8px 8px 0;
        }

        .en-text {
            font-weight: 500;
            color: var(--text-dark);
            margin-bottom: 4px;
        }

        .mm-text {
            color: #466052;
            font-size: 0.96rem;
        }

        .example-box {
            background-color: var(--soft-peach);
            border-left: 4px solid var(--peach-accent);
            padding: 16px;
            margin-top: 15px;
            border-radius: 0 10px 10px 0;
        }

        .example-box strong {
            color: #A05A3B;
        }

        .table-wrap {
            overflow-x: auto;
            margin-top: 15px;
            margin-bottom: 15px;
        }

        table {
            width: 100%;
            border-collapse: collapse;
            font-size: 0.92rem;
            background: var(--card-white);
        }

        th, td {
            border: 1px solid var(--border-soft);
            padding: 10px;
            text-align: left;
        }

        th {
            background-color: var(--soft-blue);
            color: var(--blue-accent);
            font-weight: 600;
        }

        .q-card {
            background: #FCFDFC;
            border: 1px solid var(--border-soft);
            border-radius: 10px;
            padding: 16px;
            margin-bottom: 14px;
        }

        .q-title {
            font-weight: 600;
            color: var(--text-dark);
            margin-bottom: 6px;
        }

        .btn-toggle {
            background-color: var(--soft-sage);
            color: var(--sage-accent);
            border: 1px solid #C5DDD0;
            padding: 7px 14px;
            border-radius: 8px;
            cursor: pointer;
            font-weight: 600;
            font-size: 0.9rem;
            margin-top: 8px;
            transition: all 0.2s ease;
        }

        .btn-toggle:hover {
            background-color: var(--sage-accent);
            color: #FFFFFF;
        }

        .answer-box {
            display: none;
            background-color: var(--soft-blue);
            padding: 12px 15px;
            border-radius: 8px;
            margin-top: 10px;
            border-left: 4px solid var(--blue-accent);
        }

        .badge {
            display: inline-block;
            background: var(--soft-peach);
            color: var(--peach-accent);
            padding: 2px 10px;
            border-radius: 20px;
            font-size: 0.8rem;
            font-weight: 600;
            margin-bottom: 8px;
        }

        footer {
            text-align: center;
            color: var(--text-muted);
            font-size: 0.9rem;
            margin-top: 30px;
            padding-bottom: 20px;
        }`;
    document.head.appendChild(styleEl);

    // 4. Inject HTML Content
    document.body.innerHTML = `<div class="container">
    <header>
        <span class="badge">ACCA Foundation Level 2</span>
        <h1>Cash Book (ငွေစာရင်းစာအုပ်)</h1>
        <p>Complete English &amp; Burmese Translation • Detailed Examples • 15 Interactive Short Questions</p>
    </header>

    <!-- SECTION 1: CASH BOOK DEFINITION -->
    <div class="section-card">
        <h2>1. What is a Cash Book? (ငွေစာရင်းစာအုပ် ဆိုသည်မှာ)</h2>

        <div class="translation-block">
            <div class="en-text"><strong>CASH BOOK:</strong> Book of prime entry for recording receipts into and payments from the business bank account. May also include the ledger account for cash and bank.</div>
            <div class="mm-text"><strong>ငွေစာရင်းစာအုပ် (Cash Book):</strong> လုပ်ငန်း၏ ဘဏ်စာရင်းထဲသို့ ဝင်ငွေ (Receipts) နှင့် ဘဏ်စာရင်းမှ ထွက်ငွေ/ပေးချေငွေ (Payments) များကို စတင်မှတ်တမ်းတင်သည့် ကနဦးစာရင်းစာအုပ် (Book of prime entry) ဖြစ်ပါသည်။ ၎င်းတွင် ငွေသား (Cash) နှင့် ဘဏ် (Bank) တို့အတွက် လယ်ဂျာစာရင်း (Ledger account) များလည်း ပါဝင်နိုင်ပါသည်။</div>
        </div>

        <div class="example-box">
            <strong>💡 နားလည်လွယ်စေရန် ရှင်းလင်းချက်နှင့် ဥပမာ:</strong><br>
            သာမန်အားဖြင့် စာရင်းသွင်းရာတွင် ကနဦးစာအုပ် (Day Book) မှ လယ်ဂျာ (Ledger) သို့ တစ်ဆင့်ကူးရေးရသော်လည်း <strong>Cash Book</strong> သည် တစ်ပြိုင်နက်တည်းတွင် Book of Prime Entry လည်းဖြစ်သလို Cash &amp; Bank အတွက် Ledger Account လည်း ဖြစ်ပါသည်။<br>
            <em>ဥပမာ -</em> ဖောက်သည်တစ်ဦးထံမှ ချက်လက်မှတ် $500 လက်ခံရရှိပါက Cash Book ၏ Debit (အဝင်) ဘက် Bank ကော်လံတွင် တန်း၍ မှတ်တမ်းတင်ပါသည်။
        </div>
    </div>

    <!-- SECTION 2: TYPES OF DISCOUNT -->
    <div class="section-card">
        <h2>2. Types of Discount (လျှော့ဈေး အမျိုးအစားများ)</h2>

        <div class="translation-block">
            <div class="en-text"><strong>Type of Discount:</strong> ⟡ Cash discount &nbsp; ⟡ Trade discount</div>
            <div class="mm-text"><strong>လျှော့ဈေး အမျိုးအစားများ:</strong> ⟡ ငွေသားလျှော့ဈေး (Cash discount) &nbsp; ⟡ ကုန်သွယ်မှုလျှော့ဈေး (Trade discount)</div>
        </div>

        <div class="translation-block">
            <div class="en-text"><strong>Trade discount:</strong> It is a reduction from list price. Trade discount will not appear in the ledger.</div>
            <div class="mm-text"><strong>ကုန်သွယ်မှုလျှော့ဈေး (Trade discount):</strong> ၎င်းသည် စာရင်းပါ မူလဈေးနှုန်း (List price) မှ လျှော့ပေးခြင်း ဖြစ်သည်။ Trade discount သည် လယ်ဂျာစာရင်း (Ledger) ထဲတွင် လုံးဝပေါ်လာမည် မဟုတ်ပါ။</div>
        </div>

        <div class="translation-block">
            <div class="en-text"><strong>Cash discount:</strong> A cash discount is an optional reduction in the amount of money payable by a customer. It is also called a 'settlement discount' or a 'prompt payment discount'.</div>
            <div class="mm-text"><strong>ငွေသားလျှော့ဈေး (Cash discount):</strong> ဖောက်သည်တစ်ဦးမှ ပေးချေရမည့် ငွေပမာဏအပေါ် ရွေးချယ်နိုင်သော (စောစီးစွာ ပေးချေပါက ရရှိမည့်) လျှော့ပေးခြင်း ဖြစ်သည်။ ၎င်းကို 'စာရင်းရှင်းလျှော့ဈေး (Settlement discount)' သို့မဟုတ် 'အမြန်ပေးချေမှုလျှော့ဈေး (Prompt payment discount)' ဟုလည်း ခေါ်သည်။</div>
        </div>

        <div class="translation-block">
            <div class="en-text"><strong>Discount allowed:</strong> A deduction from the amount due given to a customer.</div>
            <div class="mm-text"><strong>ပေးလိုက်ရသော လျှော့ဈေး (Discount allowed):</strong> ဖောက်သည် (Customer) ထံမှ ရရန်ရှိသော ငွေပမာဏမှ လျှော့ပေးလိုက်ခြင်း ဖြစ်သည်။ (လုပ်ငန်းအတွက် အသုံးစရိတ်/Expense ဖြစ်သည်။)</div>
        </div>

        <div class="translation-block">
            <div class="en-text"><strong>Discount received:</strong> A deduction from the amount due given to a business by a supplier.</div>
            <div class="mm-text"><strong>ရရှိသော လျှော့ဈေး (Discount received):</strong> ကုန်ပစ္စည်းရောင်းချသူ (Supplier) က လုပ်ငန်းသို့ ပေးချေရမည့် ငွေပမာဏမှ လျှော့ပေးခြင်း ဖြစ်သည်။ (လုပ်ငန်းအတွက် ဝင်ငွေ/Income ဖြစ်သည်။)</div>
        </div>

        <div class="example-box">
            <strong>💡 တွက်ချက်မှု ဥပမာ (Question 4 ပုံစံ):</strong><br>
            ကုန်ပစ္စည်း List price = $22,000။ Trade discount = 10% နှင့် ရက် ၂၀ အတွင်း ပေးချေပါက Cash discount = 2% ပေးမည်ဆိုပါစို့။<br>
            • <strong>Trade Discount:</strong> $22,000 × 10% = $2,200 (Ledger တွင် မထည့်ပါ) → ပေးရမည့်ငွေ = <strong>$19,800</strong><br>
            • <strong>ရက် ၂၀ ကျော်မှ ပေးလျှင်:</strong> Cash discount မရသဖြင့် <strong>$19,800</strong> အပြည့်ပေးရမည်။<br>
            • <strong>ရက် ၂၀ အတွင်း ပေးလျှင်:</strong> $19,800 × 2% = $396 လျှော့မည် → ပေးရမည့်ငွေ = $19,800 - $396 = <strong>$19,404</strong>။
        </div>
    </div>

    <!-- SECTION 3: METHOD OF PAYMENT -->
    <div class="section-card">
        <h2>3. Method of Payment (ငွေပေးချေမှု နည်းလမ်းများ)</h2>

        <div class="translation-block">
            <div class="en-text"><strong>Cash:</strong> ⟡ Notes and coins</div>
            <div class="mm-text"><strong>ငွေသား (Cash):</strong> ⟡ ငွေစက္ကူများနှင့် အကြွေစေ့များ</div>
        </div>

        <div class="translation-block">
            <div class="en-text"><strong>Cheque:</strong> ⟡ Bearer Cheque &nbsp; ⟡ Order cheque &nbsp; ⟡ Crossed cheque &nbsp; ⟡ Account payees' cheque</div>
            <div class="mm-text"><strong>ချက်လက်မှတ် (Cheque):</strong> ⟡ လက်ဝယ်ရှိသူထုတ်နိုင်သောချက် (Bearer Cheque) &nbsp; ⟡ အမည်ဖော်ပြထားသူသို့ပေးချေရမည့်ချက် (Order cheque) &nbsp; ⟡ မျဉ်းဖြတ်ချက် (Crossed cheque - ဘဏ်အကောင့်ထဲသို့သာ ထည့်ရမည်) &nbsp; ⟡ စာရင်းရှင်ဘဏ်စာရင်းထဲသို့သာ လွှဲပြောင်းရမည့်ချက် (Account payee's cheque)</div>
        </div>

        <div class="translation-block">
            <div class="en-text"><strong>CREDIT CARD:</strong> A form of payment whereby the cardholder makes payment to a retailer from an agreed credit facility. The outstanding amount is settled by the cardholder to the credit card company.</div>
            <div class="mm-text"><strong>အကြွေးဝယ်ကတ် (Credit Card):</strong> ကတ်ကိုင်ဆောင်သူသည် သဘောတူညီထားသော ချေးငွေပမာဏ (Credit facility) မှတစ်ဆင့် လက်လီအရောင်းဆိုင်သို့ ငွေပေးချေသည့် နည်းလမ်းဖြစ်သည်။ ကျန်ရှိသောငွေပမာဏကို ကတ်ကိုင်ဆောင်သူက အကြွေးဝယ်ကတ်ကုမ္ပဏီသို့ ပြန်လည်ပေးချေရသည်။</div>
        </div>

        <div class="translation-block">
            <div class="en-text"><strong>DEBIT CARD:</strong> Payment medium allowing instant payment from a customer's bank account to a retailer electronically.</div>
            <div class="mm-text"><strong>ဒက်ဘစ်ကတ် (Debit Card):</strong> ဖောက်သည်၏ ဘဏ်အကောင့်မှ လက်လီအရောင်းဆိုင်သို့ အီလက်ထရွန်နစ်နည်းလမ်းဖြင့် ချက်ချင်းငွေပေးချေနိုင်စေသော ငွေပေးချေမှုကိရိယာ ဖြစ်သည်။</div>
        </div>

        <div class="translation-block">
            <div class="en-text"><strong>CHEQUE GUARANTEE CARDS:</strong> Bank guarantees payment of cheque up to card limit (cheque must be signed in presence of payee).</div>
            <div class="mm-text"><strong>ချက်လက်မှတ်အာမခံကတ် (Cheque Guarantee Card):</strong> ကတ်၏ သတ်မှတ်ပမာဏအထိ ချက်လက်မှတ်ငွေပေးချေမှုကို ဘဏ်က အာမခံပေးထားသော ကတ်ဖြစ်သည်။ (ချက်လက်မှတ်ကို ငွေလက်ခံသူ၏ ရှေ့မှောက်တွင် လက်မှတ်ထိုးရမည်။)</div>
        </div>

        <div class="translation-block">
            <div class="en-text"><strong>CHARGE CARD:</strong> A charge card is similar to a credit card, however, the balance must be paid in full every month.</div>
            <div class="mm-text"><strong>ချာ့ဂျ်ကတ် (Charge Card):</strong> အကြွေးဝယ်ကတ် (Credit card) နှင့် ဆင်တူသော်လည်း လစဉ် ကျန်ရှိငွေပမာဏ အားလုံးကို အပြည့်အဝ (In full) ပြန်လည်ပေးချေရမည့် ကတ်ဖြစ်သည်။</div>
        </div>
    </div>

    <!-- SECTION 4: FORMATS -->
    <div class="section-card">
        <h2>4. Cash Book Formats (ပုံစံများနှင့် ရှင်းလင်းချက်)</h2>
        <h3>Two-Column Cash Book (ကော်လံ ၂ ခုပါ ငွေစာရင်းစာအုပ် - Cash &amp; Bank)</h3>
        <p class="mm-text">Debit (ဘယ်ဘက်) တွင် ငွေအဝင်များကို ရေးပြီး Credit (ညာဘက်) တွင် ငွေအထွက်များကို ရေးသည်။</p>
        <div class="table-wrap">
            <table>
                <thead>
                    <tr>
                        <th>Date (Dr)</th><th>Particulars</th><th>Folio</th><th>Cash ($)</th><th>Bank ($)</th>
                        <th>Date (Cr)</th><th>Particulars</th><th>Folio</th><th>Cash ($)</th><th>Bank ($)</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>July 1</td><td>Balance b/d</td><td></td><td>5</td><td>800</td>
                        <td>July 3</td><td>Sundry exp.</td><td></td><td>3</td><td>-</td>
                    </tr>
                    <tr>
                        <td>July 2</td><td>Bank (Contra)</td><td>C</td><td>40</td><td>-</td>
                        <td>July 2</td><td>Cash (Contra)</td><td>C</td><td>-</td><td>40</td>
                    </tr>
                </tbody>
            </table>
        </div>

        <h3>Three-Column Cash Book (ကော်လံ ၃ ခုပါ ငွေစာရင်းစာအုပ် - Discount, Cash &amp; Bank)</h3>
        <p class="mm-text">Debit ဘက်တွင် <strong>Discount Allowed</strong> ကော်လံနှင့် Credit ဘက်တွင် <strong>Discount Received</strong> ကော်လံတို့ကို ထပ်တိုးထားသည်။ <em>(မှတ်ချက်: Cash နှင့် Bank ကိုသာ Balance ညှိပြီး Discount ကော်လံများကို စုစုပေါင်း Total သာ ပေါင်း၍ General Ledger သို့ ပို့ပါသည်။)</em></p>

        <div class="example-box">
            <strong>💡 Contra Entry (C) ဆိုသည်မှာ:</strong><br>
            ဘဏ်မှ ငွေထုတ်၍ ရုံးသုံးငွေသား (Office Cash) ထားခြင်း သို့မဟုတ် လက်ထဲရှိ ငွေသားကို ဘဏ်ထဲသို့ သွင်းခြင်းကို <strong>Contra Entry</strong> ဟု ခေါ်သည်။ Cash Book တစ်အုပ်တည်း၏ Dr နှင့် Cr နှစ်ဘက်လုံးတွင် တစ်ပြိုင်နက် စာရင်းသွင်းရသည်။
        </div>
    </div>

    <!-- SECTION 5: 15 INTERACTIVE QUESTIONS -->
    <div class="section-card">
        <h2>5. Practice Quiz: 15 Short Questions (အမေးအဖြေ ၁၅ ပုဒ်)</h2>
        <p class="mm-text" style="margin-bottom: 15px;">အဖြေနှင့် ရှင်းလင်းချက်ကို ကြည့်ရှုရန် <strong>Show Answer</strong> ခလုတ်ကို နှိပ်ပါ။</p>

        <div id="quiz-container"></div>
    </div>

    <footer>
        ACCA Foundation Level 2 • Cash Book Study Guide • Designed with soft colors for comfortable reading.
    </footer>
</div>`;

    // 5. Interactive Logic
    const questions = [
        {
            q: "1. What is the main purpose of a Cash Book?",
            mmQ: "Cash Book ၏ အဓိက ရည်ရွယ်ချက်မှာ အဘယ်နည်း။",
            a: "It is a book of prime entry used to record receipts into and payments from the business cash and bank accounts. It also acts as the ledger account for cash and bank.",
            mmA: "လုပ်ငန်း၏ ငွေသားနှင့် ဘဏ်စာရင်းထဲသို့ ဝင်ငွေ (Receipts) နှင့် ထွက်ငွေ (Payments) များကို မှတ်တမ်းတင်သည့် Book of prime entry ဖြစ်ပြီး Cash နှင့် Bank အတွက် Ledger account အဖြစ်လည်း လုပ်ဆောင်သည်။"
        },
        {
            q: "2. Does a Trade Discount appear in the ledger or Cash Book?",
            mmQ: "Trade Discount သည် Ledger သို့မဟုတ် Cash Book ထဲတွင် ပေါ်ပါသလား။",
            a: "No. A trade discount is a reduction from the list price and is never recorded in the ledger or Cash Book.",
            mmA: "မပေါ်ပါ။ Trade discount သည် List price မှ တိုက်ရိုက်လျှော့ပေးခြင်းဖြစ်၍ Ledger နှင့် Cash Book ထဲတွင် စာရင်းမသွင်းပါ။"
        },
        {
            q: "3. What are the two other names for a Cash Discount?",
            mmQ: "Cash Discount ၏ အခြားအမည် ၂ ခုကို ဖော်ပြပါ။",
            a: "1) Settlement discount and 2) Prompt payment discount.",
            mmA: "၁) Settlement discount (စာရင်းရှင်းလျှော့ဈေး) နှင့် ၂) Prompt payment discount (အမြန်ပေးချေမှုလျှော့ဈေး) တို့ ဖြစ်သည်။"
        },
        {
            q: "4. What is the difference between Discount Allowed and Discount Received?",
            mmQ: "Discount Allowed နှင့် Discount Received မည်သို့ ကွာခြားသနည်း။",
            a: "Discount Allowed is given to customers (an expense). Discount Received is given to the business by suppliers (an income).",
            mmA: "Discount Allowed သည် ဖောက်သည်အား လျှော့ပေးခြင်း (အသုံးစရိတ်/Expense) ဖြစ်ပြီး Discount Received သည် Supplier ထံမှ လျှော့ဈေးရရှိခြင်း (ဝင်ငွေ/Income) ဖြစ်သည်။"
        },
        {
            q: "5. How does a Charge Card differ from a Credit Card?",
            mmQ: "Charge Card နှင့် Credit Card မည်သို့ ကွာခြားသနည်း။",
            a: "A charge card is similar to a credit card, but the entire balance must be paid in full every month.",
            mmA: "Charge card သည် Credit card နှင့် ဆင်တူသော်လည်း လစဉ် ကျန်ရှိငွေပမာဏ အားလုံးကို အပြည့်အဝ (In full) ပေးချေရသည်။"
        },
        {
            q: "6. What is a Debit Card?",
            mmQ: "Debit Card ဆိုသည်မှာ အဘယ်နည်း။",
            a: "A payment medium that allows instant electronic payment directly from a customer's bank account to a retailer.",
            mmA: "ဖောက်သည်၏ ဘဏ်အကောင့်မှ အရောင်းဆိုင်သို့ အီလက်ထရွန်နစ်နည်းဖြင့် ချက်ချင်းငွေပေးချေနိုင်သော ကတ်ဖြစ်သည်။"
        },
        {
            q: "7. Which condition must be met when using a Cheque Guarantee Card?",
            mmQ: "Cheque Guarantee Card အသုံးပြုရာတွင် မည်သည့်စည်းကမ်းကို လိုက်နာရမည်နည်း။",
            a: "The cheque must be signed in the presence of the payee, and payment is guaranteed up to the card limit.",
            mmA: "ချက်လက်မှတ်ကို ငွေလက်ခံသူ (Payee) ၏ ရှေ့မှောက်တွင် လက်မှတ်ထိုးရမည်။"
        },
        {
            q: "8. Which three columns appear on each side of a Three-Column Cash Book?",
            mmQ: "Three-Column Cash Book ၏ တစ်ဖက်စီတွင် မည်သည့်ကော်လံ ၃ ခု ပါဝင်သနည်း။",
            a: "Debit side: Discount Allowed, Cash, Bank. Credit side: Discount Received, Cash, Bank.",
            mmA: "Debit ဘက်တွင် Discount Allowed, Cash, Bank နှင့် Credit ဘက်တွင် Discount Received, Cash, Bank တို့ ပါဝင်သည်။"
        },
        {
            q: "9. What is a Contra Entry? Give an example from the lesson.",
            mmQ: "Contra Entry ဆိုသည်မှာ အဘယ်နည်း။ ဥပမာတစ်ခု ပေးပါ။",
            a: "A transaction recorded on both the Debit and Credit sides of the Cash Book (e.g., 'Cashed cheque for office cash $40' or 'Paid cash into bank $80').",
            mmA: "Cash Book ၏ Debit နှင့် Credit နှစ်ဘက်လုံးတွင် စာရင်းသွင်းရသော လုပ်ငန်းဆောင်တာ ဖြစ်သည်။ ဥပမာ - ရုံးသုံးငွေသားအတွက် ဘဏ်မှ ချက်ဖြင့် $40 ထုတ်ယူခြင်း။"
        },
        {
            q: "10. From Question (3), Scary offers a 5% trade discount on $400. What is the discount?",
            mmQ: "မေးခွန်း (၃) အရ Scary ထံမှ $400 ဖိုးဝယ်ရာတွင် 5% trade discount ရပါက လျှော့ဈေးမည်မျှနည်း။",
            a: "$400 × 5% = $20.",
            mmA: "$400 × 5% = $20 ဖြစ်သည်။"
        },
        {
            q: "11. From Question (3), Posh offers 7% trade discount on amounts in excess of $100. For a $700 purchase, how much is the trade discount?",
            mmQ: "မေးခွန်း (၃) အရ $100 ကျော်လွန်သော ပမာဏအပေါ် 7% trade discount ပေးသည့် Posh ထံမှ $700 ဝယ်ပါက လျှော့ဈေးမည်မျှနည်း။",
            a: "($700 - $100) × 7% = $600 × 7% = $42.",
            mmA: "ပထမ $100 ကို မလျှော့သဖြင့် $700 - $100 = $600 အပေါ် 7% တွက်လျှင် $42 ဖြစ်သည်။"
        },
        {
            q: "12. From Question (4), list price is $22,000, trade discount 10%, cash discount 2%. How much is paid if payment is within 20 days?",
            mmQ: "မေးခွန်း (၄) အရ ရက် ၂၀ အတွင်း ပေးချေပါက မည်မျှပေးရမည်နည်း။",
            a: "After 10% trade discount: $19,800. After 2% cash discount ($396): $19,404.",
            mmA: "Trade discount 10% နှုတ်ပြီး $19,800 ကျန်မည်။ ၎င်းအပေါ် 2% ($396) ထပ်နှုတ်လျှင် $19,404 ပေးရမည်။"
        },
        {
            q: "13. In Question (5), D Evans had a bank overdraft of $1,692 on 1 Oct 2017. On which side of the Cash Book is this Balance b/d entered?",
            mmQ: "မေးခွန်း (၅) တွင် Bank overdraft $1,692 ကို Cash Book ၏ မည်သည့်ဘက်တွင် ရေးရမည်နည်း။",
            a: "Credit side (Cr), because a bank overdraft is a liability/negative balance.",
            mmA: "Credit ဘက် (Cr) တွင် ရေးရမည်။ (အကြောင်းမှာ Bank overdraft သည် ဘဏ်သို့ ပေးရန်ရှိသော ကြွေးမြီ ဖြစ်သောကြောင့် ဖြစ်သည်။)"
        },
        {
            q: "14. In Question (8), a cash sale of $1,200 includes sales tax at 20%. How much is the net sales and how much is the sales tax?",
            mmQ: "မေးခွန်း (၈) တွင် Cash sale $1,200 (20% sales tax အပါအဝင်) ၌ Net sales နှင့် Sales tax မည်မျှစီနည်း။",
            a: "Net sales = $1,200 × (100/120) = $1,000. Sales tax = $200.",
            mmA: "Net sales = $1,200 × (100/120) = $1,000 နှင့် Sales tax = $200 ဖြစ်သည်။"
        },
        {
            q: "15. On which side of the Cash Book is 'Discount Allowed' recorded, and how is it balanced at month-end?",
            mmQ: "Discount Allowed ကို Cash Book ၏ မည်သည့်ဘက်တွင် ရေးပြီး လကုန်တွင် မည်သို့ ချိန်ညှိသနည်း။",
            a: "It is recorded on the Debit (Dr) side. At month-end, it is NOT balanced with c/d or b/d; instead, it is simply totaled and posted to the Discount Allowed account in the General Ledger.",
            mmA: "Debit (Dr) ဘက်တွင် ရေးသည်။ လကုန်တွင် Balance c/d မချဘဲ စုစုပေါင်း (Total) သာ ပေါင်း၍ General Ledger ရှိ Discount Allowed account သို့ ပို့သည်။"
        }
    ];

    const container = document.getElementById('quiz-container');
    questions.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'q-card';
        card.innerHTML = `
            <div class="q-title">${item.q}</div>
            <div class="mm-text">${item.mmQ}</div>
            <button class="btn-toggle" onclick="toggleAnswer(${index}, this)">Show Answer</button>
            <div class="answer-box" id="ans-${index}">
                <div class="en-text"><strong>Answer:</strong> ${item.a}</div>
                <div class="mm-text"><strong>အဖြေ:</strong> ${item.mmA}</div>
            </div>
        `;
        container.appendChild(card);
    });

    function toggleAnswer(idx, btn) {
        const ans = document.getElementById(`ans-${idx}`);
        if (ans.style.display === 'block') {
            ans.style.display = 'none';
            btn.textContent = 'Show Answer';
        } else {
            ans.style.display = 'block';
            btn.textContent = 'Hide Answer';
        }
    }

    // Expose toggleAnswer to global window scope for inline onclick handlers
    window.toggleAnswer = toggleAnswer;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAccaCashBook);
  } else {
    initAccaCashBook();
  }
})();
