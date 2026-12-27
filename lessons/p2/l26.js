window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-26"] = {
  period: 2,
  lesson: 26,
  code: "P2 L26",
  pages: "114–115",
  titleEn: "Review 2: Who “has” it?",
  titleTet: "Revizaun 2: Sé mak “iha” ida-ne’e?",
  offlineAssets: [
    "./lessons/p2/l26.js",
    "./images/p2-l26/blue-pen-game.jpg"
  ],
  sections: [
    {
      id: "2.26.1",
      type: "custom-html",
      labelEn: "2.26.1 Practice",
      icons: ["draw", "listen", "write"],
      instructionEn: "Draw two big circles in your notebook. Write “have” and “has”. Listen to your teacher and sort each pronoun into the correct circle!",
      instructionTet: "Dezeña sírkulu boot rua iha kadernu. Hakerek “have” no “has”. Rona manorin no tau pronome iha sírkulu ne’ebé loos!",
      bodyHtml: `
        <div class="sort-exercise">
          <div class="sort-prompt"><strong>Tap a pronoun, then tap “have” or “has”:</strong></div>
          <div class="sort-bank">
            <button type="button" class="word-chip sort-chip" data-word="I" data-cat="have">I</button>
            <button type="button" class="word-chip sort-chip" data-word="you" data-cat="have">you</button>
            <button type="button" class="word-chip sort-chip" data-word="we" data-cat="have">we</button>
            <button type="button" class="word-chip sort-chip" data-word="they" data-cat="have">they</button>
            <button type="button" class="word-chip sort-chip" data-word="she" data-cat="has">she</button>
            <button type="button" class="word-chip sort-chip" data-word="he" data-cat="has">he</button>
            <button type="button" class="word-chip sort-chip" data-word="it" data-cat="has">it</button>
          </div>
          <div class="sort-buckets">
            <div class="sort-bucket sort-bucket--verbs" data-bucket="have" tabindex="0" role="button">
              <h4 class="sort-bucket-title">have</h4>
              <ul class="sort-bucket-list"></ul>
            </div>
            <div class="sort-bucket sort-bucket--nouns" data-bucket="has" tabindex="0" role="button">
              <h4 class="sort-bucket-title">has</h4>
              <ul class="sort-bucket-list"></ul>
            </div>
          </div>
          <div class="practice-actions">
            <button type="button" class="practice-check-btn sort-check-btn">Check</button>
            <button type="button" class="practice-reset-btn sort-reset-btn">Reset</button>
            <p class="practice-feedback sort-feedback" role="status" aria-live="polite"></p>
          </div>
        </div>
      `
    },
    {
      id: "2.26.2",
      type: "practice",
      labelEn: "2.26.2 Practice",
      icons: ["write"],
      cardTitleEn: "Sentence Scramble",
      instructionEn: "Write sentences in the correct order. Don’t forget to capitalize the first word!",
      instructionTet: "Hakerek fraze sira tuir orden ne’ebé loos. Keta haluha hakerek letra dahuluk ho letra boot!",
      questions: [
        { promptEn: "she · have · does · chalk · ? · white", beforeBlank: "", afterBlank: "", inputType: "text", answer: "Does she have white chalk?", placeholder: "Unscramble sentence 1", ariaLabel: "Sentence 1" },
        { promptEn: "does · yes · . · she · ,", beforeBlank: "", afterBlank: "", inputType: "text", answer: "Yes, she does.|Yes she does.", placeholder: "Unscramble sentence 2", ariaLabel: "Sentence 2" },
        { promptEn: "pen · ? · do · a · blue · you · have", beforeBlank: "", afterBlank: "", inputType: "text", answer: "Do you have a blue pen?", placeholder: "Unscramble sentence 3", ariaLabel: "Sentence 3" },
        { promptEn: "don’t · no · I · . · ,", beforeBlank: "", afterBlank: "", inputType: "text", answer: "No, I don’t.|No, I don't.|No I don't.|No I don’t.", placeholder: "Unscramble sentence 4", ariaLabel: "Sentence 4" },
        { promptEn: "? · mother’s · your · what’s · name", beforeBlank: "", afterBlank: "", inputType: "text", answer: "What’s your mother’s name?|What's your mother's name?", placeholder: "Unscramble sentence 5", ariaLabel: "Sentence 5" },
        { promptEn: "her · . · is · name · Maria", beforeBlank: "", afterBlank: "", inputType: "text", answer: "Her name is Maria.", placeholder: "Unscramble sentence 6", ariaLabel: "Sentence 6" }
      ]
    },
    {
      id: "2.26.3",
      type: "game",
      labelEn: "2.26.3 Game",
      gameTitle: "Secret Item Show",
      introEnHtml: "Listen to your teacher. If you have the object, show it and say you have it!<br><strong>Teacher:</strong> “Do you have a blue pen?” → <strong>Student:</strong> “I have a blue pen!”",
      introTetHtml: "Rona ó-nia manorin. Se ó iha sasán ne’e, hatudu no dehan ó iha!",
      photo: {
        src: "./images/p2-l26/blue-pen-game.jpg",
        alt: "Students standing up and holding up a blue pen during the Secret Item Show game."
      }
    }
  ]
};
