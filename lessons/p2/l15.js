window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-15"] = {
  period: 2,
  lesson: 15,
  code: "P2 L15",
  pages: "92–93",
  titleEn: "More Daily Routines",
  titleTet: "Rotina Loron-loron Tan",
  offlineAssets: [
    "./lessons/p2/l15.js",
    "./images/p2-l15/panel-01.jpg",
    "./images/p2-l15/panel-02.jpg",
    "./images/p2-l15/panel-03.jpg",
    "./images/p2-l15/panel-04.jpg",
    "./images/p2-l15/panel-05.jpg",
    "./images/p2-l15/panel-06.jpg",
    "./audio/K8-02-15-01_Reading.mp3"
  ],
  sections: [
    {
      id: "2.15.1",
      type: "custom-html",
      labelEn: "2.15.1 Reading",
      icons: ["read", "listen"],
      instructionEn: "Read and listen.",
      instructionTet: "Lee no rona.",
      audio: {
        id: "K8-02-15-01",
        title: "2.15.1 — Reading: My Sister’s and My Brother’s Day",
        file: "./audio/K8-02-15-01_Reading.mp3"
      },
      bodyHtml: `
        <div class="story-banner">My Sister’s and My Brother’s Day</div>
        <div class="story-comic-grid">
          <figure class="story-panel">
            <img src="./images/p2-l15/panel-01.jpg" alt="Edia in Dili, a university student" loading="lazy">
            <figcaption>This is my sister<sup>1</sup> Edia. She lives in Dili.<br>She’s a university student.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l15/panel-02.jpg" alt="Edia starting university class at 9 a.m." loading="lazy">
            <figcaption>She starts class at 9 a.m.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l15/panel-03.jpg" alt="Edia riding the bus home at 3 p.m." loading="lazy">
            <figcaption>She goes home at 3 p.m.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l15/panel-04.jpg" alt="Abrão's brother Jorge" loading="lazy">
            <figcaption>This is my brother<sup>2</sup> Jorge.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l15/panel-05.jpg" alt="Jorge waking up at 7 a.m." loading="lazy">
            <figcaption>He wakes up at 7 a.m.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l15/panel-06.jpg" alt="Jorge starting work at 8 a.m." loading="lazy">
            <figcaption>He starts work<sup>3</sup> at 8.</figcaption>
          </figure>
        </div>
        <ul class="lesson-footnotes">
          <li><strong>1</strong> sister : <em>biin / alin-feto</em></li>
          <li><strong>2</strong> brother : <em>maun / alin-mane</em></li>
          <li><strong>3</strong> work : <em>serbisu</em></li>
        </ul>
      `
    },
    {
      id: "2.15.2",
      type: "practice",
      labelEn: "2.15.2 Language focus",
      icons: ["write"],
      leadInEn: "Look at the verbs. What’s the difference?<br>I <strong>wake up</strong> at 6. → He <strong>wakes up</strong> at 7.<br>We <strong>start</strong> class at 8. → She <strong>starts</strong> class at 9.<br>We <strong>go</strong> home at 12. → She <strong>goes</strong> home at 3.",
      instructionEn: "Fill in the blank.",
      instructionTet: "Enxe mamuk ne’e.",
      questions: [
        {
          blanks: [
            { before: "Verbs with “she” and “he” add ", inputType: "text", answer: "s|-s|es|s / es", placeholder: "s", short: true, ariaLabel: "Third person singular ending", after: "." }
          ]
        }
      ]
    },
    {
      id: "2.15.3",
      type: "your-turn",
      labelEn: "2.15.3 Your turn!",
      icons: ["speak"],
      instructionEn: "Practice with a partner. Ask about Edia and Jorge.",
      instructionTet: "Pratika ho kolega. Husu kona-ba Edia no Jorge.",
      lines: [
        { speaker: "A", beforeBlank: "What time does she / he ", afterBlank: "?", ariaLabel: "Action" },
        { speaker: "B", html: `She / He <input type="text" class="blank-input blank-input--inline" placeholder="wakes up" aria-label="Verb"> at <input type="text" class="blank-input blank-input--inline" placeholder="7 a.m." aria-label="Time">.` }
      ]
    },
    {
      id: "2.15.4",
      type: "custom-html",
      labelEn: "2.15.4 Writing",
      icons: ["write"],
      instructionEn: "Write about you and your partner. Use the verbs in the box and write the time.",
      instructionTet: "Hakerek kona-ba ó no ó-nia kolega. Uza verbu iha kaixa no hakerek oras.",
      bodyHtml: `
        <div class="info-callout-box" style="text-align:center;">
          <strong>wake up &nbsp;·&nbsp; go to school &nbsp;·&nbsp; go home &nbsp;·&nbsp; eat dinner &nbsp;·&nbsp; go to sleep</strong>
        </div>
        <div class="interview-table-scroll">
          <table class="interview-table">
            <thead>
              <tr><th>I</th><th>(your partner’s name)</th></tr>
            </thead>
            <tbody>
              <tr class="interview-q-row"><td>Ex. I wake up at 6 a.m.</td><td>(She/He) wakes up at 6:30 a.m.</td></tr>
              <tr><td><input type="text" class="interview-cell-input" placeholder="1. I …" aria-label="My sentence 1"></td><td><input type="text" class="interview-cell-input" placeholder="1. She/He …" aria-label="Partner sentence 1"></td></tr>
              <tr><td><input type="text" class="interview-cell-input" placeholder="2. I …" aria-label="My sentence 2"></td><td><input type="text" class="interview-cell-input" placeholder="2. She/He …" aria-label="Partner sentence 2"></td></tr>
              <tr><td><input type="text" class="interview-cell-input" placeholder="3. I …" aria-label="My sentence 3"></td><td><input type="text" class="interview-cell-input" placeholder="3. She/He …" aria-label="Partner sentence 3"></td></tr>
              <tr><td><input type="text" class="interview-cell-input" placeholder="4. I …" aria-label="My sentence 4"></td><td><input type="text" class="interview-cell-input" placeholder="4. She/He …" aria-label="Partner sentence 4"></td></tr>
            </tbody>
          </table>
        </div>
      `
    }
  ]
};
