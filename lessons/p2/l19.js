window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-19"] = {
  period: 2,
  lesson: 19,
  code: "P2 L19",
  pages: "100–101",
  titleEn: "My Family Tree",
  titleTet: "Ha’u-nia Ai-hun Família",
  offlineAssets: [
    "./lessons/p2/l19.js",
    "./images/p2-l19/family-tree.jpg",
    "./audio/K8-02-19-02_Listening.mp3"
  ],
  sections: [
    {
      id: "2.19.1",
      type: "your-turn",
      labelEn: "2.19.1 Your turn!",
      icons: ["speak"],
      instructionEn: "Practice with a partner. Take turns. (mother · father · brother · sister)",
      instructionTet: "Pratika ho kolega. Troka malu.",
      lines: [
        { speaker: "A", html: `What’s your <input type="text" class="blank-input blank-input--inline" placeholder="mother" aria-label="Family member">’s name?` },
        { speaker: "B", html: `My <input type="text" class="blank-input blank-input--inline" placeholder="mother" aria-label="Family member">’s name is <input type="text" class="blank-input blank-input--inline" placeholder="name" aria-label="Name">.` }
      ]
    },
    {
      id: "2.19.2",
      type: "practice",
      labelEn: "2.19.2 Listening",
      icons: ["listen", "write"],
      instructionEn: "Copy the questions. Then listen and fill in the blanks.",
      instructionTet: "Kopia pergunta sira. Tuirmai rona no enxe mamuk sira.",
      audio: {
        id: "K8-02-19-02",
        title: "2.19.2 — Listening",
        file: "./audio/K8-02-19-02_Listening.mp3"
      },
      questions: [
        {
          promptEn: "Where does Lucia live?",
          blanks: [
            { before: "She ", inputType: "text", answer: "lives", placeholder: "verb", short: true, ariaLabel: "Q1 verb" },
            { before: " in ", inputType: "text", answer: "Bazartete|Likisa|Likisá|Liquica", placeholder: "place", short: true, ariaLabel: "Q1 place", after: "." }
          ]
        },
        {
          promptEn: "How many sisters does Lucia have?",
          blanks: [
            { before: "She has ", inputType: "text", answer: "one|1", placeholder: "number", short: true, ariaLabel: "Q2 number" },
            { before: " ", inputType: "text", answer: "sister", placeholder: "word", short: true, ariaLabel: "Q2 word", after: "." }
          ]
        },
        {
          promptEn: "How many brothers does she have?",
          blanks: [
            { before: "She ", inputType: "text", answer: "has", placeholder: "verb", short: true, ariaLabel: "Q3 verb" },
            { before: " ", inputType: "text", answer: "two|2", placeholder: "number", short: true, ariaLabel: "Q3 number" },
            { before: " ", inputType: "text", answer: "brothers", placeholder: "word", short: true, ariaLabel: "Q3 word", after: "." }
          ]
        }
      ]
    },
    {
      id: "2.19.2b",
      type: "practice",
      labelEn: "2.19.2 Lucia’s Family Tree",
      icons: ["draw", "listen"],
      instructionEn: "Draw Lucia’s family tree. Listen again and fill in the names and relationships.",
      instructionTet: "Dezeña Lucia nia ai-hun família. Rona fali no enxe naran no relasaun sira.",
      photo: {
        src: "./images/p2-l19/family-tree.jpg",
        alt: "Illustration of a branching family tree."
      },
      questions: [
        { beforeBlank: "Mother: ", prefilled: "Filomena" },
        { beforeBlank: "Father: ", afterBlank: "", inputType: "text", answer: "Lito", placeholder: "father's name", ariaLabel: "Lucia's father" },
        { beforeBlank: "Older brother: ", afterBlank: "", inputType: "text", answer: "Loro", placeholder: "brother's name", ariaLabel: "Lucia's older brother" },
        { beforeBlank: "Other brother: ", afterBlank: "", inputType: "text", answer: "Beto", placeholder: "brother's name", ariaLabel: "Lucia's other brother" },
        { beforeBlank: "Sister: ", afterBlank: "", inputType: "text", answer: "Jacinta", placeholder: "sister's name", ariaLabel: "Lucia's sister" }
      ]
    },
    {
      id: "2.19.3",
      type: "custom-html",
      labelEn: "2.19.3 Drawing",
      icons: ["draw"],
      instructionEn: "Draw your family tree.",
      instructionTet: "Dezeña ó-nia ai-hun família.",
      bodyHtml: `
        <div class="family-tree-card">
          <div class="family-tree-level">
            <div class="family-node"><strong>Mother</strong><span>(name)</span></div>
            <div class="family-node"><strong>Father</strong><span>(name)</span></div>
          </div>
          <div class="family-tree-connector">↓</div>
          <div class="family-tree-level">
            <div class="family-node"><strong>Brother / Sister</strong><span>(name)</span></div>
            <div class="family-node" style="border-color:var(--brand-navy);"><strong>(Your Name)</strong><span>Me</span></div>
            <div class="family-node"><strong>Brother / Sister</strong><span>(name)</span></div>
          </div>
        </div>
        <ul class="lesson-footnotes">
          <li><strong>1</strong> family tree : <em>ai-hun família</em></li>
          <li><strong>2</strong> relationship : <em>relasaun</em></li>
        </ul>
      `
    },
    {
      id: "2.19.4",
      type: "custom-html",
      labelEn: "2.19.4 Vocabulary",
      icons: ["write", "speak"],
      instructionEn: "Copy the table. Write words you know in English and Tetun. Ask your teacher for words you don’t know!",
      instructionTet: "Kopia tabela ne’e. Hakerek liafuan ne’ebé ó hatene iha Inglés no Tetun.",
      bodyHtml: `
        <div class="vocab-card">
          <h3 class="vocab-card-title">More words<sup>3</sup> for people in my family</h3>
          <div class="interview-table-scroll">
            <table class="lf-table">
              <thead>
                <tr><th colspan="2">English words I know<br><small><em>Liafuan Inglés ne’ebé ha’u hatene</em></small></th><th colspan="2">Words I don’t know<br><small><em>Liafuan ne’ebé ha’u la hatene</em></small></th></tr>
                <tr><th>English</th><th>Tetun</th><th>English</th><th>Tetun</th></tr>
              </thead>
              <tbody>
                <tr><td>mother</td><td>inan</td><td>cousin</td><td>primu / prima</td></tr>
                <tr><td>father</td><td>aman</td><td>aunt</td><td>tia</td></tr>
                <tr><td>sister</td><td>biin / alin-feto</td><td>uncle</td><td>tiu</td></tr>
                <tr><td>brother</td><td>maun / alin-mane</td><td>grandmother</td><td>avó-feto</td></tr>
                <tr><td></td><td></td><td>grandfather</td><td>avó-mane</td></tr>
              </tbody>
            </table>
          </div>
          <p class="practice-lead" style="margin-top:12px;">
            <strong>Ask your teacher!</strong> “What’s ________ in English?”<br>
            <em>For example, “What’s primu/prima in English?”</em>
          </p>
        </div>
        <ul class="lesson-footnotes">
          <li><strong>3</strong> more words : <em>liafuan barak liután</em></li>
        </ul>
      `
    }
  ]
};
