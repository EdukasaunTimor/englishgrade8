window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-25"] = {
  period: 2,
  lesson: 25,
  code: "P2 L25",
  pages: "112–113",
  titleEn: "Review 1: Classroom Confusion",
  titleTet: "Revizaun 1: Konfuzaun iha Sala-aula",
  offlineAssets: [
    "./lessons/p2/l25.js",
    "./images/p2-l25/messy-classroom.jpg",
    "./images/vowels/olive-sock.png",
    "./images/vowels/black-cat.png",
    "./images/vowels/white-tie.png",
    "./images/vowels/blue-moon.png"
  ],
  sections: [
    {
      id: "2.25.1",
      type: "custom-html",
      labelEn: "2.25.1 Reading",
      icons: ["read", "speak"],
      instructionEn: "Read the story. Answer the questions: What does the teacher look for? Where does she find it? How many things can you find in her classroom?",
      instructionTet: "Lee istória ne’e no hatán pergunta sira.",
      bodyHtml: `
        <div class="story-banner">Where’s my pen?</div>
        <div class="split-grid" style="align-items:center;">
          <div class="reading-prose-card">
            <p>Filomena is a teacher for grade 8. Today, her classroom is <strong>untidy</strong>! She looks<sup>1</sup> for her pen. She has a chalkboard and an eraser, but she doesn’t have a pen.</p>
            <p>She asks Lito, “Do you have a pen?” Lito says, “No, I don’t. I have a pencil.” Then, they look under a big desk. They find<sup>2</sup> a blue pen! Filomena is happy. She says, “Now I have my pen!”</p>
          </div>
          <figure class="photo-frame">
            <img src="./images/p2-l25/messy-classroom.jpg" alt="Untidy classroom with Filomena and Lito looking for a blue pen under a big desk." loading="lazy">
          </figure>
        </div>
        <ul class="lesson-footnotes">
          <li><strong>1</strong> look for : <em>buka</em></li>
          <li><strong>2</strong> find : <em>hetan</em></li>
        </ul>
      `
    },
    {
      id: "2.25.2",
      type: "custom-html",
      labelEn: "2.25.2 Speaking",
      icons: ["speak"],
      instructionEn: "Look at the picture. Discuss the questions.",
      instructionTet: "Haree ba imajen. Diskute pergunta sira.",
      bodyHtml: `
        <div class="info-callout-box" style="text-align:center;">
          <p style="margin:0 0 8px;"><strong>opposite</strong> : <em>kontráriu</em> &nbsp;·&nbsp; Small is the opposite of big.</p>
          <p style="margin:0;">• What does “untidy” mean?<br>• What is the opposite of “untidy”?<br>• How is your classroom?</p>
        </div>
      `
    },
    {
      id: "2.25.3",
      type: "language-focus",
      labelEn: "2.25.3 Language focus",
      icons: ["write"],
      instructionEn: "Copy the table.",
      instructionTet: "Kopia tabela ne’e.",
      table: {
        headers: ["Adjective", "Opposite with un-", "Meaning"],
        rows: [
          ["happy", "unhappy", "lahaksolok"],
          ["tidy", "untidy", "lamoos"],
          ["kind", "unkind", "ladi’ak"],
          ["usual", "unusual", "labaibain"]
        ]
      }
    },
    {
      id: "2.25.4",
      type: "practice",
      labelEn: "2.25.4 Practice",
      icons: ["write"],
      instructionEn: "Complete the exercise.",
      instructionTet: "Kompleta ezersísiu ne’e.",
      wordBank: ["untidy", "unhappy", "unkind", "unusual"],
      questions: [
        { beforeBlank: "Filomena cannot find her pen because her classroom is ", afterBlank: ".", inputType: "tap-chip", answer: "untidy", ariaLabel: "Q1" },
        { beforeBlank: "The student lost¹ his book and is not smiling. He is ", afterBlank: ".", tet: "1 lost : lakon", inputType: "tap-chip", answer: "unhappy", ariaLabel: "Q2" },
        { beforeBlank: "When you take² a pencil without asking, it is not good. It is ", afterBlank: ".", tet: "2 take : foti", inputType: "tap-chip", answer: "unkind", ariaLabel: "Q3" },
        { beforeBlank: "It is not normal to see snow³ in Dili. It is very ", afterBlank: ".", tet: "3 snow : neve", inputType: "tap-chip", answer: "unusual", ariaLabel: "Q4" }
      ]
    }
  ]
};
