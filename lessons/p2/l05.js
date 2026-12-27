window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-5"] = {
  period: 2,
  lesson: 5,
  code: "P2 L5",
  pages: "72–73",
  titleEn: "Does he have a pen? Yes, he does!",
  titleTet: "Nia iha lapizeira? Loos, nia iha!",
  offlineAssets: [
    "./lessons/p2/l05.js",
    "./images/p2-l5/mario-gives-pen.jpg",
    "./images/p2-l1/girl-book.jpg",
    "./images/p2-l1/boy-backpack.jpg",
    "./images/p2-l1/girl-umbrella.jpg",
    "./images/p2-l1/boy-ruler.jpg",
    "./audio/K8-02-05-01_Dialogue.mp3"
  ],
  sections: [
    {
      id: "2.5.1",
      type: "dialogue",
      labelEn: "2.5.1 Dialogue",
      icons: ["read", "listen"],
      instructionEn: "Read and listen.",
      instructionTet: "Lee no rona.",
      audio: {
        id: "K8-02-05-01",
        title: "2.5.1 — Dialogue",
        file: "./audio/K8-02-05-01_Dialogue.mp3"
      },
      lines: [
        { plain: true, enHtml: "Ana is at school. She <strong>has</strong> her backpack, but she <strong>doesn’t have</strong> a pen." },
        { plain: true, enHtml: "<strong>Does</strong> Mario <strong>have</strong> an extra pen? Yes, he <strong>does</strong>! He <strong>has</strong> a pen." },
        { plain: true, enHtml: "<strong>Does</strong> he <strong>have</strong> a ruler? No, he <strong>doesn’t</strong>." }
      ],
      photo: {
        src: "./images/p2-l5/mario-gives-pen.jpg",
        alt: "Mario handing Ana an extra pen in the classroom."
      }
    },
    {
      id: "2.5.2",
      type: "practice",
      labelEn: "2.5.2 Practice",
      icons: ["write"],
      instructionEn: "Fill in the words from the dialogue.",
      instructionTet: "Enxe liafuan sira hosi diálogu.",
      questions: [
        { beforeBlank: "She ", afterBlank: " her backpack.", inputType: "text", answer: "has", placeholder: "word", ariaLabel: "Q1" },
        {
          blanks: [
            { before: "She ", inputType: "text", answer: "doesn’t|doesn't|does not", placeholder: "word", short: true, ariaLabel: "Q2a" },
            { before: " ", inputType: "text", answer: "have", placeholder: "word", short: true, ariaLabel: "Q2b", after: " a pen." }
          ]
        },
        {
          blanks: [
            { before: "", inputType: "text", answer: "Does", placeholder: "word", short: true, ariaLabel: "Q3a" },
            { before: " Mario ", inputType: "text", answer: "have", placeholder: "word", short: true, ariaLabel: "Q3b", after: " an extra pen?" }
          ]
        },
        {
          blanks: [
            { before: "", inputType: "text", answer: "Yes", placeholder: "Yes/No", short: true, ariaLabel: "Q4a" },
            { before: ", he ", inputType: "text", answer: "does", placeholder: "word", short: true, ariaLabel: "Q4b", after: "." }
          ]
        },
        {
          blanks: [
            { before: "", inputType: "text", answer: "Does", placeholder: "word", short: true, ariaLabel: "Q5a" },
            { before: " he ", inputType: "text", answer: "have", placeholder: "word", short: true, ariaLabel: "Q5b", after: " a ruler?" }
          ]
        },
        {
          blanks: [
            { before: "", inputType: "text", answer: "No", placeholder: "Yes/No", short: true, ariaLabel: "Q6a" },
            { before: ", he ", inputType: "text", answer: "doesn’t|doesn't|does not", placeholder: "word", short: true, ariaLabel: "Q6b", after: "." }
          ]
        }
      ]
    },
    {
      id: "2.5.3",
      type: "custom-html",
      labelEn: "2.5.3 Language focus",
      icons: ["write"],
      instructionEn: "Copy the chart.",
      instructionTet: "Kopia tabela ne’e.",
      bodyHtml: `
        <div class="lang-focus-card">
          <table class="lf-table">
            <thead>
              <tr><th>?</th><th>Helping verb</th><th>Subject</th><th>Main verb</th><th>Object</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>?</strong></td>
                <td><strong>Does</strong></td>
                <td>she / he / it</td>
                <td><strong>have</strong></td>
                <td>a pen?</td>
              </tr>
            </tbody>
          </table>
          <table class="lf-table" style="margin-top:12px;">
            <thead>
              <tr><th>Answer</th><th>Subject</th><th>Helping verb</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Yes,</strong></td><td>she / he / it</td><td><strong>does.</strong></td></tr>
              <tr><td><strong>No,</strong></td><td>she / he / it</td><td><strong>doesn’t.</strong></td></tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      id: "2.5.4",
      type: "custom-html",
      labelEn: "2.5.4 Speaking",
      icons: ["speak"],
      instructionEn: "Work with a partner. Look at the pictures. Use the words above the pictures to ask questions.",
      instructionTet: "Serbisu ho kolega. Haree ba imajen sira. Uza liafuan iha imajen leten atu husu pergunta.",
      bodyHtml: `
        <div class="dialogue-card" style="max-width:560px;margin:0 auto 18px;">
          <ul class="dialogue-lines">
            <li class="dialogue-line">
              <div class="speaker-col"><span class="speaker-badge speaker-badge--a">A</span></div>
              <div class="line-text"><span class="line-en">Does she / he have a / an _____________?</span></div>
            </li>
            <li class="dialogue-line">
              <div class="speaker-col"><span class="speaker-badge speaker-badge--b">B</span></div>
              <div class="line-text"><span class="line-en">Yes, she / he does. <em>(or)</em> No, she / he doesn’t.</span></div>
            </li>
          </ul>
        </div>
        <div class="story-comic-grid">
          <figure class="story-panel">
            <figcaption><strong>ruler / book / backpack</strong></figcaption>
            <img src="./images/p2-l1/girl-book.jpg" alt="Girl holding a book" loading="lazy">
          </figure>
          <figure class="story-panel">
            <figcaption><strong>ruler / book / backpack</strong></figcaption>
            <img src="./images/p2-l1/boy-backpack.jpg" alt="Boy wearing a backpack" loading="lazy">
          </figure>
          <figure class="story-panel">
            <figcaption><strong>ruler / book / umbrella</strong></figcaption>
            <img src="./images/p2-l1/girl-umbrella.jpg" alt="Girl holding an umbrella" loading="lazy">
          </figure>
          <figure class="story-panel">
            <figcaption><strong>ruler / notebook / eraser</strong></figcaption>
            <img src="./images/p2-l1/boy-ruler.jpg" alt="Boy holding a ruler" loading="lazy">
          </figure>
        </div>
      `
    }
  ]
};
