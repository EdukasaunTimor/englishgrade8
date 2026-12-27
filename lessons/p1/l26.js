window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-26"] = {
  period: 1,
  lesson: 26,
  code: "P1 L26",
  pages: "52–53",
  titleEn: "Review 2: Personal Information",
  titleTet: "Revizaun 2: Informasaun Pesoál",
  offlineAssets: [
    "./lessons/p1/l26.js",
    "./images/p1-l26/ball-toss.jpg",
    "./images/p1-l26/interview.jpg",
    "./images/p1-l26/report.jpg",
    "./images/vowels/white-tie.png",
    "./images/vowels/wooden-hook.png",
    "./images/vowels/green-tea.png",
    "./images/vowels/purple-shirt.png",
    "./images/vowels/red-pepper.png",
    "./audio/K8-01-26-02_Language-Focus.mp3"
  ],
  sections: [
    {
      id: "1.26.1",
      type: "custom-html",
      labelEn: "1.26.1 Game",
      bodyHtml: `
        <div class="split-grid" style="align-items:center;">
          <figure class="photo-frame">
            <img src="./images/p1-l26/ball-toss.jpg" alt="Students in a classroom circle tossing a ball to each other." loading="lazy">
          </figure>
          <div class="game-callout-box">
            <p class="game-callout-text">Toss a ball.<sup>1</sup><br>When you catch<sup>2</sup> it,<br>say a number from 1 to 30.</p>
            <ul class="lesson-footnotes" style="margin-top:12px;">
              <li><strong>1</strong> toss a ball : <em>soe bola</em></li>
              <li><strong>2</strong> catch a ball : <em>simu bola</em></li>
            </ul>
          </div>
        </div>
      `
    },
    {
      id: "1.26.2",
      type: "custom-html",
      labelEn: "1.26.2 Language focus",
      icons: ["listen", "repeat"],
      instructionEn: "Listen and repeat.",
      instructionTet: "Rona no repete.",
      audio: {
        id: "K8-01-26-02",
        title: "1.26.2 — Language Focus",
        file: "./audio/K8-01-26-02_Language-Focus.mp3"
      },
      bodyHtml: `
        <div class="lang-focus-card lang-focus-card--green">
          <h3 class="lang-focus-heading">Short forms of “to be”</h3>
          <div class="review-vowel-grid review-vowel-grid--4">
            <div class="review-vowel-item">
              <img src="./images/vowels/white-tie.png" alt="white tie vowel" class="vowel-dot-img" width="32" height="32">
              <span class="review-vowel-word">I’m</span>
              <span class="review-vowel-tet">ha’u</span>
            </div>
            <div class="review-vowel-item">
              <img src="./images/vowels/wooden-hook.png" alt="wooden hook vowel" class="vowel-dot-img" width="32" height="32">
              <span class="review-vowel-word">you’re</span>
              <span class="review-vowel-tet">ó / imi</span>
            </div>
            <div class="review-vowel-item">
              <img src="./images/vowels/green-tea.png" alt="green tea vowel" class="vowel-dot-img" width="32" height="32">
              <span class="review-vowel-word">she’s</span>
              <span class="review-vowel-tet">nia - feto</span>
            </div>
            <div class="review-vowel-item">
              <img src="./images/vowels/green-tea.png" alt="green tea vowel" class="vowel-dot-img" width="32" height="32">
              <span class="review-vowel-word">he’s</span>
              <span class="review-vowel-tet">nia - mane</span>
            </div>
          </div>
        </div>

        <div class="lang-focus-card lang-focus-card--green" style="max-width:520px;margin:14px auto 0;">
          <h3 class="lang-focus-heading">Sequence words</h3>
          <div class="review-vowel-grid review-vowel-grid--3">
            <div class="review-vowel-item">
              <img src="./images/vowels/purple-shirt.png" alt="purple shirt vowel" class="vowel-dot-img" width="32" height="32">
              <span class="review-vowel-word">first</span>
              <span class="review-vowel-tet">dahuluk</span>
            </div>
            <div class="review-vowel-item">
              <img src="./images/vowels/red-pepper.png" alt="red pepper vowel" class="vowel-dot-img" width="32" height="32">
              <span class="review-vowel-word">next</span>
              <span class="review-vowel-tet">tuirmai</span>
            </div>
            <div class="review-vowel-item">
              <img src="./images/vowels/white-tie.png" alt="white tie vowel" class="vowel-dot-img" width="32" height="32">
              <span class="review-vowel-word">finally</span>
              <span class="review-vowel-tet">ikusliu</span>
            </div>
          </div>
        </div>
      `
    },
    {
      id: "1.26.3",
      type: "custom-html",
      labelEn: "1.26.3 Interview",
      icons: ["write"],
      instructionEn: "First, copy the table in your notebook.",
      instructionTet: "Dahuluk, kopia tabela iha kadernu.",
      bodyHtml: `
        <div class="interview-table-scroll">
          <table class="interview-table">
            <thead>
              <tr>
                <th>Information</th>
                <th>Name</th>
                <th>Age</th>
                <th>From</th>
              </tr>
            </thead>
            <tbody>
              <tr class="interview-q-row">
                <td><strong>Questions</strong></td>
                <td>What’s your name?</td>
                <td>How old are you?</td>
                <td>Where are you from?</td>
              </tr>
              <tr>
                <td rowspan="3"><strong>Answers</strong></td>
                <td><input type="text" class="interview-cell-input" placeholder="Student 1" aria-label="Student 1 name"></td>
                <td><input type="text" class="interview-cell-input" placeholder="Age" aria-label="Student 1 age"></td>
                <td><input type="text" class="interview-cell-input" placeholder="From" aria-label="Student 1 from"></td>
              </tr>
              <tr>
                <td><input type="text" class="interview-cell-input" placeholder="Student 2" aria-label="Student 2 name"></td>
                <td><input type="text" class="interview-cell-input" placeholder="Age" aria-label="Student 2 age"></td>
                <td><input type="text" class="interview-cell-input" placeholder="From" aria-label="Student 2 from"></td>
              </tr>
              <tr>
                <td><input type="text" class="interview-cell-input" placeholder="Student 3" aria-label="Student 3 name"></td>
                <td><input type="text" class="interview-cell-input" placeholder="Age" aria-label="Student 3 age"></td>
                <td><input type="text" class="interview-cell-input" placeholder="From" aria-label="Student 3 from"></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="practice-lead" style="margin:14px auto;">Next, walk around<sup>3</sup> and ask 3 other students.</p>
        <figure class="photo-frame" style="max-width:480px;margin:0 auto;">
          <img src="./images/p1-l26/interview.jpg" alt="A student interviewing a classmate and taking notes in her notebook." loading="lazy">
        </figure>
      `
    },
    {
      id: "1.26.4",
      type: "custom-html",
      labelEn: "1.26.4 Report",
      icons: ["speak"],
      instructionEnHtml: "Finally, tell<sup>4</sup> the class about one friend. Use “she’s”/“he’s” and “her”/“his”.",
      instructionTetHtml: "Ikusliu, fó sai ba klase kona-ba kolega ida. Uza “she’s”/“he’s” no “her”/“his”.",
      bodyHtml: `
        <div class="story-banner" style="font-size:0.98rem;font-weight:700;max-width:600px;">
          “This is my friend. His name is Jose. He’s 14 years old, and he’s from Dili.”
        </div>
        <figure class="photo-frame" style="max-width:480px;margin:0 auto;">
          <img src="./images/p1-l26/report.jpg" alt="Student introducing her friend to the class." loading="lazy">
        </figure>
        <ul class="lesson-footnotes">
          <li><strong>3</strong> walk around : <em>la’o bá-mai</em></li>
          <li><strong>4</strong> tell : <em>fó sai</em></li>
        </ul>
      `
    }
  ]
};
