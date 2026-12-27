window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-27"] = {
  period: 1,
  lesson: 27,
  code: "P1 L27",
  pages: "54–55",
  titleEn: "Review 3: The Classroom and Numbers",
  titleTet: "Revizaun 3: Sala-aula no Númeru",
  offlineAssets: [
    "./lessons/p1/l27.js",
    "./images/p1-l4/pen.jpg",
    "./images/p1-l4/chair.jpg",
    "./images/p1-l4/book.jpg",
    "./images/p1-l4/eraser.jpg",
    "./images/p1-l4/ruler.jpg",
    "./images/vowels/cup-of-mustard.png",
    "./images/vowels/white-tie.png",
    "./images/vowels/green-tea.png",
    "./audio/K8-01-27-03a_Vocabulary.mp3",
    "./audio/K8-01-27-03b_Listening.mp3"
  ],
  sections: [
    {
      id: "1.27.1",
      type: "custom-html",
      labelEn: "1.27.1 Language focus",
      icons: ["read"],
      instructionEn: "Read the text.",
      instructionTet: "Lee testu ne’e.",
      bodyHtml: `
        <div class="lang-focus-card lang-focus-card--green" style="max-width:560px;margin:0 auto 14px;text-align:center;">
          <p style="margin:0 0 8px;"><strong>A “noun” is a person, thing, place, or idea.</strong><br><em style="color:var(--text-tetun);">Substantivu mak ema, sasán, fatin, ka ideia.</em></p>
          <p style="margin:0;"><strong>A “verb” is an action or situation.</strong><br><em style="color:var(--text-tetun);">Verbu mak asaun ka situasaun.</em></p>
        </div>

        <p class="practice-lead">Look at the sentence. What is the verb? What is the noun?</p>
        <div class="story-banner" style="max-width:260px;font-size:1rem;">I write with a pen.</div>

        <div class="sort-exercise" data-sort-id="1.27.1">
          <div class="sort-prompt"><strong>Sort<sup>1</sup> the words!</strong> Tap a word, then tap <strong>Verbs</strong> or <strong>Nouns</strong>.</div>
          <div class="sort-bank" role="group" aria-label="Words to sort">
            <span class="word-chip word-chip--used-example">write</span>
            <span class="word-chip word-chip--used-example">a pen</span>
            <button type="button" class="word-chip sort-chip" data-word="sit" data-cat="verb">sit</button>
            <button type="button" class="word-chip sort-chip" data-word="a chair" data-cat="noun">a chair</button>
            <button type="button" class="word-chip sort-chip" data-word="an eraser" data-cat="noun">an eraser</button>
            <button type="button" class="word-chip sort-chip" data-word="clean" data-cat="verb">clean</button>
            <button type="button" class="word-chip sort-chip" data-word="read" data-cat="verb">read</button>
            <button type="button" class="word-chip sort-chip" data-word="a chalkboard" data-cat="noun">a chalkboard</button>
            <button type="button" class="word-chip sort-chip" data-word="a book" data-cat="noun">a book</button>
            <button type="button" class="word-chip sort-chip" data-word="a ruler" data-cat="noun">a ruler</button>
            <button type="button" class="word-chip sort-chip" data-word="measure" data-cat="verb">measure</button>
          </div>
          <div class="sort-buckets">
            <div class="sort-bucket sort-bucket--verbs" data-bucket="verb" tabindex="0" role="button" aria-label="Verbs column">
              <h3 class="sort-bucket-title">Verbs</h3>
              <ul class="sort-bucket-list">
                <li class="sort-placed sort-placed--example">write</li>
              </ul>
            </div>
            <div class="sort-bucket sort-bucket--nouns" data-bucket="noun" tabindex="0" role="button" aria-label="Nouns column">
              <h3 class="sort-bucket-title">Nouns</h3>
              <ul class="sort-bucket-list">
                <li class="sort-placed sort-placed--example">a pen</li>
              </ul>
            </div>
          </div>
          <div class="practice-actions">
            <button type="button" class="practice-check-btn sort-check-btn">Check</button>
            <button type="button" class="practice-reset-btn sort-reset-btn">Reset</button>
            <p class="practice-feedback sort-feedback" role="status" aria-live="polite"></p>
          </div>
        </div>

        <ul class="lesson-footnotes">
          <li><strong>1</strong> sort : <em>fahe, tau ketaketak</em></li>
        </ul>
      `
    },
    {
      id: "1.27.2",
      type: "custom-html",
      labelEn: "1.27.2 Practice",
      icons: ["write"],
      instructionEn: "Write sentences with the verbs and nouns from 1.27.1.",
      instructionTet: "Hakerek fraze uza verbu no substantivu husi 1.27.1.",
      bodyHtml: `
        <div class="classroom-prompt-row">
          <span class="classroom-prompt-text">What do you do with a / an</span>
          <div class="classroom-mini-icons">
            <img src="./images/p1-l4/pen.jpg" alt="pen" width="46" height="46" loading="lazy">
            <img src="./images/p1-l4/chair.jpg" alt="chair" width="46" height="46" loading="lazy">
            <img src="./images/p1-l4/book.jpg" alt="book" width="46" height="46" loading="lazy">
            <img src="./images/p1-l4/eraser.jpg" alt="eraser" width="46" height="46" loading="lazy">
            <img src="./images/p1-l4/ruler.jpg" alt="ruler" width="46" height="46" loading="lazy">
          </div>
          <span class="classroom-prompt-text">?</span>
        </div>
        <div class="notebook-example-card">
          <p>1. I write with a pen.</p>
          <p>2. I _________ with (a / an) _____________.</p>
          <p>3. I …</p>
        </div>
      `
    },
    {
      id: "1.27.3",
      type: "custom-html",
      labelEn: "1.27.3 Vocabulary",
      icons: ["listen", "repeat", "write"],
      instructionEn: "Listen and repeat. Then copy the vocabulary.",
      instructionTet: "Rona no repete. Tuirmai kopia vokabuláriu.",
      audio: {
        id: "K8-01-27-03a",
        title: "1.27.3 — Vocabulary: Math words",
        file: "./audio/K8-01-27-03a_Vocabulary.mp3"
      },
      bodyHtml: `
        <div class="math-words-card">
          <h3 class="math-words-title">Math words</h3>
          <div class="math-words-grid">
            <div class="math-word-cell">
              <span class="math-symbol">+</span>
              <span class="math-word-label">plus</span>
              <img src="./images/vowels/cup-of-mustard.png" alt="cup of mustard vowel" class="vowel-dot-img" width="28" height="28">
            </div>
            <div class="math-word-cell">
              <span class="math-symbol">−</span>
              <span class="math-word-label">minus</span>
              <img src="./images/vowels/white-tie.png" alt="white tie vowel" class="vowel-dot-img" width="28" height="28">
            </div>
            <div class="math-word-cell">
              <span class="math-symbol">×</span>
              <span class="math-word-label">times</span>
              <img src="./images/vowels/white-tie.png" alt="white tie vowel" class="vowel-dot-img" width="28" height="28">
            </div>
            <div class="math-word-cell">
              <span class="math-symbol">/</span>
              <span class="math-word-label">divided by</span>
              <img src="./images/vowels/white-tie.png" alt="white tie vowel" class="vowel-dot-img" width="28" height="28">
            </div>
            <div class="math-word-cell">
              <span class="math-symbol">=</span>
              <span class="math-word-label">equals / is</span>
              <img src="./images/vowels/green-tea.png" alt="green tea vowel" class="vowel-dot-img" width="28" height="28">
            </div>
          </div>
        </div>
      `
    },
    {
      id: "1.27.4",
      type: "custom-html",
      labelEn: "1.27.4 Listening",
      icons: ["listen", "write"],
      instructionEnHtml: "Listen and write the math problem<sup>2</sup> in your notebook. Then write the answer.",
      instructionTetHtml: "Rona no hakerek problema matemátika iha kadernu. Tuirmai hakerek resposta.",
      audio: {
        id: "K8-01-27-03b",
        title: "1.27.4 — Listening: Math problems",
        file: "./audio/K8-01-27-03b_Listening.mp3"
      },
      bodyHtml: `
        <div class="dialogue-card" style="max-width:420px;margin:0 auto;text-align:center;">
          <p style="margin:0 0 10px;"><strong>Teacher:</strong><br>What is one plus two?<br><strong>1 + 2 = ?</strong></p>
          <p style="margin:0;"><strong>Students:</strong><br>One plus two is three!<br><strong>1 + 2 = 3</strong></p>
        </div>
        <ul class="lesson-footnotes">
          <li><strong>2</strong> math problem : <em>problema matemátika</em></li>
        </ul>
      `
    }
  ]
};
