// ==========================================
// 1. SUPABASE CONFIGURATION
// ==========================================
const SUPABASE_URL = "https://zdvacujccwddtbjxsipe.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_VNmHpiXVgOjS0Q-_lr5T7w_zNedPI5U";
const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Fixed Admin Credentials
const ADMIN_EMAIL = "xixi510191@gmail.com";
const ADMIN_PASS = "PhyuT2442003?";

let currentUser = null;
let selectedBook = null;
let selectedChapter = null;
let activeTab = "explain";

// ==========================================
// CHAPTER FILE LOADER
// ==========================================
const CHAPTER_CACHE = {};

window.registerChapter = function (chapterId, content) {
  CHAPTER_CACHE[chapterId] = content;
};

function loadChapterFile(chapterId, filePath) {
  return new Promise((resolve, reject) => {
    if (CHAPTER_CACHE[chapterId]) {
      resolve(CHAPTER_CACHE[chapterId]);
      return;
    }
    const script = document.createElement("script");
    script.src = filePath;
    script.onload = () => {
      if (CHAPTER_CACHE[chapterId]) {
        resolve(CHAPTER_CACHE[chapterId]);
      } else {
        reject(new Error(`Chapter "${chapterId}" did not call registerChapter.`));
      }
    };
    script.onerror = () => reject(new Error(`Could not load ${filePath}`));
    document.body.appendChild(script);
  });
}

function generatePassword(email) {
  const prefix = email.split("@")[0].slice(0, 4).replace(/[^a-zA-Z0-9]/g, "c");
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789@#$";
  let rand = "";
  for (let i = 0; i < 6; i++) {
    rand += chars[Math.floor(Math.random() * chars.length)];
  }
  return `${prefix}_${rand}`;
}

// LOGIN HANDLER
document.getElementById("loginForm").addEventListener("submit", async function (e) {
  e.preventDefault();
  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const pass = document.getElementById("loginPassword").value;
  const errEl = document.getElementById("loginError");
  errEl.textContent = "Checking...";

  if (email === ADMIN_EMAIL.toLowerCase() && pass === ADMIN_PASS) {
    currentUser = { role: "admin", email: ADMIN_EMAIL, name: "Teacher Ciro" };
    errEl.textContent = "";
    showPanel("admin");
    return;
  }

  const { data, error } = await sb
    .from("ciro_students")
    .select("*")
    .eq("email", email)
    .eq("password", pass)
    .maybeSingle();

  if (error) {
    errEl.textContent = "Connection error. Please check your Supabase settings.";
    return;
  }

  if (data) {
    currentUser = { role: "student", email: data.email, name: data.name };
    errEl.textContent = "";
    showPanel("student");
  } else {
    errEl.textContent = "Invalid Gmail or password. Please contact Teacher Ciro.";
  }
});

function showPanel(role) {
  document.getElementById("loginSection").classList.add("hidden");
  document.getElementById("userControls").classList.remove("hidden");
  document.getElementById("currentUserBadge").textContent =
    role === "admin" ? "Admin: Ciro" : `Student: ${currentUser.name}`;

  if (role === "admin") {
    document.getElementById("adminPanel").classList.remove("hidden");
    document.getElementById("studentPanel").classList.add("hidden");
    renderAdminTables();
  } else {
    document.getElementById("studentPanel").classList.remove("hidden");
    document.getElementById("adminPanel").classList.add("hidden");
    renderBookSidebar();
  }
}

function logout() {
  currentUser = null;
  document.getElementById("loginForm").reset();
  document.getElementById("loginSection").classList.remove("hidden");
  document.getElementById("userControls").classList.add("hidden");
  document.getElementById("adminPanel").classList.add("hidden");
  document.getElementById("studentPanel").classList.add("hidden");
}

// ADMIN FUNCTIONS
document.getElementById("createStudentForm").addEventListener("submit", async function (e) {
  e.preventDefault();
  const name = document.getElementById("studentName").value.trim();
  const email = document.getElementById("studentEmail").value.trim().toLowerCase();
  const password = generatePassword(email);

  const { error } = await sb
    .from("ciro_students")
    .upsert({ name, email, password }, { onConflict: "email" });

  if (error) {
    alert("Failed to save student: " + error.message);
    return;
  }

  document.getElementById("genEmail").textContent = email;
  document.getElementById("genPass").textContent = password;
  document.getElementById("generatedResult").classList.remove("hidden");

  this.reset();
  renderAdminTables();
});

function copyCredentials() {
  const email = document.getElementById("genEmail").textContent;
  const pass = document.getElementById("genPass").textContent;
  navigator.clipboard.writeText(`Ciro-Edu Login\nGmail: ${email}\nPassword: ${pass}`);
  alert("Copied student login details!");
}

async function deleteStudent(email) {
  const { error } = await sb.from("ciro_students").delete().eq("email", email);
  if (error) {
    alert("Error removing student: " + error.message);
    return;
  }
  renderAdminTables();
}

