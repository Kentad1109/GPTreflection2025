// ------------------------------
// Data
// ------------------------------
const yearData = {
  profile: {
    name: "Kenta",
    role: "Waseda University · SEALS",
    theme: "A year of building, learning, and becoming more myself",
    first_use_month: "2025-01",
    estimated_hours: "250+",
    location: ["Sweden (Lund)", "Japan (Wakayama / Tokyo)"],
  },

  usage_breakdown: {
    "Study support (classes / readings / essays)": 22,
    "Career & job hunting strategy": 18,
    "Interview practice & scripts": 10,
    "Notion / systems & workflow design": 15,
    "Writing blogs & reflection notes": 8,
    "Travel planning & local experiences": 6,
    "Sports analysis (basketball / soccer)": 5,
    "Fitness & nutrition planning": 4,
    "English conversation & slang practice": 10,
    "Design / branding / logos": 2,
  },

  top_creations: [
    {
      title: "地方創生サイト『結の芽 – Yui no Me』",
      type: "Notion + Wraptas",
      impact: "地域に散らばる学生プロジェクトの情報を集約し、“見える化“した。",
      support:
        "データベース設計、タグ構造、都道府県・テーマ別の閲覧パターンを一緒に設計。",
    },
    {
      title: "オゾン層インタラクティブ教材サイト",
      type: "HTML / CSS / JavaScript + GitHub Pages",
      impact:
        "試験対策用のメモを、クリックして復習できる一つの“小さなプロダクト”に昇華。",
      support:
        "UI構成、ボタン遷移のバグ解決、“わかりやすいビジュアル化”のためのテキスト整理。",
    },
    {
      title: "就活用ストーリー & 志望動機ストック",
      type: "面接台本 / ES文章",
      impact:
        "LINEヤフー / Recruit / CyberAgentなどで使える、一本筋の通ったキャリア軸ができた。",
      support:
        "ガクチカ深掘り、Why this company / Why you を論理と感情の両方から構築。",
    },
    {
      title: "北欧幸福・留学体験ブログ",
      type: "Blog / Note",
      impact:
        "“北欧の幸せ観”を、日本の読者に伝わる言葉に翻訳し、自分の価値観も整理できた。",
      support:
        "構成案、導入のフック、見出し案、日常エピソードの入れ方などを一緒に設計。",
    },
    {
      title: "ヨーロッパ周遊 & 北欧旅行プラン",
      type: "Travel design",
      impact:
        "観光地を消化する旅ではなく、“自分がどう生きたいかを確かめる旅”として設計できた。",
      support:
        "オスロ・ウィーン・ブダペスト・ギリシャ・ポルトガルなどでの体験型プラン提案。",
    },
  ],

  moments: {
    most_saved:
      "“地方創生 × テクノロジー × 等身大のキャリア” という一本の軸が、就活の中で言語化された瞬間。",
    funniest:
      "「犠牲中じゃない、寄生虫です。」という日本語ツッコミが入った、Gisei-chu 事件。",
    hardest:
      "LINEヤフーの志望動機を、“受かるための正解”ではなく、“自分のWILL”ベースに書き直したプロセス。",
    mind_blown:
      "CursorとGitHubをつないで、『あ、自分でもプロダクト出せるんだ』と気づいたあの夜。",
    wholesome:
      "北欧と日本の幸福観から、“ちゃんと幸せな大人になりたい”という本音を一緒に整理した回。",
    chaotic_input:
      "WinキーがないMacで『Win+Vどれ？？？？』と聞いてきたのに、ちゃんとクリップボード履歴問題を解決していった一連のカオス。",
  },

  chapters: [
    {
      id: 1,
      title: "Curiosity",
      period: "Jan – Feb",
      summary:
        "英会話、ジム、ちょっとした疑問を投げてみるところから、“AIに聞く”習慣がスタート。",
    },
    {
      id: 2,
      title: "Discovery",
      period: "Mar – Apr",
      summary:
        "Notion・Wraptas・Cursorとつなげて、ChatGPTが“調べる道具”から“作る相棒”に変わり始めた時期。",
    },
    {
      id: 3,
      title: "Reinvention",
      period: "May – Jun",
      summary:
        "就活の軸を、『偏差値の高い会社』から『地方と世界をつなぐ自分のWILL』へとアップデート。",
    },
    {
      id: 4,
      title: "Mastery",
      period: "Jul – Dec",
      summary:
        "勉強・仕事・趣味・旅すべてでAIを自然に組み込むようになり、“情報”を“知識”に変える回路ができてきた。",
    },
  ],

  before_after: {
    english: {
      label: "English",
      before: "周りと比べて劣等感が強く、『ネイティブっぽさ』にこだわって空回りしがち。",
      after:
        "“ネイティブっぽく”よりも、“自分らしく伝える”英語にシフト。等身大の自分を許せるようになった。",
    },
    career: {
      label: "Career",
      before:
        "有名企業ランキングや他人の評価を基準に、『どこを受けるべきか』ばかりに悩んでいた。",
      after:
        "『地方創生 × テック × 教育 / 広告』という、自分の人生と地続きのキャリア像が見えてきた。",
    },
    tools: {
      label: "Tools / Systems",
      before:
        "Notion・Google Drive・日記アプリがバラバラで、『自分でもどこに何があるのか分からない』状態。",
      after:
        "タグやデータベース構造を意識して、情報を“流し込めば整理される”ような仕組みにアップデート。",
    },
    self_image: {
      label: "Self-image",
      before:
        "『失敗して笑われるくらいなら、表に出ない方がマシ』と思って、安全側に立ちがちだった。",
      after:
        "挑戦は恥ずかしさの先にあると理解して、『人前に出る自分』を少しずつ許せるようになった。",
    },
  },

  quotes: [
    "You didn’t just search. You built.",
    "Be yourself, unapologetically.",
    "Shock the world — but on your terms.",
    "地方創生は、情報の翻訳から始まる。",
    "挑戦は、恥ずかしいを越えた先にある。",
  ],

  manifesto: {
    headline: "I will build things that prove my life matters where I stand.",
    career_focus: [
      "地方創生 × 広告・DXで地域の“見え方”を変える",
      "SaaSスタートアップで泥臭いグロースを経験する",
      "Wakayamaを世界に翻訳するプレーヤーになる",
    ],
    skills_to_develop: ["Data storytelling", "Automation", "Brand strategy"],
    personal_theme: "挑戦の中心に、自分を置く。",
    habit_to_keep: "AIと毎日、小さく会話してアップデートを続ける。",
    fear_to_drop: "完璧になるまで動かない、という癖。",
  },
};

