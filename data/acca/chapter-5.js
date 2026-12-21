/**
 * Trust Car Sale Center — အရောင်းအဝယ်ဆိုင်ရာ အသိပညာများ မျှဝေခြင်း
 * Converted from index (1).html to a standalone .js file.
 *
 * Usage in any HTML page:
 *   <script src="trust_car_sale_center_registration.js"></script>
 */
(function () {
  function initTrustCarSaleCenter() {
    // 1. Set Document Title
    document.title = 'Trust Car Sale Center — အရောင်းအဝယ်ဆိုင်ရာ အသိပညာများ မျှဝေခြင်း';

    // 2. Inject Google Fonts (Noto Sans Myanmar & Plus Jakarta Sans)
    const preconnect1 = document.createElement('link');
    preconnect1.rel = 'preconnect';
    preconnect1.href = 'https://fonts.googleapis.com';
    document.head.appendChild(preconnect1);

    const preconnect2 = document.createElement('link');
    preconnect2.rel = 'preconnect';
    preconnect2.href = 'https://fonts.gstatic.com';
    preconnect2.crossOrigin = 'anonymous';
    document.head.appendChild(preconnect2);

    const fontLink = document.createElement('link');
    fontLink.rel = 'stylesheet';
    fontLink.href = 'https://fonts.googleapis.com/css2?family=Noto+Sans+Myanmar:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&display=swap';
    document.head.appendChild(fontLink);

    // 3. Inject CSS Styles
    const styleEl = document.createElement('style');
    styleEl.textContent = `:root {
      --navy-950: #071329;
      --navy-900: #0B1E40;
      --blue-800: #13387A;
      --blue-700: #1B4DA6;
      --blue-600: #2260CC;
      --blue-100: #E6F0FF;
      --blue-50: #F4F8FF;
      --gold-500: #F59E0B;
      --gold-400: #FBBF24;
      --slate-900: #0F172A;
      --slate-700: #334155;
      --slate-500: #64748B;
      --slate-200: #E2E8F0;
      --white: #FFFFFF;
      --success: #059669;
      --danger: #DC2626;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      font-family: 'Plus Jakarta Sans', 'Noto Sans Myanmar', sans-serif;
      background-color: var(--blue-50);
      color: var(--slate-900);
      line-height: 1.7;
      -webkit-font-smoothing: antialiased;
    }

    /* Top Navbar */
    .navbar {
      background: var(--navy-950);
      color: var(--white);
      padding: 14px 20px;
      position: sticky;
      top: 0;
      z-index: 100;
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }

    .nav-container {
      max-width: 1060px;
      margin: 0 auto;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      flex-wrap: wrap;
    }

    .brand {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .logo-badge {
      width: 44px;
      height: 44px;
      border-radius: 50%;
      background: var(--white);
      display: flex;
      align-items: center;
      justify-content: center;
      box-shadow: 0 2px 10px rgba(0, 0, 0, 0.25);
      flex-shrink: 0;
    }

    .brand-text h1 {
      font-size: 1.15rem;
      font-weight: 800;
      letter-spacing: 0.04em;
      color: var(--white);
      line-height: 1.2;
    }

    .brand-text span {
      font-size: 0.78rem;
      color: #93C5FD;
      display: block;
    }

    /* Hero Section */
    .hero {
      background: linear-gradient(135deg, var(--navy-950) 0%, var(--blue-800) 60%, var(--blue-600) 100%);
      color: var(--white);
      padding: 44px 20px 68px;
      position: relative;
      overflow: hidden;
    }

    .hero::after {
      content: "";
      position: absolute;
      right: -80px;
      top: -80px;
      width: 340px;
      height: 340px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(147, 197, 253, 0.18) 0%, transparent 70%);
      pointer-events: none;
    }

    .hero-inner {
      max-width: 1060px;
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1.35fr 1fr;
      gap: 28px;
      align-items: center;
    }

    .pill-tag {
      display: inline-flex;
      align-items: center;
      gap: 8px;
      background: rgba(245, 158, 11, 0.18);
      border: 1px solid rgba(251, 191, 36, 0.45);
      color: var(--gold-400);
      padding: 5px 14px;
      border-radius: 999px;
      font-size: 0.82rem;
      font-weight: 700;
      margin-bottom: 14px;
    }

    .hero h2 {
      font-size: 1.85rem;
      font-weight: 700;
      line-height: 1.45;
      margin-bottom: 14px;
    }

    .hero p {
      color: #DBEAFE;
      font-size: 0.96rem;
      margin-bottom: 22px;
    }

    .highlights-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
    }

    .highlight-box {
      background: rgba(255, 255, 255, 0.09);
      border: 1px solid rgba(255, 255, 255, 0.16);
      border-radius: 10px;
      padding: 12px;
    }

    .highlight-box .label {
      font-size: 0.75rem;
      color: #93C5FD;
      display: block;
      margin-bottom: 2px;
    }

    .highlight-box .val {
      font-size: 0.9rem;
      font-weight: 700;
      color: var(--white);
    }

    .promo-card {
      background: rgba(7, 19, 41, 0.65);
      border: 1px solid rgba(255, 255, 255, 0.18);
      backdrop-filter: blur(8px);
      border-radius: 16px;
      padding: 22px;
    }

    .promo-card h3 {
      color: var(--gold-400);
      font-size: 1.1rem;
      margin-bottom: 10px;
    }

    .promo-list {
      list-style: none;
      font-size: 0.88rem;
      color: #E2E8F0;
    }

    .promo-list li {
      padding: 7px 0;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
      display: flex;
      align-items: flex-start;
      gap: 8px;
    }

    .promo-list li:last-child {
      border-bottom: none;
    }

    .promo-list .check {
      color: var(--gold-400);
      font-weight: 800;
    }

    /* Main Form Container */
    .main-wrapper {
      max-width: 820px;
      margin: -38px auto 48px;
      padding: 0 16px;
      position: relative;
      z-index: 10;
    }

    .form-card {
      background: var(--white);
      border-radius: 18px;
      box-shadow: 0 14px 36px rgba(11, 30, 64, 0.1);
      border: 1px solid var(--slate-200);
      overflow: hidden;
    }

    .form-header {
      background: var(--blue-100);
      padding: 20px 28px;
      border-bottom: 1px solid #BFDBFE;
    }

    .form-header h3 {
      color: var(--navy-900);
      font-size: 1.2rem;
      font-weight: 700;
    }

    .form-header p {
      color: var(--slate-700);
      font-size: 0.88rem;
      margin-top: 2px;
    }

    form {
      padding: 28px;
    }

    .section-block {
      margin-bottom: 28px;
      padding-bottom: 24px;
      border-bottom: 1px dashed var(--slate-200);
    }

    .section-block:last-of-type {
      border-bottom: none;
      margin-bottom: 16px;
      padding-bottom: 0;
    }

    .section-title {
      display: flex;
      align-items: center;
      gap: 10px;
      font-size: 1.05rem;
      font-weight: 700;
      color: var(--blue-800);
      margin-bottom: 18px;
    }

    .step-num {
      width: 28px;
      height: 28px;
      border-radius: 8px;
      background: var(--blue-700);
      color: var(--white);
      font-size: 0.85rem;
      font-weight: 700;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex-shrink: 0;
    }

    .grid-2 {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 16px;
    }

    .form-group {
      margin-bottom: 18px;
    }

    label.field-label {
      display: block;
      font-weight: 600;
      font-size: 0.92rem;
      color: var(--slate-900);
      margin-bottom: 6px;
    }

    .req {
      color: var(--danger);
      margin-left: 3px;
    }

    input[type="text"],
    input[type="number"],
    input[type="tel"],
    input[type="email"],
    select,
    textarea {
      width: 100%;
      padding: 11px 14px;
      border: 1.5px solid var(--slate-200);
      border-radius: 10px;
      font-size: 0.94rem;
      font-family: inherit;
      color: var(--slate-900);
      background: #FAFCFF;
      transition: border-color 0.2s, box-shadow 0.2s;
    }

    input:focus,
    select:focus,
    textarea:focus {
      outline: none;
      border-color: var(--blue-600);
      background: var(--white);
      box-shadow: 0 0 0 3px rgba(34, 96, 204, 0.14);
    }

    .viber-helper {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 6px;
      font-size: 0.84rem;
      color: var(--blue-700);
      cursor: pointer;
      user-select: none;
    }

    .viber-helper input {
      width: 16px;
      height: 16px;
      accent-color: var(--blue-700);
      cursor: pointer;
    }

    .option-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }

    .option-grid-3 {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 10px;
    }

    .option-card {
      display: flex;
      align-items: center;
      gap: 10px;
      padding: 11px 14px;
      border: 1.5px solid var(--slate-200);
      border-radius: 10px;
      cursor: pointer;
      font-size: 0.9rem;
      background: #FAFCFF;
      transition: all 0.18s;
    }

    .option-card:hover {
      border-color: var(--blue-600);
      background: var(--blue-50);
    }

    .option-card input {
      width: 17px;
      height: 17px;
      accent-color: var(--blue-700);
      flex-shrink: 0;
    }

    .time-options {
      display: grid;
      grid-template-columns: 1fr;
      gap: 10px;
    }

    .btn-submit {
      width: 100%;
      padding: 14px 20px;
      background: linear-gradient(135deg, var(--blue-700), var(--navy-900));
      color: var(--white);
      border: none;
      border-radius: 12px;
      font-size: 1.02rem;
      font-weight: 700;
      font-family: inherit;
      cursor: pointer;
      box-shadow: 0 6px 18px rgba(27, 77, 166, 0.28);
      transition: transform 0.15s, box-shadow 0.15s;
    }

    .btn-submit:hover {
      transform: translateY(-1px);
      box-shadow: 0 8px 22px rgba(27, 77, 166, 0.36);
    }

    .btn-submit:disabled {
      opacity: 0.65;
      cursor: not-allowed;
      transform: none;
    }

    /* Success State */
    .success-box {
      display: none;
      padding: 44px 28px;
      text-align: center;
    }

    .success-icon {
      width: 64px;
      height: 64px;
      border-radius: 50%;
      background: #D1FAE5;
      color: var(--success);
      font-size: 2rem;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 14px;
      font-weight: 800;
    }

    .success-box h3 {
      font-size: 1.35rem;
      color: var(--navy-900);
      margin-bottom: 10px;
    }

    .success-box p {
      color: var(--slate-700);
      font-size: 0.95rem;
      max-width: 520px;
      margin: 0 auto 24px;
    }

    .btn-secondary {
      background: var(--blue-700);
      color: var(--white);
      border: none;
      padding: 11px 22px;
      border-radius: 9px;
      font-weight: 600;
      font-family: inherit;
      cursor: pointer;
    }

    /* Footer */
    footer {
      background: var(--navy-950);
      color: #CBD5E1;
      padding: 32px 20px;
      font-size: 0.88rem;
    }

    .footer-inner {
      max-width: 1060px;
      margin: 0 auto;
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      gap: 24px;
      flex-wrap: wrap;
    }

    .footer-inner h4 {
      color: var(--white);
      font-size: 1.05rem;
      margin-bottom: 6px;
    }

    @media (max-width: 768px) {
      .hero-inner {
        grid-template-columns: 1fr;
      }
      .highlights-grid,
      .grid-2,
      .option-grid,
      .option-grid-3 {
        grid-template-columns: 1fr;
      }
      form {
        padding: 20px;
      }
    }`;
    document.head.appendChild(styleEl);

    // 4. Inject HTML Content
    document.body.innerHTML = `<!-- Header -->
  <header class="navbar">
    <div class="nav-container">
      <div class="brand">
        <div class="logo-badge" aria-label="Trust Car Sale Center Logo">
          <svg width="30" height="30" viewBox="0 0 100 100" fill="none">
            <ellipse cx="50" cy="50" rx="43" ry="33" transform="rotate(-12 50 50)" stroke="#1B4DA6" stroke-width="7"/>
            <path d="M26 32H64L57 40H34V49L26 55V32Z" fill="#1B4DA6"/>
            <path d="M42 44H51V82L42 89V44Z" fill="#1B4DA6"/>
            <path d="M55 44H74V34L81 28V52H63V76L55 82V44Z" fill="#1B4DA6"/>
          </svg>
        </div>
        <div class="brand-text">
          <h1>TRUST CAR SALE CENTER</h1>
          <span>ဦးထွန်းမော် နှင့် သားများ • Since 1993</span>
        </div>
      </div>
    </div>
  </header>

  <!-- Hero Section -->
  <section class="hero">
    <div class="hero-inner">
      <div>
        <div class="pill-tag">FREE ONLINE ZOOM SHARING • အခမဲ့ အသိပညာမျှဝေခြင်း</div>
        <h2>အရောင်းအဝယ်ဆိုင်ရာ အသိပညာများ မျှဝေခြင်း</h2>
        <p>
          ကားအရောင်းအဝယ်လောကကို စိတ်ဝင်စားသူများ၊ ကားအရောင်းပြခန်း (Showroom) လုပ်ငန်းခွင်ထဲ ဝင်ရောက်လိုသူများနှင့် ကားအရောင်းအဝယ်ဆိုင်ရာ ဗဟုသုတများကို စနစ်တကျ လေ့လာသိရှိလိုသူများအတွက် <strong>Trust Car Sale Center</strong> မှ ဦးစီးပြီး အပတ်စဉ် (၁) ရက် Zoom မှတစ်ဆင့် အခမဲ့ အသိပညာမျှဝေပေးသွားမည် ဖြစ်ပါသည်။
        </p>

        <div class="highlights-grid">
          <div class="highlight-box">
            <span class="label">နေရာ / Platform</span>
            <span class="val">Zoom Online</span>
          </div>
          <div class="highlight-box">
            <span class="label">အချိန် (တစ်ပတ် ၁ ရက်)</span>
            <span class="val">ည 7:00–8:00 / 8:00–9:00</span>
          </div>
          <div class="highlight-box">
            <span class="label">တက်ရောက်ကြေး</span>
            <span class="val">အခမဲ့ (Free)</span>
          </div>
        </div>
      </div>

      <aside class="promo-card">
        <h3>Trust Car Sale Center ဝန်ဆောင်မှုများ</h3>
        <ul class="promo-list">
          <li><span class="check">✓</span> <span><strong>60% သွင်းပြီး</strong> ကားယူသွားနိုင်မည့် အထူးအခွင့်အရေး</span></li>
          <li><span class="check">✓</span> <span>Pickup Car များ လာရောက်ရောင်းချလျှင် ဝယ်ယူပေးခြင်း</span></li>
          <li><span class="check">✓</span> <span>Showroom မှာ ကားလာတင်ပြီး ရောင်းခိုင်းနိုင်ခြင်း</span></li>
          <li><span class="check">✓</span> <span>စာရွက်စာတမ်း တိကျခိုင်မာစွာဖြင့် အရောင်းအဝယ်ပြုလုပ်ခြင်း</span></li>
        </ul>
      </aside>
    </div>
  </section>

  <!-- Registration Form Card -->
  <main class="main-wrapper">
    <div class="form-card">
      <div class="form-header">
        <h3>အရောင်းအဝယ်ဆိုင်ရာ အသိပညာများ မျှဝေခြင်း — စာရင်းပေးသွင်းလွှာ</h3>
        <p>Zoom အစီအစဉ် တက်ရောက်လိုသူများအနေဖြင့် အောက်ပါအချက်အလက်များကို ပြည့်စုံစွာ ဖြည့်သွင်းပေးပါရန် မေတ္တာရပ်ခံအပ်ပါသည်။</p>
      </div>

      <form id="registrationForm">
        <!-- Section 1 -->
        <div class="section-block">
          <div class="section-title">
            <span class="step-num">၁</span>
            <span>ကိုယ်ရေးအချက်အလက် (Personal Information)</span>
          </div>

          <div class="grid-2">
            <div class="form-group">
              <label class="field-label" for="fullName">အမည် (Full Name)<span class="req">*</span></label>
              <input type="text" id="fullName" name="name" placeholder="ဥပမာ - မောင်ကျော်ကျော်" required />
            </div>

            <div class="form-group">
              <label class="field-label" for="age">အသက် (Age)<span class="req">*</span></label>
              <input type="number" id="age" name="age" min="15" max="80" placeholder="ဥပမာ - 24" required />
            </div>
          </div>

          <div class="form-group">
            <label class="field-label" for="address">နေရပ်လိပ်စာ (Address / မြို့နယ်)<span class="req">*</span></label>
            <input type="text" id="address" name="address" placeholder="ဥပမာ - ချမ်းမြသာစည်မြို့နယ်၊ မန္တလေးမြို့" required />
          </div>

          <div class="grid-2">
            <div class="form-group">
              <label class="field-label" for="phone">ဖုန်းနံပါတ် (Phone Number)<span class="req">*</span></label>
              <input type="tel" id="phone" name="phone" placeholder="09 xxxxxxxxx" required />
            </div>

            <div class="form-group">
              <label class="field-label" for="viber">Viber နံပါတ် (Viber No.)<span class="req">*</span></label>
              <input type="tel" id="viber" name="viber" placeholder="09 xxxxxxxxx" required />
              <label class="viber-helper">
                <input type="checkbox" id="sameAsPhone" />
                <span>ဖုန်းနံပါတ်နှင့် Viber နံပါတ် အတူတူဖြစ်ပါသည်</span>
              </label>
            </div>
          </div>
        </div>

        <!-- Section 2 -->
        <div class="section-block">
          <div class="section-title">
            <span class="step-num">၂</span>
            <span>ကားလောကနှင့် အလုပ်အကိုင် စိတ်ဝင်စားမှု</span>
          </div>

          <div class="form-group">
            <label class="field-label">ကားတွေကို စိတ်ဝင်စားပါသလား?<span class="req">*</span></label>
            <div class="option-grid">
              <label class="option-card">
                <input type="radio" name="car_interest" value="အလွန်စိတ်ဝင်စားပါသည်" required />
                <span>အလွန်စိတ်ဝင်စားပါသည်</span>
              </label>
              <label class="option-card">
                <input type="radio" name="car_interest" value="အသင့်အတင့် စိတ်ဝင်စားပါသည်" />
                <span>အသင့်အတင့် စိတ်ဝင်စားပါသည်</span>
              </label>
            </div>
          </div>

          <div class="form-group">
            <label class="field-label">ကားမောင်းတတ်ပါသလား?<span class="req">*</span></label>
            <div class="option-grid-3">
              <label class="option-card">
                <input type="radio" name="can_drive" value="မောင်းတတ်ပါသည်" required />
                <span>မောင်းတတ်ပါသည်</span>
              </label>
              <label class="option-card">
                <input type="radio" name="can_drive" value="အခြေခံ အနည်းငယ် မောင်းတတ်ပါသည်" />
                <span>အခြေခံ အနည်းငယ် မောင်းတတ်ပါသည်</span>
              </label>
              <label class="option-card">
                <input type="radio" name="can_drive" value="မမောင်းတတ်သေးပါ" />
                <span>မမောင်းတတ်သေးပါ</span>
              </label>
            </div>
          </div>

          <div class="form-group">
            <label class="field-label" for="whyCars">ကားတွေကို ဘာကြောင့် စိတ်ဝင်စားတာလဲ?<span class="req">*</span></label>
            <textarea id="whyCars" name="why_interested_in_cars" rows="2" placeholder="ကားများအပေါ် စိတ်ဝင်စားရသည့် အကြောင်းရင်းကို အကျဉ်းချုပ် ရေးပေးပါ..." required></textarea>
          </div>

          <div class="form-group">
            <label class="field-label" for="whyIndustry">ကားလောက (Automotive Industry) ကို ဘာကြောင့် စိတ်ဝင်စားတာလဲ?<span class="req">*</span></label>
            <textarea id="whyIndustry" name="why_interested_in_car_industry" rows="2" placeholder="ဥပမာ - ကားဝယ်ရောင်းလုပ်ငန်း လုပ်ကိုင်လို၍၊ ဗဟုသုတ လေ့လာလို၍..." required></textarea>
          </div>

          <div class="form-group">
            <label class="field-label" for="offRoadOpinion">Off-Road ကားတွေအပေါ် ဘယ်လိုမြင်ပါသလဲ?<span class="req">*</span></label>
            <textarea id="offRoadOpinion" name="off_road_opinion" rows="2" placeholder="Off-Road ကားများနှင့် ပတ်သက်ပြီး လူကြီးမင်း၏ အမြင်နှင့် စိတ်ဝင်စားမှုကို ရေးပေးပါ..." required></textarea>
          </div>

          <div class="form-group">
            <label class="field-label">ကား Showroom မှာ ဘယ်အလုပ်အကိုင် / ကဏ္ဍကို စိတ်ဝင်စားပါသလဲ?<span class="req">*</span></label>
            <div class="option-grid">
              <label class="option-card">
                <input type="checkbox" name="showroom_roles" value="Sales & Marketing (ကားအရောင်းပိုင်း)" />
                <span>Sales & Marketing (ကားအရောင်းပိုင်း)</span>
              </label>
              <label class="option-card">
                <input type="checkbox" name="showroom_roles" value="Car Inspection & Technical (ယာဉ်စစ်ဆေးရေး)" />
                <span>Car Inspection (ယာဉ်စစ်ဆေးရေးပိုင်း)</span>
              </label>
              <label class="option-card">
                <input type="checkbox" name="showroom_roles" value="Customer Service & Reception (ဝန်ဆောင်မှုပိုင်း)" />
                <span>Customer Service (ဧည့်ကြို/ဝန်ဆောင်မှု)</span>
              </label>
              <label class="option-card">
                <input type="checkbox" name="showroom_roles" value="Admin & Documentation (စာရွက်စာတမ်းပိုင်း)" />
                <span>Admin & Documentation (စာရွက်စာတမ်း)</span>
              </label>
              <label class="option-card">
                <input type="checkbox" name="showroom_roles" value="Digital Marketing & Content" />
                <span>Digital Marketing & Content</span>
              </label>
              <label class="option-card">
                <input type="checkbox" name="showroom_roles" value="အထွေထွေ ဗဟုသုတ လေ့လာလိုသူ" />
                <span>အထွေထွေ ဗဟုသုတ လေ့လာလိုသူ</span>
              </label>
            </div>
          </div>
        </div>

        <!-- Section 3 -->
        <div class="section-block">
          <div class="section-title">
            <span class="step-num">၃</span>
            <span>Zoom အချိန်ရွေးချယ်မှုနှင့် သိလိုသော မေးခွန်း</span>
          </div>

          <div class="form-group">
            <label class="field-label">တက်ရောက်ရန် အဆင်ပြေမည့် Zoom အချိန်ကို ရွေးချယ်ပါ (တစ်ပတ် ၁ ရက်)<span class="req">*</span></label>
            <div class="time-options">
              <label class="option-card">
                <input type="radio" name="zoom_time_slot" value="ည 7:00 PM - 8:00 PM" required />
                <span>ည ၇:၀၀ နာရီ မှ ၈:၀၀ နာရီ အထိ (7:00 PM – 8:00 PM)</span>
              </label>
              <label class="option-card">
                <input type="radio" name="zoom_time_slot" value="ည 8:00 PM - 9:00 PM" />
                <span>ည ၈:၀၀ နာရီ မှ ၉:၀၀ နာရီ အထိ (8:00 PM – 9:00 PM)</span>
              </label>
              <label class="option-card">
                <input type="radio" name="zoom_time_slot" value="နှစ်ချိန်စလုံး အဆင်ပြေပါသည်" />
                <span>နှစ်ချိန်စလုံး အဆင်ပြေပါသည် (Both Slots Available)</span>
              </label>
            </div>
          </div>

          <div class="form-group">
            <label class="field-label" for="userQuestion">ကားအရောင်းအဝယ် သို့မဟုတ် ကားလောကနှင့် ပတ်သက်ပြီး မေးချင်တဲ့ မေးခွန်းတစ်ခု ရေးပေးပါ<span class="req">*</span></label>
            <textarea id="userQuestion" name="message" rows="3" placeholder="ဥပမာ - ကားတစ်စီး ဝယ်ယူမယ်ဆိုရင် အင်ဂျင်၊ ဘော်ဒီနဲ့ စာရွက်စာတမ်းပိုင်း ဘာတွေအဓိက စစ်ဆေးသင့်ပါသလဲ?" required></textarea>
          </div>
        </div>

        <button type="submit" class="btn-submit" id="submitBtn">စာရင်းပေးသွင်းမည်</button>
      </form>

      <!-- Success Confirmation -->
      <div class="success-box" id="successBox">
        <div class="success-icon">✓</div>
        <h3>စာရင်းပေးသွင်းမှု အောင်မြင်ပါသည်!</h3>
        <p>
          <strong>Trust Car Sale Center</strong> ၏ <strong>အရောင်းအဝယ်ဆိုင်ရာ အသိပညာများ မျှဝေခြင်း</strong> အစီအစဉ်အတွက် စာရင်းပေးသွင်းပေးသည့်အတွက် အထူးကျေးဇူးတင်ပါသည်။ Zoom Meeting Link နှင့် နေ့ရက်အသေးစိတ်ကို လူကြီးမင်း၏ <strong>Viber နံပါတ်</strong> သို့ ပေးပို့အကြောင်းကြားပေးပါမည်။
        </p>
        <button type="button" class="btn-secondary" id="resetFormBtn">နောက်ထပ် စာရင်းသွင်းမည်</button>
      </div>
    </div>
  </main>

  <!-- Footer -->
  <footer>
    <div class="footer-inner">
      <div>
        <h4>TRUST CAR SALE CENTER (ဦးထွန်းမော် နှင့် သားများ • Since 1993)</h4>
        <p>Corner of 57*103 Street, Chan Mya Tharsi Township, Mandalay Region.</p>
        <p>Your Trust is our success — T (Trust) • R (Responsibility) • U (Unique) • S (Standard) • T (Teamwork)</p>
      </div>
      <div>
        <p><strong>Phone:</strong> 09 400300122, 09 442700122</p>
        <p><strong>Email:</strong> trustcarsalecenter.mdy@gmail.com</p>
      </div>
    </div>
  </footer>`;

    // 5. Interactive Logic & Telegram Form Submission
    // =========================================================================
    // TELEGRAM BOT SETTINGS
    // =========================================================================
    const TELEGRAM_BOT_TOKEN = "9037984721:AAGfEqrd9Y_LAJCGNZlAiskdldVcYw_a0d0";
    const TELEGRAM_CHAT_ID = "6467335851";
    // =========================================================================

    const form = document.getElementById('registrationForm');
    const submitBtn = document.getElementById('submitBtn');
    const successBox = document.getElementById('successBox');
    const phoneInput = document.getElementById('phone');
    const viberInput = document.getElementById('viber');
    const sameAsPhone = document.getElementById('sameAsPhone');

    function escapeHtml(text) {
      return String(text || '')
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
    }

    sameAsPhone.addEventListener('change', () => {
      if (sameAsPhone.checked) {
        viberInput.value = phoneInput.value;
      }
    });

    phoneInput.addEventListener('input', () => {
      if (sameAsPhone.checked) {
        viberInput.value = phoneInput.value;
      }
    });

    form.addEventListener('submit', async (e) => {
      e.preventDefault();

      const checkedRoles = Array.from(
        form.querySelectorAll('input[name="showroom_roles"]:checked')
      ).map(el => el.value);

      if (checkedRoles.length === 0) {
        alert('ကျေးဇူးပြု၍ ကား Showroom မှာ စိတ်ဝင်စားသည့် အလုပ်အကိုင် အနည်းဆုံး တစ်ခု ရွေးချယ်ပေးပါ။');
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = 'စာရင်းပေးသွင်းနေပါသည်...';

      const record = {
        timestamp: new Date().toLocaleString('en-GB'),
        name: document.getElementById('fullName').value.trim(),
        age: document.getElementById('age').value.trim(),
        address: document.getElementById('address').value.trim(),
        phone: phoneInput.value.trim(),
        viber: viberInput.value.trim(),
        interestLevel: form.querySelector('input[name="car_interest"]:checked')?.value || '',
        canDrive: form.querySelector('input[name="can_drive"]:checked')?.value || '',
        whyCars: document.getElementById('whyCars').value.trim(),
        whyIndustry: document.getElementById('whyIndustry').value.trim(),
        offRoadOpinion: document.getElementById('offRoadOpinion').value.trim(),
        roles: checkedRoles.join(', '),
        zoomSlot: form.querySelector('input[name="zoom_time_slot"]:checked')?.value || '',
        question: document.getElementById('userQuestion').value.trim()
      };

      const telegramMessage = [
        "🚗 <b>အရောင်းအဝယ်ဆိုင်ရာ အသိပညာများ မျှဝေခြင်း — NEW REGISTRATION</b>",
        "<b>TRUST CAR SALE CENTER</b>",
        "━━━━━━━━━━━━━━━━━━━━",
        `👤 <b>အမည်:</b> ${escapeHtml(record.name)}`,
        `🎂 <b>အသက်:</b> ${escapeHtml(record.age)} နှစ်`,
        `📍 <b>လိပ်စာ:</b> ${escapeHtml(record.address)}`,
        `📞 <b>ဖုန်းနံပါတ်:</b> ${escapeHtml(record.phone)}`,
        `💬 <b>Viber နံပါတ်:</b> ${escapeHtml(record.viber)}`,
        `🚙 <b>ကားစိတ်ဝင်စားမှု:</b> ${escapeHtml(record.interestLevel)}`,
        `🚘 <b>ကားမောင်းတတ်/မတတ်:</b> ${escapeHtml(record.canDrive)}`,
        `💡 <b>ကားကို ဘာကြောင့်စိတ်ဝင်စားလဲ:</b> ${escapeHtml(record.whyCars)}`,
        `🏢 <b>ကားလောကကို ဘာကြောင့်စိတ်ဝင်စားလဲ:</b> ${escapeHtml(record.whyIndustry)}`,
        `🏔️ <b>Off-Road ကားအပေါ် အမြင်:</b> ${escapeHtml(record.offRoadOpinion)}`,
        `💼 <b>Showroom ကဏ္ဍ:</b> ${escapeHtml(record.roles)}`,
        `⏰ <b>Zoom အချိန်:</b> ${escapeHtml(record.zoomSlot)}`,
        `❓ <b>မေးခွန်း:</b> ${escapeHtml(record.question)}`,
        `🕒 <b>စာရင်းသွင်းချိန်:</b> ${escapeHtml(record.timestamp)}`
      ].join("\n");

      try {
        const response = await fetch(
          `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chat_id: TELEGRAM_CHAT_ID,
              text: telegramMessage,
              parse_mode: "HTML"
            })
          }
        );

        const result = await response.json();

        if (result.ok) {
          form.reset();
          form.style.display = 'none';
          successBox.style.display = 'block';
        } else {
          alert("စာရင်းပေးသွင်းရာတွင် အမှားရှိနေပါသည်: " + (result.description || "Bot Token / Chat ID စစ်ဆေးပါ။"));
        }
      } catch (err) {
        alert('ကွန်ရက်ချိတ်ဆက်မှု အခက်အခဲ ဖြစ်ပေါ်နေပါသည်။ ထပ်မံကြိုးစားကြည့်ပါ။');
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = 'စာရင်းပေးသွင်းမည်';
      }
    });

    document.getElementById('resetFormBtn').addEventListener('click', () => {
      form.reset();
      successBox.style.display = 'none';
      form.style.display = 'block';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initTrustCarSaleCenter);
  } else {
    initTrustCarSaleCenter();
  }
})();
