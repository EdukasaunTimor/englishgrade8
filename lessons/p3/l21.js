window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["3-21"] = {
  period: 3,
  lesson: 21,
  code: "P3 L21",
  pages: "166–167",
  titleEn: "The 90-Second Movie",
  titleTet: "Filme ho Segundu 90",
  offlineAssets: [
    "./lessons/p3/l21.js",
    "./images/p3-l21/emotions.jpg",
    "./images/p3-l21/mysterious-key.jpg",
    "./images/p3-l21/broken-phone.jpg",
    "./images/p3-l21/lost-cat.jpg",
    "./images/p3-l21/winning-ticket.jpg",
    "./images/vowels/black-cat.png",
    "./images/vowels/gray-day.png",
    "./images/vowels/red-pepper.png",
    "./images/vowels/white-tie.png",
    "./audio/K8-03-21-01_Vocabulary.mp3"
  ],
  sections: [
    {
      id: "3.21.1",
      type: "custom-html",
      labelEn: "3.21.1 Vocabulary",
      icons: ["listen", "speak"],
      instructionEn: "Listen and say the emotion with feeling. Then say the sentence with the emotion that your teacher says: “I am going to the park.”",
      instructionTet: "Rona no dehan emosaun ne’e ho sentimentu. Fó sai fraze ho emosaun ne’ebé manorin dehan.",
      audio: {
        id: "K8-03-21-01",
        title: "3.21.1 — Vocabulary: Emotions",
        file: "./audio/K8-03-21-01_Vocabulary.mp3"
      },
      bodyHtml: `
        <figure class="photo-frame" style="max-width:600px;margin:0 auto 14px;">
          <img src="./images/p3-l21/emotions.jpg" alt="Four faces showing happy, angry, scared, and tired emotions" loading="lazy">
        </figure>
        <div class="vocab-card" style="max-width:560px;margin:0 auto;">
          <div class="vocab-list-grid vocab-list-grid--2col">
            <div class="vocab-list-row"><img src="./images/vowels/black-cat.png" class="vowel-dot-img" alt=""><strong>happy</strong></div>
            <div class="vocab-list-row"><img src="./images/vowels/gray-day.png" class="vowel-dot-img" alt=""><strong>angry</strong></div>
            <div class="vocab-list-row"><img src="./images/vowels/red-pepper.png" class="vowel-dot-img" alt=""><strong>scared</strong></div>
            <div class="vocab-list-row"><img src="./images/vowels/white-tie.png" class="vowel-dot-img" alt=""><strong>tired</strong></div>
          </div>
          <p class="practice-lead" style="margin-top:12px;"><strong>Practice sentence:</strong> “I am going to the park.”</p>
        </div>
      `
    },
    {
      id: "3.21.2",
      type: "custom-html",
      labelEn: "3.21.2 “Story Map”",
      icons: ["read", "write"],
      instructionEn: "To tell a good story, we need structure. Read the example and copy the “Story Map” structure table in your notebook.",
      instructionTet: "Atu konta istória di’ak, ita presiza estrutura. Kopia tabela ne’e iha kadernu.",
      bodyHtml: `
        <div class="info-callout-box" style="margin-bottom:14px;">
          <strong>Example:</strong> A boy finds a mysterious key (<strong>Beginning</strong>). He tries to open a door in the school (<strong>Problem</strong>). The door opens to a room full of pizza (<strong>Solution / Climax</strong>). He is very happy (<strong>End</strong>).
        </div>
        <div class="lang-focus-card">
          <h3 class="lang-focus-heading">“Story Map” structure</h3>
          <p class="lang-focus-sub">Estrutura “Mapa Istória”</p>
          <div class="interview-table-scroll">
            <table class="lf-table">
              <thead>
                <tr><th>Phase</th><th>Description</th><th>Useful words</th></tr>
              </thead>
              <tbody>
                <tr>
                  <td><strong>beginning</strong><br><em>hahú / inísiu</em></td>
                  <td>Introduce the characters, location, and beginning action.<br><em>Introdús personajen, fatin, no asaun dahuluk.</em></td>
                  <td><strong>First, …</strong><br><em>Uluknanain / Primeiru</em></td>
                </tr>
                <tr>
                  <td><strong>problem</strong><br><em>problema</em></td>
                  <td>Something goes wrong!<br><em>Buat ruma la’o sala!</em></td>
                  <td><strong>Suddenly, … / But, …</strong><br><em>Derrepente / Maibé</em></td>
                </tr>
                <tr>
                  <td><strong>solution</strong><br><em>solusaun</em></td>
                  <td>The characters fix the problem.<br><em>Personajen sira rezolve problema.</em></td>
                  <td><strong>Then, … / So, …</strong><br><em>Tuirmai / Entaun</em></td>
                </tr>
                <tr>
                  <td><strong>end</strong><br><em>finál / remata</em></td>
                  <td>The characters feel…<br><em>Personajen sira sente…</em></td>
                  <td><strong>Finally, …</strong><br><em>Ikusliu / Finalmente</em></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      `
    },
    {
      id: "3.21.3",
      type: "custom-html",
      labelEn: "3.21.3 Practice",
      icons: ["speak", "write"],
      instructionEn: "As a class, choose an object and quickly complete a Story Map.",
      instructionTet: "Hamutuk nu’udar klase, hili objetu ida no kompleta Mapa Istória lalais.",
      bodyHtml: `
        <div class="vocab-card" style="margin-bottom:16px;">
          <div class="vocab-grid vocab-grid--square">
            <div class="vocab-grid-item">
              <img src="./images/p3-l21/mysterious-key.jpg" alt="A mysterious key" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en">a mysterious key</span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p3-l21/broken-phone.jpg" alt="A broken phone" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en">a broken phone</span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p3-l21/lost-cat.jpg" alt="A lost cat" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en">a lost cat</span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p3-l21/winning-ticket.jpg" alt="A winning ticket" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en">a winning ticket</span>
            </div>
          </div>
        </div>
        <div class="interview-table-scroll">
          <table class="interview-table">
            <thead>
              <tr><th>Phase</th><th>Story</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>beginning</strong></td><td><input type="text" class="interview-cell-input" placeholder="First, ..." aria-label="Story beginning"></td></tr>
              <tr><td><strong>problem</strong></td><td><input type="text" class="interview-cell-input" placeholder="Suddenly, ..." aria-label="Story problem"></td></tr>
              <tr><td><strong>solution</strong></td><td><input type="text" class="interview-cell-input" placeholder="Then, ..." aria-label="Story solution"></td></tr>
              <tr><td><strong>end</strong></td><td><input type="text" class="interview-cell-input" placeholder="Finally, ..." aria-label="Story end"></td></tr>
            </tbody>
          </table>
        </div>
      `
    }
  ]
};