// ------------------------------
// Rendering
// ------------------------------
document.addEventListener("DOMContentLoaded", () => {
  renderHero();
  renderOverview();
  renderUsage();
  renderCreations();
  renderMoments();
  renderChapters();
  renderBeforeAfter();
  setupQuotes();
  renderManifesto();
  setupSectionObserver();
});

function renderHero() {
  const { name, role, theme, estimated_hours, location } = yearData.profile;
  document.getElementById("hero-title").textContent = `${name}'s Year with ChatGPT`;
  document.getElementById("hero-subtitle").textContent = theme;
  document.getElementById("hero-role").textContent = role;
  document.getElementById(
    "hero-hours"
  ).textContent = `${estimated_hours}+ hours together`;
  document.getElementById("hero-locations").textContent = location.join(" · ");
}

function renderOverview() {
  const { theme, first_use_month, estimated_hours, location } = yearData.profile;

  const start = new Date(first_use_month + "-01");
  const monthName = start.toLocaleString("en-US", { month: "long" });
  const startText = `${monthName} ${start.getFullYear()}`;

  document.getElementById("overview-theme").textContent = theme;
  document.getElementById("overview-start").textContent = startText;
  document.getElementById(
    "overview-hours"
  ).textContent = `${estimated_hours}+ hours`;
  document.getElementById("overview-locations").textContent = location.join(" / ");
}