async function renderAdminTables() {
  const sBody = document.getElementById("studentsTableBody");
  const rBody = document.getElementById("resultsTableBody");

  sBody.innerHTML = `<tr><td colspan="4">Loading students...</td></tr>`;
  rBody.innerHTML = `<tr><td colspan="5">Loading results...</td></tr>`;

  const { data: students, error: sErr } = await sb
    .from("ciro_students")
    .select("*")
    .order("created_at", { ascending: false });

  sBody.innerHTML = !sErr && students.length
    ? students.map((s) => `
      <tr>
        <td>${s.name}</td>
        <td>${s.email}</td>
        <td><code>${s.password}</code></td>
        <td><button class="btn btn-danger" onclick="deleteStudent('${s.email}')">Remove</button></td>
      </tr>`).join("")
    : `<tr><td colspan="4">${sErr ? "Error loading students." : "No students generated yet."}</td></tr>`;

  const { data: results, error: rErr } = await sb
    .from("ciro_results")
    .select("*")
    .order("created_at", { ascending: false });

  rBody.innerHTML = !rErr && results.length
    ? results.map((r) => `
      <tr>
        <td>${r.date}</td>
        <td>${r.email}</td>
        <td>${r.book}</td>
        <td>${r.chapter}</td>
        <td><strong>${r.score}</strong></td>
      </tr>`).join("")
    : `<tr><td colspan="5">${rErr ? "Error loading results." : "No exercise results recorded yet."}</td></tr>`;
}

// STUDENT FUNCTIONS
function renderBookSidebar() {
  const container = document.getElementById("bookList");
  container.innerHTML = CIRO_BOOKS.map((book) => `
    <div class="book-group">
      <div class="book-title">${book.title}</div>
      ${book.chapters.map((ch) => `
        <button class="chapter-btn ${selectedChapter?.id === ch.id ? "active" : ""}"
                onclick="selectChapter('${book.id}', '${ch.id}')">
          ${ch.title}
        </button>`).join("")}
    </div>`).join("");
}

async function selectChapter(bookId, chapterId) {
  selectedBook = CIRO_BOOKS.find((b) => b.id === bookId);
  selectedChapter = selectedBook.chapters.find((c) => c.id === chapterId);
  activeTab = "explain";
  renderBookSidebar();

  const viewer = document.getElementById("chapterViewer");
  viewer.innerHTML = `<div class="empty-state"><h3>Loading chapter...</h3></div>`;

  try {
    const content = await loadChapterFile(selectedChapter.id, selectedChapter.file);
    selectedChapter.explain = content.explain || "";
    selectedChapter.qa = content.qa || [];
    selectedChapter.exercises = content.exercises || [];
    renderChapterContent();
  } catch (err) {
    viewer.innerHTML = `<div class="empty-state"><h3 style="color:#be123c;">Error loading chapter file</h3><p>${err.message}</p></div>`;
  }
}

function switchTab(tab) {
  activeTab = tab;
  renderChapterContent();
}

function renderChapterContent() {
  const viewer = document.getElementById("chapterViewer");
  if (!selectedChapter) return;

  let bodyHtml = "";
  if (activeTab === "explain") {
    bodyHtml = `<div class="explain-box">${selectedChapter.explain}</div>`;
  } else if (activeTab === "qa") {
    bodyHtml = selectedChapter.qa.map((item, idx) => `
      <div class="qa-item">
        <p><strong>Q${idx + 1}:</strong> ${item.q}</p>
        <p style="margin-top:6px;color:#0b5d61;"><strong>A:</strong> ${item.a}</p>
      </div>`).join("");
  } else if (activeTab === "exercise") {
    bodyHtml = `
      <form id="exerciseForm">
        ${selectedChapter.exercises.map((ex, idx) => `
          <div class="exercise-item">
            <p><strong>${idx + 1}. ${ex.question}</strong></p>
            ${ex.options.map((opt, oIdx) => `
              <label class="option-label">
                <input type="radio" name="q${idx}" value="${oIdx}" required /> ${opt}
              </label>`).join("")}
          </div>`).join("")}
        <button type="submit" class="btn btn-primary">Submit Exercise</button>
      </form>
      <div id="exerciseScore"></div>`;
  }

  viewer.innerHTML = `
    <h3>${selectedBook.title} — ${selectedChapter.title}</h3>
    <div class="tabs">
      <button class="tab-btn ${activeTab === "explain" ? "active" : ""}" onclick="switchTab('explain')">📖 Explain</button>
      <button class="tab-btn ${activeTab === "qa" ? "active" : ""}" onclick="switchTab('qa')">💬 Question & Answer</button>
      <button class="tab-btn ${activeTab === "exercise" ? "active" : ""}" onclick="switchTab('exercise')">✍️ Exercise</button>
    </div>
    ${bodyHtml}
  `;

  if (activeTab === "exercise") {
    document.getElementById("exerciseForm").addEventListener("submit", submitExercise);
  }
}

async function submitExercise(e) {
  e.preventDefault();
  let correct = 0;
  selectedChapter.exercises.forEach((ex, idx) => {
    const val = document.querySelector(`input[name="q${idx}"]:checked`)?.value;
    if (parseInt(val) === ex.answer) correct++;
  });

  const total = selectedChapter.exercises.length;
  const scoreText = `${correct} / ${total}`;
  const scoreBox = document.getElementById("exerciseScore");
  scoreBox.innerHTML = `<div class="score-banner">Saving your result...</div>`;

  const { error } = await sb.from("ciro_results").insert([{
    date: new Date().toLocaleDateString(),
    email: currentUser.email,
    book: selectedBook.title,
    chapter: selectedChapter.title,
    score: scoreText
  }]);

  if (error) {
    scoreBox.innerHTML = `<div class="score-banner" style="background:#ffe4e6;color:#be123c;">You scored ${scoreText}, but there was an error saving to the database.</div>`;
    return;
  }

  scoreBox.innerHTML = `<div class="score-banner">🎉 You scored ${scoreText}! Your result has been synced to Teacher Ciro.</div>`;
}
