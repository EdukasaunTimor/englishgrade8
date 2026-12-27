window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-2"] = {
  period: 2,
  lesson: 2,
  code: "P2 L2",
  pages: "66–67",
  titleEn: "It’s a pencil. It’s an eraser.",
  titleTet: "Ne’e mak lapis ida. Ne’e mak apagadór ida.",
  offlineAssets: [
    "./lessons/p2/l02.js",
    "./images/p2-l1/eraser.jpg",
    "./images/p2-l1/umbrella.jpg",
    "./images/p2-l1/pencil.jpg",
    "./images/p2-l2/table.jpg",
    "./images/p2-l2/avocado.jpg",
    "./images/p2-l2/banana.jpg",
    "./images/p2-l2/mango.jpg",
    "./images/p2-l2/orange.jpg",
    "./images/p2-l2/egg.jpg"
  ],
  sections: [
    {
      id: "2.2.1",
      type: "custom-html",
      labelEn: "2.2.1 Language focus",
      icons: ["listen", "repeat"],
      instructionEn: "Listen and repeat.",
      instructionTet: "Rona no repete.",
      bodyHtml: `
        <div class="question-bubble-banner" style="max-width:460px;">
          <span class="question-bubble-en">Q: What is it? &nbsp;·&nbsp; A: It’s…</span>
        </div>
        <div class="vocab-card" style="margin-bottom:16px;">
          <div class="vocab-grid vocab-grid--cutout">
            <div class="vocab-grid-item">
              <img src="./images/p2-l1/eraser.jpg" alt="eraser" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en"><strong>an</strong> eraser</span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p2-l1/umbrella.jpg" alt="umbrella" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en"><strong>an</strong> umbrella</span>
            </div>
            <div class="vocab-grid-item">
              <span style="font-size:2.4rem;line-height:1.2;" aria-hidden="true">💡</span>
              <span class="vocab-grid-en"><strong>an</strong> answer</span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p2-l1/pencil.jpg" alt="pencil" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en"><strong>a</strong> pencil</span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p2-l2/table.jpg" alt="table" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en"><strong>a</strong> table</span>
            </div>
            <div class="vocab-grid-item">
              <span style="font-size:2.4rem;line-height:1.2;" aria-hidden="true">❓</span>
              <span class="vocab-grid-en"><strong>a</strong> question</span>
            </div>
          </div>
          <p class="practice-lead" style="margin-top:14px;">
            What do you notice about the first sound in each word?<br>
            When do we use “an”? When do we use “a”?
            <span class="practice-lead-tet">Bainhira uza “an”? Bainhira uza “a”?</span>
          </p>
        </div>

        <div class="info-callout-box">
          <strong>Compare English and Tetun.</strong> <em>Kompara Inglés ho Tetun.</em>
          <table class="lf-table" style="margin-top:10px;">
            <tbody>
              <tr><td><strong>I am a student.</strong></td><td><em>Ha’u estudante.</em></td></tr>
              <tr><td><strong>She is a teacher.</strong></td><td><em>Nia manorin.</em></td></tr>
            </tbody>
          </table>
          <p style="margin:10px 0 0;text-align:center;">What are the differences? <em>(Hint: There are two!)</em></p>
        </div>
      `
    },
    {
      id: "2.2.1b",
      type: "practice",
      labelEn: "2.2.1 Complete the rule",
      icons: ["write"],
      instructionEn: "Complete the sentences.",
      instructionTet: "Kompleta fraze sira.",
      wordBank: ["a", "an", "consonant", "vowel", "konsoante", "vogál"],
      reusableChips: true,
      wordBankHintEn: "Tap a word to fill each blank:",
      wordBankHintTet: "Buti liafuan ida atu enxe mamuk:",
      questions: [
        {
          blanks: [
            { before: "Use ", inputType: "tap-chip", answer: "a", placeholder: "a / an", ariaLabel: "Article before consonant sound" },
            { before: " before words that start with a ", inputType: "tap-chip", answer: "consonant", placeholder: "sound", ariaLabel: "Consonant sound", after: " sound." }
          ],
          tet: "Uza “a” molok liafuan sira-ne’ebé hahú ho son konsoante."
        },
        {
          blanks: [
            { before: "Use ", inputType: "tap-chip", answer: "an", placeholder: "a / an", ariaLabel: "Article before vowel sound" },
            { before: " before words that start with a ", inputType: "tap-chip", answer: "vowel", placeholder: "sound", ariaLabel: "Vowel sound", after: " sound." }
          ],
          tet: "Uza “an” molok liafuan sira-ne’ebé hahú ho son vogál."
        }
      ]
    },
    {
      id: "2.2.2",
      type: "practice",
      labelEn: "2.2.2 Practice",
      icons: ["write"],
      instructionEn: "Complete the exercise with “a” or “an”.",
      instructionTet: "Kompleta ezersísiu ne’e ho “a” ka “an”.",
      wordBank: ["a", "an"],
      reusableChips: true,
      wordBankHintEn: "Tap “a” or “an” for each item:",
      wordBankHintTet: "Buti “a” ka “an” ba ida-idak:",
      questions: [
        { num: 1, thumb: "./images/p2-l2/avocado.jpg", beforeBlank: "", afterBlank: " avocado", inputType: "tap-chip", answer: "an", ariaLabel: "avocado" },
        { num: 2, thumb: "./images/p2-l2/banana.jpg", beforeBlank: "", afterBlank: " banana", inputType: "tap-chip", answer: "a", ariaLabel: "banana" },
        { num: 3, thumb: "./images/p2-l2/mango.jpg", beforeBlank: "", afterBlank: " mango", inputType: "tap-chip", answer: "a", ariaLabel: "mango" },
        { num: 4, thumb: "./images/p2-l2/orange.jpg", beforeBlank: "", afterBlank: " orange", inputType: "tap-chip", answer: "an", ariaLabel: "orange" },
        { num: 5, thumb: "./images/p2-l2/egg.jpg", beforeBlank: "", afterBlank: " egg", inputType: "tap-chip", answer: "an", ariaLabel: "egg" },
        { num: 6, thumb: "./images/p2-l1/pencil.jpg", beforeBlank: "", afterBlank: " pencil", inputType: "tap-chip", answer: "a", ariaLabel: "pencil" },
        { num: 7, thumb: "./images/p2-l1/eraser.jpg", beforeBlank: "", afterBlank: " eraser", inputType: "tap-chip", answer: "an", ariaLabel: "eraser" },
        { num: 8, beforeBlank: "", afterBlank: " answer", inputType: "tap-chip", answer: "an", ariaLabel: "answer" },
        { num: 9, beforeBlank: "", afterBlank: " question", inputType: "tap-chip", answer: "a", ariaLabel: "question" }
      ]
    },
    {
      id: "2.2.3",
      type: "your-turn",
      labelEn: "2.2.3 Your turn!",
      icons: ["speak"],
      instructionEn: "With a partner, point to the picture. Ask and answer the question.",
      instructionTet: "Ho kolega, hatudu ba imajen. Husu no hatán pergunta ne’e.",
      lines: [
        { speaker: "A", text: "What is it?" },
        { speaker: "B", beforeBlank: "It’s a / an ", afterBlank: ".", ariaLabel: "Object name" }
      ],
      closingNoteEn: "Switch roles.",
      closingNoteTet: "Troka malu."
    }
  ]
};
