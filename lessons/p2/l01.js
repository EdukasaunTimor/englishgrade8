window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-1"] = {
  period: 2,
  lesson: 1,
  code: "P2 L1",
  pages: "64–65",
  titleEn: "What is it?",
  titleTet: "Saida mak ne’e?",
  offlineAssets: [
    "./lessons/p2/l01.js",
    "./images/p2-l1/pen.jpg",
    "./images/p2-l1/pencil.jpg",
    "./images/p2-l1/chalkboard.jpg",
    "./images/p2-l1/eraser.jpg",
    "./images/p2-l1/trash-can.jpg",
    "./images/p2-l1/umbrella.jpg",
    "./images/p2-l1/fish.jpg",
    "./images/p2-l2/avocado.jpg",
    "./images/p2-l2/egg.jpg",
    "./images/p2-l2/orange.jpg",
    "./images/p2-l2/mango.jpg",
    "./images/p2-l2/banana.jpg",
    "./audio/K8-02-01-01_Practice.mp3"
  ],
  sections: [
    {
      id: "2.1.1",
      type: "practice",
      labelEn: "2.1.1 Practice",
      icons: ["write"],
      instructionEn: "Match the words with the pictures.",
      instructionTet: "Kombina liafuan sira ho imajen.",
      wordBank: ["a pen", "a chalkboard", "a pencil", "an umbrella", "an eraser", "a trash can"],
      wordBankHintEn: "Tap a phrase to match each picture:",
      wordBankHintTet: "Buti fraze ida atu kombina ho imajen ida-idak:",
      questions: [
        { num: 1, thumb: "./images/p2-l1/pen.jpg", beforeBlank: "", afterBlank: "", inputType: "tap-chip", answer: "a pen", ariaLabel: "Picture 1" },
        { num: 2, thumb: "./images/p2-l1/pencil.jpg", beforeBlank: "", afterBlank: "", inputType: "tap-chip", answer: "a pencil", ariaLabel: "Picture 2" },
        { num: 3, thumb: "./images/p2-l1/chalkboard.jpg", beforeBlank: "", afterBlank: "", inputType: "tap-chip", answer: "a chalkboard", ariaLabel: "Picture 3" },
        { num: 4, thumb: "./images/p2-l1/eraser.jpg", beforeBlank: "", afterBlank: "", inputType: "tap-chip", answer: "an eraser", ariaLabel: "Picture 4" },
        { num: 5, thumb: "./images/p2-l1/trash-can.jpg", beforeBlank: "", afterBlank: "", inputType: "tap-chip", answer: "a trash can", ariaLabel: "Picture 5" },
        { num: 6, thumb: "./images/p2-l1/umbrella.jpg", beforeBlank: "", afterBlank: "", inputType: "tap-chip", answer: "an umbrella", ariaLabel: "Picture 6" }
      ],
      audioAfter: {
        id: "K8-02-01-01",
        title: "2.1.1 — Practice",
        file: "./audio/K8-02-01-01_Practice.mp3",
        noteEn: "Listen and repeat to check your answers.",
        noteTet: "Rona no repete hodi verifika resposta."
      }
    },
    {
      id: "2.1.2",
      type: "your-turn",
      labelEn: "2.1.2 Your turn!",
      icons: ["speak"],
      instructionEn: "With a partner, point to the picture. Ask and answer the question.",
      instructionTet: "Ho kolega, hatudu ba imajen. Husu no hatán pergunta ne’e.",
      lines: [
        { speaker: "A", text: "What is it?" },
        { speaker: "B", beforeBlank: "It’s a / an ", afterBlank: ".", ariaLabel: "Object name" }
      ]
    },
    {
      id: "2.1.3",
      type: "custom-html",
      labelEn: "2.1.3 English sounds",
      icons: ["listen", "repeat"],
      instructionEn: "Listen and repeat.",
      instructionTet: "Rona no repete.",
      bodyHtml: `
        <div class="vocab-card" style="margin-bottom:16px;">
          <div class="vocab-grid vocab-grid--cutout">
            <div class="vocab-grid-item">
              <img src="./images/p2-l2/avocado.jpg" alt="avocado" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en">avocado → <strong>an</strong> avocado</span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p2-l2/egg.jpg" alt="egg" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en">egg → <strong>an</strong> egg</span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p2-l2/orange.jpg" alt="orange" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en">orange → <strong>an</strong> orange</span>
            </div>
          </div>
          <p class="practice-lead" style="margin-top:14px;">
            What do you notice about the first sound in each word?
            <span class="practice-lead-tet">Saida mak ó nota kona-ba son dahuluk iha liafuan ida-idak?</span>
          </p>
        </div>

        <div class="vocab-card">
          <div class="vocab-grid vocab-grid--cutout">
            <div class="vocab-grid-item">
              <img src="./images/p2-l2/mango.jpg" alt="mango" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en">mango → <strong>a</strong> mango</span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p2-l2/banana.jpg" alt="banana" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en">banana → <strong>a</strong> banana</span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p2-l1/fish.jpg" alt="fish" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en">fish → <strong>a</strong> fish</span>
            </div>
          </div>
          <p class="practice-lead" style="margin-top:14px;">
            What do you notice about the first sound in each word?
            <span class="practice-lead-tet">Saida mak ó nota kona-ba son dahuluk iha liafuan ida-idak?</span>
          </p>
        </div>

        <button type="button" class="reference-callout reference-callout--link" data-open-resource="english-sounds" style="margin:16px auto 0;">
          <div class="file-folder-badge" aria-hidden="true">
            <div class="file-folder-label">English Sounds</div>
          </div>
          <div class="reference-text">
            <span class="reference-en">Look at “Consonants and Vowels” in the English Sounds section. →</span>
            <span class="reference-tet">Haree ba seksaun Son Inglés.</span>
          </div>
        </button>
      `
    }
  ]
};
