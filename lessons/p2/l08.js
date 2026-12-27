window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-8"] = {
  period: 2,
  lesson: 8,
  code: "P2 L8",
  pages: "78–79",
  titleEn: "Describing Our World",
  titleTet: "Deskreve Ita-nia Mundu",
  offlineAssets: [
    "./lessons/p2/l08.js",
    "./images/p2-l8/coin-circle.jpg",
    "./images/p2-l8/uma-lulik-triangle.jpg",
    "./images/p2-l8/window-square.jpg",
    "./images/p2-l8/sizes.jpg"
  ],
  sections: [
    {
      id: "2.8.1",
      type: "practice",
      mode: "tables",
      labelEn: "2.8.1 Vocabulary",
      icons: ["write"],
      instructionEn: "Match the words.",
      instructionTet: "Kombina liafuan sira.",
      tables: [
        {
          hintEn: "Colors · Kór sira — Tap an English color word:",
          hintTet: "Buti liafuan kór Inglés ida:",
          wordBank: [
            { text: "white", usedExample: true },
            "gray", "black", "yellow", "green", "blue", "brown", "red", "orange"
          ],
          rows: [
            { num: 1, tet: "mutin", prefilled: "white" },
            { num: 2, tet: "metan", answer: "black" },
            { num: 3, tet: "malahuk", answer: "gray" },
            { num: 4, tet: "mean", answer: "red" },
            { num: 5, tet: "kór-kafé", answer: "brown" },
            { num: 6, tet: "matak", answer: "green" },
            { num: 7, tet: "kór-sabraka", answer: "orange" },
            { num: 8, tet: "kinur", answer: "yellow" },
            { num: 9, tet: "azúl", answer: "blue" }
          ]
        },
        {
          hintEn: "Shapes · Forma sira — Tap an English shape word:",
          hintTet: "Buti liafuan forma Inglés ida:",
          wordBank: ["square", "circle", "triangle"],
          rows: [
            { num: 1, tet: "triángulu", answer: "triangle" },
            { num: 2, tet: "sírkulu", answer: "circle" },
            { num: 3, tet: "kuadradu", answer: "square" }
          ]
        },
        {
          hintEn: "Sizes · Medida sira — Tap an English size word:",
          hintTet: "Buti liafuan medida Inglés ida:",
          wordBank: ["medium", "big", "small"],
          rows: [
            { num: 1, tet: "boot", answer: "big" },
            { num: 2, tet: "ki’ik", answer: "small" },
            { num: 3, tet: "natoon", answer: "medium" }
          ]
        }
      ]
    },
    {
      id: "2.8.1-visuals",
      type: "custom-html",
      labelEn: "Shapes & Sizes Visuals",
      labelTet: "Forma no Medida",
      bodyHtml: `
        <div class="vocab-card">
          <div class="vocab-grid vocab-grid--square">
            <div class="vocab-grid-item">
              <img src="./images/p2-l8/coin-circle.jpg" alt="100 centavos coin — circle" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en">circle</span>
              <span class="vocab-grid-tet">sírkulu</span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p2-l8/uma-lulik-triangle.jpg" alt="Uma Lulik roof — triangle" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en">triangle</span>
              <span class="vocab-grid-tet">triángulu</span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p2-l8/window-square.jpg" alt="Window — square" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en">square</span>
              <span class="vocab-grid-tet">kuadradu</span>
            </div>
          </div>
          <figure style="max-width:440px;margin:16px auto 0;text-align:center;">
            <img src="./images/p2-l8/sizes.jpg" alt="Small pepper, medium orange, large watermelon" loading="lazy" style="border-radius:10px;margin:0 auto;">
            <figcaption style="margin-top:6px;font-size:0.9rem;color:var(--text-secondary);">small · medium · big / large</figcaption>
          </figure>
        </div>
      `
    },
    {
      id: "2.8.2",
      type: "practice",
      labelEn: "2.8.2 Language focus",
      icons: ["write"],
      leadInEn: "<strong>English:</strong> a blue square · a red circle &nbsp;|&nbsp; <strong>Tetun:</strong> <em>kuadradu azúl ida · sírkulu mean ida</em>",
      leadInTet: "How is the English order different from Tetun? · Oinsá orden liafuan nian iha lian Inglés la hanesan ho Tetun?",
      instructionEn: "Copy in your notebook and fill in the blanks.",
      instructionTet: "Kopia iha kadernu no enxe mamuk sira.",
      wordBank: ["before", "after", "molok", "hafoin"],
      questions: [
        {
          blanks: [
            { before: "In English, put the adjective (color, etc.) ", inputType: "tap-chip", answer: "before", placeholder: "tap a word", ariaLabel: "English adjective position", after: " the noun (object)." }
          ]
        },
        {
          blanks: [
            { before: "Iha Inglés, tau adjetivu (kór, nst.) ", inputType: "tap-chip", answer: "molok", placeholder: "tap a word", ariaLabel: "English adjective position Tetun", after: " substantivu." }
          ]
        },
        {
          blanks: [
            { before: "In Tetun, put the adjective ", inputType: "tap-chip", answer: "after", placeholder: "tap a word", ariaLabel: "Tetun adjective position", after: " the noun." }
          ]
        },
        {
          blanks: [
            { before: "Iha lian Tetun, tau adjetivu ", inputType: "tap-chip", answer: "hafoin", placeholder: "tap a word", ariaLabel: "Tetun adjective position Tetun", after: " substantivu." }
          ]
        }
      ]
    },
    {
      id: "2.8.3",
      type: "custom-html",
      labelEn: "2.8.3 Practice",
      icons: ["write"],
      instructionEn: "Describe the shape.",
      instructionTet: "Deskreve forma ida-idak.",
      bodyHtml: `
        <div class="vocab-card" style="margin-bottom:16px;">
          <p class="practice-lead" style="margin-bottom:12px;"><strong>(a / an) + (size) + (color) + (shape)</strong> &nbsp;·&nbsp; Ex. <em>a green square</em></p>
          <div class="color-swatch-grid">
            <div class="color-swatch-tile">
              <svg width="56" height="56" viewBox="0 0 60 60" aria-label="green square"><rect x="8" y="8" width="44" height="44" fill="#22A06B" stroke="#182230" stroke-width="2"/></svg>
              <strong>Ex.</strong><span>a green square</span>
            </div>
            <div class="color-swatch-tile">
              <svg width="56" height="56" viewBox="0 0 60 60" aria-label="blue circle"><circle cx="30" cy="30" r="22" fill="#2563EB" stroke="#182230" stroke-width="2"/></svg>
              <strong>1.</strong><span>color + shape</span>
            </div>
            <div class="color-swatch-tile">
              <svg width="56" height="56" viewBox="0 0 60 60" aria-label="orange triangle"><polygon points="30,6 54,52 6,52" fill="#F97316" stroke="#182230" stroke-width="2"/></svg>
              <strong>2.</strong><span>color + shape</span>
            </div>
            <div class="color-swatch-tile">
              <svg width="56" height="56" viewBox="0 0 60 60" aria-label="small circle"><circle cx="30" cy="30" r="10" fill="#E2E8F0" stroke="#182230" stroke-width="2"/></svg>
              <strong>3.</strong><span>size + shape</span>
            </div>
            <div class="color-swatch-tile">
              <svg width="56" height="56" viewBox="0 0 60 60" aria-label="big circle"><circle cx="30" cy="30" r="25" fill="#E2E8F0" stroke="#182230" stroke-width="2"/></svg>
              <strong>4.</strong><span>size + shape</span>
            </div>
            <div class="color-swatch-tile">
              <svg width="56" height="56" viewBox="0 0 60 60" aria-label="medium circle"><circle cx="30" cy="30" r="17" fill="#E2E8F0" stroke="#182230" stroke-width="2"/></svg>
              <strong>5.</strong><span>size + shape</span>
            </div>
            <div class="color-swatch-tile">
              <svg width="56" height="56" viewBox="0 0 60 60" aria-label="small red square"><rect x="19" y="19" width="22" height="22" fill="#DC2626" stroke="#182230" stroke-width="2"/></svg>
              <strong>6.</strong><span>size + color + shape</span>
            </div>
            <div class="color-swatch-tile">
              <svg width="56" height="56" viewBox="0 0 60 60" aria-label="big gray triangle"><polygon points="30,4 56,54 4,54" fill="#94A3B8" stroke="#182230" stroke-width="2"/></svg>
              <strong>7.</strong><span>size + color + shape</span>
            </div>
          </div>
        </div>
      `
    },
    {
      id: "2.8.3b",
      type: "practice",
      labelEn: "2.8.3 Check your descriptions",
      icons: ["write"],
      instructionEn: "Write the description for shapes 1–7.",
      instructionTet: "Hakerek deskrisaun ba forma 1–7.",
      questions: [
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "a blue circle", placeholder: "a blue circle", ariaLabel: "Shape 1" },
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "an orange triangle", placeholder: "an ...", ariaLabel: "Shape 2" },
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "a small circle", placeholder: "a ...", ariaLabel: "Shape 3" },
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "a big circle|a large circle", placeholder: "a ...", ariaLabel: "Shape 4" },
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "a medium circle", placeholder: "a ...", ariaLabel: "Shape 5" },
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "a small red square", placeholder: "a ...", ariaLabel: "Shape 6" },
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "a big gray triangle|a large gray triangle|a big grey triangle|a large grey triangle", placeholder: "a ...", ariaLabel: "Shape 7" }
      ]
    }
  ]
};