function renderUsage() {
  const container = document.getElementById("usage-chart");
  container.innerHTML = "";
  const entries = Object.entries(yearData.usage_breakdown);
  const maxVal = Math.max(...entries.map(([, v]) => v));

  entries.forEach(([label, value], index) => {
    const row = document.createElement("div");
    row.className = "usage-row";

    const labelEl = document.createElement("div");
    labelEl.className = "usage-label";
    labelEl.textContent = label;

    const track = document.createElement("div");
    track.className = "usage-bar-track";

    const fill = document.createElement("div");
    fill.className = "usage-bar-fill";
    const percentage = Math.round((value / maxVal) * 100);
    // set after a tick for animation
    setTimeout(() => {
      fill.style.width = `${percentage}%`;
    }, 80 + index * 40);

    track.appendChild(fill);

    const valueEl = document.createElement("div");
    valueEl.className = "usage-value";
    valueEl.textContent = value;

    row.appendChild(labelEl);
    row.appendChild(track);
    row.appendChild(valueEl);
    container.appendChild(row);
  });
}

function renderCreations() {
  const container = document.getElementById("creations-grid");
  container.innerHTML = "";
  yearData.top_creations.forEach((c) => {
    const card = document.createElement("article");
    card.className = "card";

    const title = document.createElement("h3");
    title.textContent = c.title;

    const type = document.createElement("p");
    type.innerHTML = `<strong>Type:</strong> ${c.type}`;

    const impact = document.createElement("p");
    impact.innerHTML = `<strong>Impact:</strong> ${c.impact}`;

    const support = document.createElement("p");
    support.innerHTML = `<strong>With ChatGPT:</strong> ${c.support}`;

    card.appendChild(title);
    card.appendChild(type);
    card.appendChild(impact);
    card.appendChild(support);

    container.appendChild(card);
  });
}

function renderMoments() {
  const container = document.getElementById("moments-grid");
  container.innerHTML = "";
  const mapping = [
    ["Most Saved", "most_saved"],
    ["Funniest", "funniest"],
    ["Hardest", "hardest"],
    ["Mind-blown", "mind_blown"],
    ["Wholesome", "wholesome"],
    ["Chaotic Input", "chaotic_input"],
  ];

  mapping.forEach(([label, key]) => {
    const card = document.createElement("article");
    card.className = "card";

    const tag = document.createElement("div");
    tag.className = "moment-tag";
    tag.textContent = label;

    const p = document.createElement("p");
    p.textContent = yearData.moments[key];

    card.appendChild(tag);
    card.appendChild(p);
    container.appendChild(card);
  });
}

function renderChapters() {
  const container = document.getElementById("chapters-timeline");
  container.innerHTML = "";

  yearData.chapters.forEach((ch) => {
    const item = document.createElement("div");
    item.className = "timeline-item";

    const dot = document.createElement("div");
    dot.className = "timeline-dot";

    const title = document.createElement("h3");
    title.className = "timeline-title";
    title.textContent = `${ch.id}. ${ch.title}`;

    const period = document.createElement("div");
    period.className = "timeline-period";
    period.textContent = ch.period;

    const summary = document.createElement("p");
    summary.className = "timeline-summary";
    summary.textContent = ch.summary;

    item.appendChild(dot);
    item.appendChild(title);
    item.appendChild(period);
    item.appendChild(summary);
    container.appendChild(item);
  });
}

function renderBeforeAfter() {
  const container = document.getElementById("before-after-grid");
  container.innerHTML = "";

  Object.values(yearData.before_after).forEach((entry) => {
    const card = document.createElement("div");
    card.className = "before-after-card";

    const title = document.createElement("h3");
    title.className = "before-after-title";
    title.textContent = entry.label;

    const cols = document.createElement("div");
    cols.className = "before-after-columns";

    const before = document.createElement("div");
    before.className = "before-col";
    before.innerHTML = `
      <div class="before-label">Before</div>
      <div>${entry.before}</div>
    `;

    const after = document.createElement("div");
    after.className = "after-col";
    after.innerHTML = `
      <div class="after-label">After</div>
      <div>${entry.after}</div>
    `;

    cols.appendChild(before);
    cols.appendChild(after);

    card.appendChild(title);
    card.appendChild(cols);
    container.appendChild(card);
  });
}

