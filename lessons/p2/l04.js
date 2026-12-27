window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-4"] = {
  period: 2,
  lesson: 4,
  code: "P2 L4",
  pages: "70–71",
  titleEn: "Do you have a pen? Yes, I do!",
  titleTet: "Ó iha lapizeira? Sin, ha’u iha!",
  offlineAssets: [
    "./lessons/p2/l04.js",
    "./images/p2-l4/students-talking.jpg",
    "./images/p2-l4/backpack-open.jpg",
    "./audio/K8-02-03-02_Dialogue.mp3"
  ],
  sections: [
    {
      id: "2.4.1",
      type: "dialogue",
      labelEn: "2.4.1 Dialogue",
      icons: ["listen", "speak"],
      instructionEn: "Listen. Then practice with a partner.",
      instructionTet: "Rona. Tuirmai pratika ho kolega.",
      audio: {
        id: "K8-02-03-02",
        title: "2.4.1 — Dialogue",
        file: "./audio/K8-02-03-02_Dialogue.mp3"
      },
      lines: [
        { role: "Mario:", en: "Hi, Ana. Do we have English class today?" },
        { role: "Ana:", en: "Yes, we do! Mario, do you have an extra pen?" },
        { role: "Mario:", en: "Yes, I do. Here you go." },
        { role: "Ana:", en: "Thank you! Do you have a ruler?" },
        { role: "Mario:", en: "No, I don’t. Sorry." },
        { role: "Ana:", enHtml: "That’s okay. Do they sell<sup>1</sup> rulers in the shop<sup>2</sup>?" },
        { role: "Mario:", enHtml: "Yes, they do. Let’s<sup>3</sup> go buy<sup>4</sup> one!" }
      ],
      footnotes: [
        "<strong>1</strong> sell : <em>fa’an</em>",
        "<strong>2</strong> shop : <em>loja</em>",
        "<strong>3</strong> let’s : <em>mai ita</em>",
        "<strong>4</strong> buy : <em>sosa</em>"
      ],
      photo: {
        src: "./images/p2-l4/students-talking.jpg",
        alt: "Mario and Ana talking outside the classroom."
      }
    },
    {
      id: "2.4.2",
      type: "practice",
      labelEn: "2.4.2 Practice",
      icons: ["write"],
      instructionEn: "Fill in the words from the dialogue.",
      instructionTet: "Enxe liafuan sira hosi diálogu.",
      questions: [
        {
          blanks: [
            { before: "Q: ", inputType: "text", answer: "Do", placeholder: "word", short: true, ariaLabel: "Q1 word 1" },
            { before: " you ", inputType: "text", answer: "have", placeholder: "word", short: true, ariaLabel: "Q1 word 2" },
            { before: " a pen?  A: Yes, I ", inputType: "text", answer: "do", placeholder: "word", short: true, ariaLabel: "Q1 word 3", after: "." }
          ]
        },
        {
          blanks: [
            { before: "Q: ", inputType: "text", answer: "Do", placeholder: "word", short: true, ariaLabel: "Q2 word 1" },
            { before: " you ", inputType: "text", answer: "have", placeholder: "word", short: true, ariaLabel: "Q2 word 2" },
            { before: " a ruler?  A: No, I ", inputType: "text", answer: "don’t|don't|do not", placeholder: "word", short: true, ariaLabel: "Q2 word 3", after: "." }
          ]
        },
        {
          blanks: [
            { before: "Q: ", inputType: "text", answer: "Do", placeholder: "word", short: true, ariaLabel: "Q3 word 1" },
            { before: " we ", inputType: "text", answer: "have", placeholder: "word", short: true, ariaLabel: "Q3 word 2" },
            { before: " English class?  A: Yes, we ", inputType: "text", answer: "do", placeholder: "word", short: true, ariaLabel: "Q3 word 3", after: "." }
          ]
        },
        {
          blanks: [
            { before: "Q: ", inputType: "text", answer: "Do", placeholder: "word", short: true, ariaLabel: "Q4 word 1" },
            { before: " they ", inputType: "text", answer: "have|sell", placeholder: "word", short: true, ariaLabel: "Q4 word 2" },
            { before: " rulers?  A: Yes, they ", inputType: "text", answer: "do", placeholder: "word", short: true, ariaLabel: "Q4 word 3", after: "." }
          ]
        }
      ]
    },
    {
      id: "2.4.3",
      type: "custom-html",
      labelEn: "2.4.3 Language focus",
      icons: ["write"],
      instructionEn: "Copy the chart.",
      instructionTet: "Kopia tabela ne’e.",
      bodyHtml: `
        <div class="lang-focus-card" style="margin-bottom:14px;">
          <table class="lf-table">
            <thead>
              <tr><th>?</th><th>Helping<sup>1</sup> verb</th><th>Subject</th><th>Main<sup>2</sup> verb</th><th>Object</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>?</strong></td>
                <td><strong>Do</strong></td>
                <td>I / you / we / they</td>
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
              <tr><td><strong>Yes,</strong></td><td>I / you / we / they</td><td><strong>do.</strong></td></tr>
              <tr><td><strong>No,</strong></td><td>I / you / we / they</td><td><strong>don’t.</strong></td></tr>
            </tbody>
          </table>
          <ul class="lesson-footnotes">
            <li><strong>1</strong> helping verb : <em>verbu ne’ebé tulun halo pergunta</em></li>
            <li><strong>2</strong> main verb : <em>verbu prinsipál</em></li>
          </ul>
        </div>
      `
    },
    {
      id: "2.4.4",
      type: "your-turn",
      labelEn: "2.4.4 Your turn!",
      icons: ["speak"],
      instructionEn: "Practice with a partner.",
      instructionTet: "Pratika ho kolega.",
      photo: {
        src: "./images/p2-l4/backpack-open.jpg",
        alt: "Open school backpack filled with notebook, pen, pencil, and supplies."
      },
      lines: [
        { speaker: "A", beforeBlank: "Do you have a / an ", afterBlank: "?", ariaLabel: "Classroom object" },
        { speaker: "B", text: "Yes, I do. (or) No, I don’t." }
      ],
      closingNoteEn: "a pen · a chalkboard · a pencil · an umbrella · an eraser · a trash can"
    }
  ]
};
