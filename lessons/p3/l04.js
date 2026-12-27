window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["3-4"] = {
  period: 3,
  lesson: 4,
  code: "P3 L4",
  pages: "132–133",
  titleEn: "Countries Near Us",
  titleTet: "Nasaun sira-ne’ebé Besik Ita",
  offlineAssets: [
    "./lessons/p3/l04.js",
    "./images/p3-l4/asean-students.jpg",
    "./images/flags/asean.png",
    "./images/flags/brunei.png",
    "./images/flags/cambodia.png",
    "./images/flags/indonesia.png",
    "./images/flags/laos.png",
    "./images/flags/malaysia.png",
    "./images/flags/myanmar.png",
    "./images/flags/philippines.png",
    "./images/flags/singapore.png",
    "./images/flags/thailand.png",
    "./images/flags/timor-leste.png",
    "./images/flags/vietnam.png",
    "./audio/K8-03-04-02_Vocabulary.mp3"
  ],
  sections: [
    {
      id: "3.4.1",
      type: "practice",
      labelEn: "3.4.1 Listening",
      icons: ["listen", "write"],
      instructionEn: "Copy the table, then listen to the students. Where are they from?",
      instructionTet: "Kopia tabela ne’e, tuirmai rona estudante sira. Sira hosi ne’ebé?",
      photo: {
        src: "./images/p3-l4/asean-students.jpg",
        alt: "Students from ASEAN countries holding their national flags."
      },
      wordBank: ["Timor-Leste", "Malaysia", "Thailand", "Singapore", "Indonesia", "Vietnam"],
      questions: [
        { beforeBlank: "Siti → ", afterBlank: "", inputType: "tap-chip", answer: "Indonesia", ariaLabel: "Siti's country" },
        { beforeBlank: "Nur → ", afterBlank: "", inputType: "tap-chip", answer: "Malaysia", ariaLabel: "Nur's country" },
        { beforeBlank: "Wei → ", afterBlank: "", inputType: "tap-chip", answer: "Singapore", ariaLabel: "Wei's country" },
        { beforeBlank: "Linh → ", afterBlank: "", inputType: "tap-chip", answer: "Vietnam", ariaLabel: "Linh's country" },
        { beforeBlank: "Mali → ", afterBlank: "", inputType: "tap-chip", answer: "Thailand", ariaLabel: "Mali's country" },
        { beforeBlank: "Jorge → ", afterBlank: "", inputType: "tap-chip", answer: "Timor-Leste", ariaLabel: "Jorge's country" }
      ],
      reference: {
        folderLabel: "Transcript",
        resourceId: "audio-transcripts",
        transcriptCode: "3.4.1",
        en: "Read Audio Transcript 3.4.1",
        tet: "Lee Testu Audio 3.4.1"
      }
    },
    {
      id: "3.4.2",
      type: "custom-html",
      labelEn: "3.4.2 Vocabulary",
      icons: ["listen", "repeat"],
      instructionEn: "Listen and repeat. Countries and nationalities¹ near us.",
      instructionTet: "Rona no repete. Nasaun no nasionalidade sira-ne’ebé besik ita.",
      audio: {
        id: "K8-03-04-02",
        title: "3.4.2 — Vocabulary: ASEAN Countries & Nationalities",
        file: "./audio/K8-03-04-02_Vocabulary.mp3"
      },
      bodyHtml: `
        <div class="flag-grid">
          <div class="flag-card"><img src="./images/flags/brunei.png" alt="Flag of Brunei" class="flag-img"><span class="flag-country">Brunei</span><span class="flag-nat">Bruneian</span></div>
          <div class="flag-card"><img src="./images/flags/cambodia.png" alt="Flag of Cambodia" class="flag-img"><span class="flag-country">Cambodia</span><span class="flag-nat">Cambodian</span></div>
          <div class="flag-card"><img src="./images/flags/indonesia.png" alt="Flag of Indonesia" class="flag-img"><span class="flag-country">Indonesia</span><span class="flag-nat">Indonesian</span></div>
          <div class="flag-card"><img src="./images/flags/laos.png" alt="Flag of Laos" class="flag-img"><span class="flag-country">Laos</span><span class="flag-nat">Lao</span></div>
          <div class="flag-card"><img src="./images/flags/malaysia.png" alt="Flag of Malaysia" class="flag-img"><span class="flag-country">Malaysia</span><span class="flag-nat">Malaysian</span></div>
          <div class="flag-card"><img src="./images/flags/myanmar.png" alt="Flag of Myanmar" class="flag-img"><span class="flag-country">Myanmar</span><span class="flag-nat">Burmese</span></div>
          <div class="flag-card"><img src="./images/flags/philippines.png" alt="Flag of Philippines" class="flag-img"><span class="flag-country">Philippines</span><span class="flag-nat">Filipino</span></div>
          <div class="flag-card"><img src="./images/flags/singapore.png" alt="Flag of Singapore" class="flag-img"><span class="flag-country">Singapore</span><span class="flag-nat">Singaporean</span></div>
          <div class="flag-card"><img src="./images/flags/thailand.png" alt="Flag of Thailand" class="flag-img"><span class="flag-country">Thailand</span><span class="flag-nat">Thai</span></div>
          <div class="flag-card"><img src="./images/flags/timor-leste.png" alt="Flag of Timor-Leste" class="flag-img"><span class="flag-country">Timor-Leste</span><span class="flag-nat">Timorese</span></div>
          <div class="flag-card"><img src="./images/flags/vietnam.png" alt="Flag of Vietnam" class="flag-img"><span class="flag-country">Vietnam</span><span class="flag-nat">Vietnamese</span></div>
          <div class="flag-card"><img src="./images/flags/asean.png" alt="Flag of ASEAN" class="flag-img"><span class="flag-country">ASEAN</span><span class="flag-nat">Southeast Asia</span></div>
        </div>
        <ul class="lesson-footnotes">
          <li><strong>1</strong> nationality : <em>nasionalidade</em></li>
        </ul>
      `
    },
    {
      id: "3.4.3",
      type: "custom-html",
      labelEn: "3.4.3 Language focus",
      icons: ["write"],
      instructionEn: "Look at the end of the nationalities in 3.4.2. Sort each nationality into the correct column.",
      instructionTet: "Haree ba nasionalidade nia rohan iha 3.4.2. Tau iha koluna ne’ebé loos.",
      bodyHtml: `
        <div class="sort-exercise">
          <div class="sort-prompt"><strong>Tap a nationality, then tap its ending group (-n, -ese, or other):</strong></div>
          <div class="sort-bank">
            <button type="button" class="word-chip sort-chip" data-word="Cambodian" data-cat="n">Cambodian</button>
            <button type="button" class="word-chip sort-chip" data-word="Indonesian" data-cat="n">Indonesian</button>
            <button type="button" class="word-chip sort-chip" data-word="Malaysian" data-cat="n">Malaysian</button>
            <button type="button" class="word-chip sort-chip" data-word="Singaporean" data-cat="n">Singaporean</button>
            <button type="button" class="word-chip sort-chip" data-word="Timorese" data-cat="ese">Timorese</button>
            <button type="button" class="word-chip sort-chip" data-word="Vietnamese" data-cat="ese">Vietnamese</button>
            <button type="button" class="word-chip sort-chip" data-word="Filipino" data-cat="other">Filipino</button>
            <button type="button" class="word-chip sort-chip" data-word="Thai" data-cat="other">Thai</button>
          </div>
          <div class="sort-buckets sort-buckets--3">
            <div class="sort-bucket sort-bucket--neutral" data-bucket="n" tabindex="0" role="button">
              <h4 class="sort-bucket-title">-n</h4>
              <ul class="sort-bucket-list">
                <li class="sort-placed sort-placed--example">Ex. Bruneian</li>
              </ul>
            </div>
            <div class="sort-bucket sort-bucket--green" data-bucket="ese" tabindex="0" role="button">
              <h4 class="sort-bucket-title">-ese</h4>
              <ul class="sort-bucket-list">
                <li class="sort-placed sort-placed--example">Ex. Burmese</li>
              </ul>
            </div>
            <div class="sort-bucket sort-bucket--amber" data-bucket="other" tabindex="0" role="button">
              <h4 class="sort-bucket-title">other</h4>
              <ul class="sort-bucket-list">
                <li class="sort-placed sort-placed--example">Ex. Lao</li>
              </ul>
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
      id: "3.4.4",
      type: "custom-html",
      labelEn: "3.4.4 Game",
      icons: ["speak"],
      instructionEn: "Mix and Mingle",
      instructionTet: "Halimar no Koñese Malu",
      bodyHtml: `
        <div class="game-steps-card" style="margin-bottom:14px;">
          <h3 class="game-steps-heading">How to play:</h3>
          <ul class="game-steps-list">
            <li>Your teacher will assign you a country.</li>
            <li>Role play as a person from that country.</li>
            <li>Introduce yourself to three other people!</li>
          </ul>
        </div>
        <div class="dialogue-card" style="max-width:560px;margin:0 auto;">
          <ul class="dialogue-lines">
            <li class="dialogue-line">
              <div class="speaker-col"><span class="speaker-badge speaker-badge--a">A</span></div>
              <div class="line-text"><span class="line-en">Hello! Where are you from?</span></div>
            </li>
            <li class="dialogue-line">
              <div class="speaker-col"><span class="speaker-badge speaker-badge--b">B</span></div>
              <div class="line-text"><span class="line-en">I’m from (country). I’m (nationality). And you?</span></div>
            </li>
            <li class="dialogue-line">
              <div class="speaker-col"><span class="speaker-badge speaker-badge--a">A</span></div>
              <div class="line-text"><span class="line-en">I’m from (country). I’m (nationality).</span></div>
            </li>
          </ul>
        </div>
      `
    }
  ]
};
