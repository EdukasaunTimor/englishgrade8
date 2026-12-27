window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["3-29"] = {
  period: 3,
  lesson: 29,
  code: "P3 L29",
  pages: "180–181",
  titleEn: "Review 5: Playing with Punctuation",
  titleTet: "Revizaun 5: Halimar ho Pontuasaun",
  offlineAssets: [
    "./lessons/p3/l29.js",
    "./images/p3-l16/period.jpg",
    "./images/p3-l16/comma.jpg",
    "./images/p3-l16/question-mark.jpg",
    "./images/p3-l16/exclamation-mark.jpg",
    "./audio/K8-03-29-03_Listening.mp3"
  ],
  sections: [
    {
      id: "3.29.1",
      type: "custom-html",
      labelEn: "3.29.1 English sounds",
      icons: ["speak"],
      instructionEn: "Practice the punctuation actions with your teacher and then a partner.",
      instructionTet: "Pratika asaun pontuasaun ho ó-nia manorin no depois ho kolega.",
      bodyHtml: `
        <div class="vocab-card">
          <div class="vocab-grid vocab-grid--square">
            <div class="vocab-grid-item">
              <img src="./images/p3-l16/period.jpg" alt="Period action" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en"><strong>.</strong> period / full stop</span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p3-l16/comma.jpg" alt="Comma action" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en"><strong>,</strong> comma</span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p3-l16/question-mark.jpg" alt="Question mark action" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en"><strong>?</strong> question mark</span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p3-l16/exclamation-mark.jpg" alt="Exclamation mark action" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en"><strong>!</strong> exclamation mark</span>
            </div>
          </div>
        </div>
      `
    },
    {
      id: "3.29.2",
      type: "practice",
      labelEn: "3.29.2 Practice",
      icons: ["listen", "write"],
      cardTitleEn: "🕵🏽 The Punctuation Detective 🔎",
      instructionEn: "Listen for punctuation, then add it to the sentence.",
      instructionTet: "Rona pontuasaun, tuirmai aumenta ba fraze ida-idak.",
      wordBank: [".", "?", "!"],
      reusableChips: true,
      questions: [
        { beforeBlank: "Where are you going", afterBlank: "", inputType: "tap-chip", answer: "?", ariaLabel: "Sentence 1 punctuation" },
        { beforeBlank: "I am so excited for the party", afterBlank: "", inputType: "tap-chip", answer: "!", ariaLabel: "Sentence 2 punctuation" },
        { beforeBlank: "My name is Jorge", afterBlank: "", inputType: "tap-chip", answer: ".", ariaLabel: "Sentence 3 punctuation" },
        { beforeBlank: "Is your birthday in January", afterBlank: "", inputType: "tap-chip", answer: "?", ariaLabel: "Sentence 4 punctuation" },
        { beforeBlank: "Look at the big snake", afterBlank: "", inputType: "tap-chip", answer: "!", ariaLabel: "Sentence 5 punctuation" },
        { beforeBlank: "I like my school", afterBlank: "", inputType: "tap-chip", answer: ".|!", ariaLabel: "Sentence 6 punctuation" }
      ]
    },
    {
      id: "3.29.3",
      type: "practice",
      labelEn: "3.29.3 Listening",
      icons: ["listen", "write"],
      cardTitleEn: "👂🏾 The Mystery Dictation 🔎",
      instructionEn: "Listen for punctuation, then write the sentences.",
      instructionTet: "Rona pontuasaun, tuirmai hakerek fraze sira.",
      audio: {
        id: "K8-03-29-03",
        title: "3.29.3 — Listening: The Mystery Dictation",
        file: "./audio/K8-03-29-03_Listening.mp3"
      },
      questions: [
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "Hi, Raul. Where are you from?|Hi Raul. Where are you from?", placeholder: "Sentence 1", ariaLabel: "Dictation 1" },
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "Hi, Niko. I’m from Timor-Leste. And you?|Hi, Niko. I'm from Timor-Leste. And you?|Hi Niko. I'm from Timor-Leste. And you?", placeholder: "Sentence 2", ariaLabel: "Dictation 2" },
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "That’s great! I’m from the United States.|That's great! I'm from the United States.", placeholder: "Sentence 3", ariaLabel: "Dictation 3" }
      ]
    },
    {
      id: "3.29.4",
      type: "custom-html",
      labelEn: "3.29.4 Game",
      icons: ["speak", "listen"],
      instructionEn: "⁉ The Punctuation Showdown ⁉ — Play with a partner.",
      instructionTet: "Halimar ho kolega.",
      bodyHtml: `
        <div class="game-steps-card">
          <p style="margin:0 0 8px;"><strong>Partner A:</strong> Read one of these sentences using a secret punctuation mark (<strong>.</strong>, <strong>?</strong>, or <strong>!</strong>):</p>
          <div class="info-callout-box" style="text-align:center;margin:8px 0 12px;">
            <strong>We are going to the beach</strong> &nbsp;·&nbsp; <strong>It is a big dog</strong> &nbsp;·&nbsp; <strong>You like bananas</strong>
          </div>
          <p style="margin:0 0 6px;"><strong>Partner B:</strong> Listen to Partner A’s voice and do the correct action quickly!</p>
          <ul class="game-steps-list">
            <li>Voice goes down → Partner B claps! 👏🏾</li>
            <li>Voice goes up → Partner B shrugs! 🤷🏾‍♀️</li>
            <li>Voice is excited → Partner B puts hands high! 🙌🏾</li>
          </ul>
          <p class="game-rule-callout">Switch roles! Who is the fastest punctuation master?</p>
        </div>
      `
    }
  ]
};
