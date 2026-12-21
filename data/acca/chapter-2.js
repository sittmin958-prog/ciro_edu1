window.registerChapter("acca-ch2", {
  explain: `
    <div style="line-height: 1.75;">
      <h4 style="color:#1e3a8a;margin-bottom:8px;">1.1 Introduction to Double-Entry Bookkeeping (နှစ်ထပ်စာရင်းသွင်းစနစ် မိတ်ဆက်)</h4>
      <p><strong>EN:</strong> Financial transactions are entered into the general ledger accounts using double-entry bookkeeping. Every financial transaction gives rise to two accounting entries, a debit and a credit entry, in different ledger accounts. The total debit value always equals the total credit value in the ledger accounts at any time.</p>
      <p><strong>MM:</strong> ဘဏ္ဍာရေးဆိုင်ရာ အရောင်းအဝယ်လုပ်ဆောင်မှုများ (Financial transactions) ကို နှစ်ထပ်စာရင်းသွင်းစနစ် (Double-entry bookkeeping) အသုံးပြု၍ အထွေထွေလက်ဂျာစာရင်းများ ထဲသို့ ထည့်သွင်းမှတ်တမ်းတင်ပါသည်။ အရောင်းအဝယ်တိုင်းသည် Debit entry နှင့် Credit entry နှစ်ခုကို ဖြစ်ပေါ်စေပြီး စုစုပေါင်း Debit နှင့် Credit တန်ဖိုး အမြဲတမ်း ညီမျှနေပါသည်။</p>

      <h4 style="color:#1e3a8a;margin:16px 0 8px;">1.2 Journal Entries (ဂျာနယ်စာရင်းသွင်းမှုများ)</h4>
      <p><strong>EN:</strong> Journal entries specify which accounts should be debited and which should be credited when a transaction is posted to the ledger accounts, along with a narrative explaining the transaction.</p>
      <div style="background:#0f172a;color:#f8fafc;padding:12px 16px;border-radius:10px;font-family:monospace;margin:10px 0;">
        <span style="color:#6ee7b7;">Dr: Cash $100</span> // <span style="color:#fcd34d;">Cr: Sales $100</span><br/>
        <span style="color:#cbd5e1;">Being a cash sale. (ငွေသားဖြင့် ရောင်းချခြင်းဖြစ်ပါသည်။)</span>
      </div>

      <h4 style="color:#1e3a8a;margin:16px 0 8px;">DEAD CLIC Rules (အလွယ်မှတ်နည်း)</h4>
      <ul>
        <li><strong>DEAD (တိုးလျှင် Debit / လျော့လျှင် Credit):</strong> <strong>E</strong>xpenses, <strong>A</strong>ssets, <strong>D</strong>rawings</li>
        <li><strong>CLIC (တိုးလျှင် Credit / လျော့လျှင် Debit):</strong> <strong>L</strong>iabilities, <strong>I</strong>ncome, <strong>C</strong>apital</li>
      </ul>

      <h4 style="color:#1e3a8a;margin:16px 0 8px;">Example 3 Summary</h4>
      <ol>
        <li><strong>Owner puts $20,000 into business bank account:</strong> Dr Bank $20,000 / Cr Capital $20,000</li>
        <li><strong>Purchased furniture for $1,500 paid from bank:</strong> Dr Furniture $1,500 / Cr Bank $1,500</li>
        <li><strong>Purchases designer dresses on credit for $700:</strong> Dr Purchases $700 / Cr Payables $700</li>
        <li><strong>Dresses worth $100 sold to Manisha for $300 cash:</strong> Dr Cash $300 / Cr Sales $300</li>
      </ol>
    </div>
  `,
  qa: [
    { q: "What is double-entry bookkeeping?", a: "Every financial transaction creates two entries—a debit and a credit—in different ledger accounts so total debits always equal total credits." },
    { q: "What is the golden rule regarding total debits and total credits?", a: "The total value of debits must always equal the total value of credits at any time." },
    { q: "What is the purpose of a journal entry?", a: "To specify which accounts should be debited and credited, the values, and a narrative explaining the transaction." },
    { q: "What is a narrative in a journal entry?", a: "A brief description under a journal entry explaining what the transaction is (e.g., 'Being a cash sale')." },
    { q: "Which accounts are increased by a Debit entry? (DEAD)", a: "Expenses, Assets, and Drawings." },
    { q: "Which accounts are increased by a Credit entry? (CLIC)", a: "Liabilities, Income, and Capital." },
    { q: "Owner invests $5,000 cash into business bank account?", a: "Dr: Bank $5,000 / Cr: Capital $5,000." },
    { q: "Does buying a delivery van for cash change total Assets?", a: "No. One asset (Motor Vehicle) increases while another (Cash) decreases by the same amount." },
    { q: "Buying goods for resale on credit?", a: "Dr: Purchases (Expense) / Cr: Payables (Current Liability)." },
    { q: "What happens when you debit a Liability account?", a: "The liability decreases." },
    { q: "Difference between Cash Sale and Credit Sale?", a: "Both credit Sales. Cash sale debits Cash/Bank; Credit sale debits Trade Receivables." },
    { q: "Owner withdraws cash for personal use (Drawings)?", a: "Dr: Drawings / Cr: Cash." },
    { q: "Goods returned by credit customer (Sales returns)?", a: "Dr: Sales returns / Cr: Trade Receivables." },
    { q: "Purpose of a Trial Balance?", a: "To summarize ledger balances and check that total debits equal total credits." },
    { q: "Which side of a T-account is Debit and Credit?", a: "Left-hand side is Debit (Dr); right-hand side is Credit (Cr)." }
  ],
  exercises: [
    { question: "Cash Sale (ငွေသားဖြင့် ရောင်းချခြင်း):", options: ["Dr Cash / Cr Sales", "Dr Sales / Cr Cash", "Dr Trade Receivables / Cr Sales"], answer: 0 },
    { question: "Credit Sale (အကြွေးဖြင့် ရောင်းချခြင်း):", options: ["Dr Cash / Cr Sales", "Dr Trade Receivables / Cr Sales", "Dr Sales / Cr Trade Payables"], answer: 1 },
    { question: "Receive Bank Loan (ဘဏ်ချေးငွေ ရရှိခြင်း):", options: ["Dr Bank Loan / Cr Bank", "Dr Bank / Cr Bank Loan", "Dr Cash / Cr Capital"], answer: 1 },
    { question: "Receive Payment from Credit Customer:", options: ["Dr Cash / Cr Trade Receivables", "Dr Trade Receivables / Cr Cash", "Dr Sales / Cr Cash"], answer: 0 },
    { question: "Payment to Supplier:", options: ["Dr Cash / Cr Trade Payables", "Dr Trade Payables / Cr Cash", "Dr Purchases / Cr Cash"], answer: 1 },
    { question: "Cash Purchase (ငွေသားဖြင့် ဝယ်ယူခြင်း):", options: ["Dr Cash / Cr Purchases", "Dr Purchases / Cr Cash", "Dr Purchases / Cr Trade Payables"], answer: 1 },
    { question: "Credit Purchase (အကြွေးဖြင့် ဝယ်ယူခြင်း):", options: ["Dr Purchases / Cr Trade Payables", "Dr Trade Payables / Cr Purchases", "Dr Purchases / Cr Cash"], answer: 0 },
    { question: "Repayment of Bank Loan:", options: ["Dr Bank / Cr Bank Loan", "Dr Bank Loan / Cr Bank", "Dr Bank Loan / Cr Cash Sales"], answer: 1 }
  ]
});