// ------------------------------
// Quotes carousel
// ------------------------------
let quoteIndex = 0;

function setupQuotes() {
  const quoteText = document.getElementById("quote-text");
  const dotsContainer = document.getElementById("quote-dots");
  const quotes = yearData.quotes;

  dotsContainer.innerHTML = "";
  quotes.forEach((_, i) => {
    const dot = document.createElement("div");
    dot.className = "quote-dot";
    dot.addEventListener("click", () => showQuote(i, true));
    dotsContainer.appendChild(dot);
  });

  function showQuote(index, manual = false) {
    quoteIndex = index;
    quoteText.textContent = quotes[index];
    const dots = dotsContainer.querySelectorAll(".quote-dot");
    dots.forEach((d, i) => d.classList.toggle("active", i === index));

    if (!manual) return;
  }

  showQuote(0);

  setInterval(() => {
    quoteIndex = (quoteIndex + 1) % quotes.length;
    showQuote(quoteIndex);
  }, 4500);
}

// ------------------------------
// Manifesto
// ------------------------------
function renderManifesto() {
  const container = document.getElementById("manifesto-content");
  const m = yearData.manifesto;
  container.innerHTML = "";

  const headline = document.createElement("h3");
  headline.className = "manifesto-headline";
  headline.textContent = m.headline;

  const themeTitle = document.createElement("div");
  themeTitle.className = "manifesto-section-title";
  themeTitle.textContent = "Personal Theme";

  const themeText = document.createElement("p");
  themeText.style.margin = "0.15rem 0";
  themeText.style.color = "var(--text-muted)";
  themeText.textContent = m.personal_theme;

  const habitTitle = document.createElement("div");
  habitTitle.className = "manifesto-section-title";
  habitTitle.textContent = "Habits to Keep";

  const habitList = document.createElement("ul");
  habitList.className = "manifesto-list";
  const habitItem = document.createElement("li");
  habitItem.textContent = m.habit_to_keep;
  habitList.appendChild(habitItem);

  const careerTitle = document.createElement("div");
  careerTitle.className = "manifesto-section-title";
  careerTitle.textContent = "Career Focus";

  const careerList = document.createElement("ul");
  careerList.className = "manifesto-list";
  m.career_focus.forEach((c) => {
    const li = document.createElement("li");
    li.textContent = c;
    careerList.appendChild(li);
  });

  const skillTitle = document.createElement("div");
  skillTitle.className = "manifesto-section-title";
  skillTitle.textContent = "Skills to Grow";

  const skillList = document.createElement("ul");
  skillList.className = "manifesto-list";
  m.skills_to_develop.forEach((s) => {
    const li = document.createElement("li");
    li.textContent = s;
    skillList.appendChild(li);
  });

  const fearTitle = document.createElement("div");
  fearTitle.className = "manifesto-section-title";
  fearTitle.textContent = "Fear to Drop";

  const fearText = document.createElement("p");
  fearText.style.margin = "0.15rem 0 0";
  fearText.style.color = "var(--text-muted)";
  fearText.textContent = m.fear_to_drop;

  container.appendChild(headline);
  container.appendChild(themeTitle);
  container.appendChild(themeText);
  container.appendChild(habitTitle);
  container.appendChild(habitList);
  container.appendChild(careerTitle);
  container.appendChild(careerList);
  container.appendChild(skillTitle);
  container.appendChild(skillList);
  container.appendChild(fearTitle);
  container.appendChild(fearText);
}

// ------------------------------
// Fade-in on scroll
// ------------------------------
function setupSectionObserver() {
  const sections = document.querySelectorAll(".section-fade");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  sections.forEach((sec) => observer.observe(sec));
}
