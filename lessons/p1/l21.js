window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-21"] = {
  period: 1,
  lesson: 21,
  code: "P1 L21",
  pages: "42–43",
  titleEn: "Where’s the Market?",
  titleTet: "Merkadu iha ne’ebé?",
  offlineAssets: [
    "./lessons/p1/l21.js",
    "./images/p1-l21/directions-dialogue.jpg",
    "./images/p1-l21/town-map.jpg",
    "./images/vowels/gray-day.png",
    "./images/vowels/red-pepper.png",
    "./images/vowels/white-tie.png",
    "./images/vowels/black-cat.png",
    "./audio/K8-01-21-01_Vocabulary.mp3",
    "./audio/K8-01-21-02_Dialogue.mp3",
    "./audio/K8-01-21-03_Practice.mp3",
    "./audio/K8-01-21-04_Dialogue.mp3"
  ],
  sections: [
    {
      id: "1.21.1",
      type: "custom-html",
      labelEn: "1.21.1 Vocabulary",
      icons: ["listen", "repeat", "write"],
      instructionEn: "Listen and repeat. Then write in your notebook.",
      instructionTet: "Rona no repete. Tuirmai hakerek iha kadernu.",
      audio: {
        id: "K8-01-21-01",
        title: "1.21.1 — Vocabulary",
        file: "./audio/K8-01-21-01_Vocabulary.mp3"
      },
      bodyHtml: `
        <div class="vocab-card">
          <h3 class="vocab-card-title">Directions</h3>
          <p class="vocab-card-sub">Diresaun sira</p>
          <div class="directions-layout">
            <div class="directions-phrases">
              <div><strong>Excuse me!</strong><br><em style="color:var(--text-tetun);">Lisensa!</em></div>
              <div><strong>Can you tell me…?</strong><br><em style="color:var(--text-tetun);">Bele fó-hatene ha’u…?</em></div>
              <div><strong>the way to…</strong><br><em style="color:var(--text-tetun);">dalan ba…</em></div>
              <div><strong>Sure!</strong><br><em style="color:var(--text-tetun);">Sin / Bele!</em></div>
            </div>
            <div class="directions-signs-grid">
              <div class="direction-sign-item">
                <svg width="56" height="56" viewBox="0 0 60 60" aria-hidden="true"><polygon points="30,3 57,30 30,57 3,30" fill="#F4B41A" stroke="#182230" stroke-width="2.5"/><path d="M30 44V18M22 25l8-9 8 9" fill="none" stroke="#182230" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
                <img src="./images/vowels/gray-day.png" class="vowel-dot-img" alt="">
                <span>go straight</span>
              </div>
              <div class="direction-sign-item">
                <svg width="56" height="56" viewBox="0 0 60 60" aria-hidden="true"><polygon points="30,3 57,30 30,57 3,30" fill="#F4B41A" stroke="#182230" stroke-width="2.5"/><path d="M36 44V26H20M26 20l-7 6 7 6" fill="none" stroke="#182230" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
                <img src="./images/vowels/red-pepper.png" class="vowel-dot-img" alt="">
                <span>turn left</span>
              </div>
              <div class="direction-sign-item">
                <svg width="56" height="56" viewBox="0 0 60 60" aria-hidden="true"><polygon points="30,3 57,30 30,57 3,30" fill="#F4B41A" stroke="#182230" stroke-width="2.5"/><path d="M24 44V26h16M34 20l7 6-7 6" fill="none" stroke="#182230" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
                <img src="./images/vowels/white-tie.png" class="vowel-dot-img" alt="">
                <span>turn right</span>
              </div>
              <div class="direction-sign-item">
                <span style="padding-top:14px;">go past</span>
                <img src="./images/vowels/black-cat.png" class="vowel-dot-img" alt="">
                <em style="color:var(--text-tetun);font-weight:400;">la’o liu</em>
              </div>
              <div class="direction-sign-item">
                <svg width="56" height="48" viewBox="0 0 60 50" aria-hidden="true"><line x1="34" y1="4" x2="34" y2="46" stroke="#182230" stroke-width="2.5"/><line x1="42" y1="4" x2="42" y2="46" stroke="#182230" stroke-width="2" stroke-dasharray="5 4"/><line x1="50" y1="4" x2="50" y2="46" stroke="#182230" stroke-width="2.5"/><circle cx="22" cy="30" r="5" fill="#182230"/><path d="M10 10l10 14" stroke="#182230" stroke-width="3" stroke-linecap="round"/></svg>
                <span>on the left</span>
              </div>
              <div class="direction-sign-item">
                <svg width="56" height="48" viewBox="0 0 60 50" aria-hidden="true"><line x1="10" y1="4" x2="10" y2="46" stroke="#182230" stroke-width="2.5"/><line x1="18" y1="4" x2="18" y2="46" stroke="#182230" stroke-width="2" stroke-dasharray="5 4"/><line x1="26" y1="4" x2="26" y2="46" stroke="#182230" stroke-width="2.5"/><circle cx="38" cy="30" r="5" fill="#182230"/><path d="M50 10L40 24" stroke="#182230" stroke-width="3" stroke-linecap="round"/></svg>
                <span>on the right</span>
              </div>
            </div>
          </div>
        </div>
      `
    },
    {
      id: "1.21.2",
      type: "dialogue",
      labelEn: "1.21.2 Dialogue",
      icons: ["read", "listen"],
      instructionEn: "Read and listen.",
      instructionTet: "Lee no rona.",
      audio: {
        id: "K8-01-21-02",
        title: "1.21.2 — Dialogue",
        file: "./audio/K8-01-21-02_Dialogue.mp3"
      },
      cardTitleEn: "Asking and giving directions",
      cardTitleTet: "Husu no fó diresaun",
      lines: [
        { speaker: "A", en: "Excuse me! Can you tell me the way to the market?" },
        { speaker: "B", en: "Sure! Go straight, past the church then turn left. The market is on the right." },
        { speaker: "A", en: "Thank you!" }
      ],
      photo: {
        src: "./images/p1-l21/directions-dialogue.jpg",
        alt: "Students holding a map and asking a motorcyclist for directions."
      },
      followUpPractice: {
        id: "1.21.2-q",
        mode: "choice",
        icons: ["write"],
        instructionEn: "Answer the questions.",
        instructionTet: "Hatán pergunta sira.",
        questions: [
          {
            prompt: "1. Where are they going?",
            answer: "C",
            options: [
              { letter: "A.", value: "A", en: "home" },
              { letter: "B.", value: "B", en: "to school" },
              { letter: "C.", value: "C", en: "to the market" }
            ]
          },
          {
            prompt: "2. Where do they turn?",
            answer: "B",
            options: [
              { letter: "A.", value: "A", en: "right" },
              { letter: "B.", value: "B", en: "left" }
            ]
          },
          {
            prompt: "3. After the turn, where is the market?",
            answer: "A",
            options: [
              { letter: "A.", value: "A", en: "on the right" },
              { letter: "B.", value: "B", en: "on the left" }
            ]
          }
        ]
      }
    },
    {
      id: "1.21.3",
      type: "custom-html",
      labelEn: "1.21.3 Use a map",
      icons: ["listen", "read"],
      instructionEnHtml: "Listen <strong>again</strong>. Follow the path on the map with your <strong>finger</strong>.",
      instructionTetHtml: "Rona <strong>fali</strong>. Tuir dalan iha mapa ho <strong>liman-fuan</strong>.",
      audio: {
        id: "K8-01-21-03",
        title: "1.21.3 — Practice",
        file: "./audio/K8-01-21-03_Practice.mp3"
      },
      bodyHtml: `
        <figure class="photo-frame" style="max-width:520px;margin:0 auto;background:#FFFFFF;padding:8px;">
          <img src="./images/p1-l21/town-map.jpg" alt="Town street map showing Start here, church, market, school, and bank." loading="lazy">
        </figure>
      `
    },
    {
      id: "1.21.4",
      type: "practice",
      mode: "choice",
      labelEn: "1.21.4 Practice",
      icons: ["listen", "write"],
      instructionEn: "Listen to the directions. Then answer the questions.",
      instructionTet: "Rona diresaun sira. Tuirmai hatán pergunta sira.",
      audio: {
        id: "K8-01-21-04",
        title: "1.21.4 — Dialogue",
        file: "./audio/K8-01-21-04_Dialogue.mp3"
      },
      cardTitleEn: "Question: Where are you?",
      cardTitleTet: "Answer: I’m…",
      questions: [
        {
          prompt: "1.",
          answer: "C",
          options: [
            { letter: "A.", value: "A", en: "at school" },
            { letter: "B.", value: "B", en: "at church" },
            { letter: "C.", value: "C", en: "at the bank" }
          ]
        },
        {
          prompt: "2.",
          answer: "A",
          options: [
            { letter: "A.", value: "A", en: "at school" },
            { letter: "B.", value: "B", en: "at the market" },
            { letter: "C.", value: "C", en: "at church" }
          ]
        },
        {
          prompt: "3.",
          answer: "B",
          options: [
            { letter: "A.", value: "A", en: "at the bank" },
            { letter: "B.", value: "B", en: "at church" },
            { letter: "C.", value: "C", en: "at the market" }
          ]
        }
      ]
    },
    {
      id: "1.21.5",
      type: "your-turn",
      labelEn: "1.21.5 Your turn!",
      icons: ["speak"],
      instructionEn: "Work with a partner. Start from “Start here.”",
      instructionTet: "Serbisu ho kolega. Hahú hosi “Start here.”",
      lines: [
        { speaker: "A", text: "Excuse me! Can you tell me the way to the (school / bank / church / market)?" },
        { speaker: "B", beforeBlank: "Sure! Go ", afterBlank: ".", ariaLabel: "Directions" },
        { speaker: "A", text: "Thank you!" }
      ]
    }
  ]
};
