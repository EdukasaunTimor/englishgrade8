window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-18"] = {
  period: 2,
  lesson: 18,
  code: "P2 L18",
  pages: "98–99",
  titleEn: "My Family",
  titleTet: "Ha’u-nia Família",
  offlineAssets: [
    "./lessons/p2/l18.js",
    "./images/p2-l18/marco-family.jpg",
    "./audio/K8-02-18-01_Listening.mp3"
  ],
  sections: [
    {
      id: "2.18.1",
      type: "practice",
      labelEn: "2.18.1 Listening",
      icons: ["listen", "write"],
      leadInEn: "As you listen, think about these questions: <strong>Where are they from? How many people are in the family?</strong>",
      leadInTet: "Bainhira rona, hanoin kona-ba pergunta sira-ne’e.",
      instructionEn: "Listen to the story. Copy the text in your notebook, then listen again and fill in the blanks.",
      instructionTet: "Rona istória ne’e. Kopia testu iha kadernu, tuirmai rona fali no enxe mamuk sira.",
      audio: {
        id: "K8-02-18-01",
        title: "2.18.1 — Listening: This is My Family",
        file: "./audio/K8-02-18-01_Listening.mp3"
      },
      photo: {
        src: "./images/p2-l18/marco-family.jpg",
        alt: "Marco with his parents Pedro and Maria, his brother Carlos, and his sister Ana."
      },
      cardTitleEn: "This is My Family",
      questions: [
        {
          blanks: [
            { before: "Hello, I’m ", inputType: "text", answer: "Marco", placeholder: "name", short: true, ariaLabel: "Speaker name" },
            { before: ", and this is my family. We are from ", inputType: "text", answer: "Oecusse|Oecussi", placeholder: "place", short: true, ariaLabel: "Home municipality", after: ", and we live in Pante Macassar." }
          ],
          tet: "live in : hela iha"
        },
        {
          blanks: [
            { before: "My father’s name is ", inputType: "text", answer: "Pedro", placeholder: "name", short: true, ariaLabel: "Father name" },
            { before: ". He’s ", inputType: "text", answer: "40|forty", placeholder: "age", short: true, ariaLabel: "Father age", after: " years old." }
          ]
        },
        {
          blanks: [
            { before: "My mother’s name is ", inputType: "text", answer: "Maria", placeholder: "name", short: true, ariaLabel: "Mother name" },
            { before: ". She’s ", inputType: "text", answer: "38|thirty-eight|thirty eight", placeholder: "age", short: true, ariaLabel: "Mother age", after: " years old." }
          ]
        },
        {
          blanks: [
            { before: "I have one brother and one sister. My brother’s name is ", inputType: "text", answer: "Carlos", placeholder: "name", short: true, ariaLabel: "Brother name" },
            { before: ". He’s ", inputType: "text", answer: "9|nine", placeholder: "age", short: true, ariaLabel: "Brother age", after: " years old." }
          ]
        },
        {
          blanks: [
            { before: "My sister’s name is ", inputType: "text", answer: "Ana", placeholder: "name", short: true, ariaLabel: "Sister name" },
            { before: ". She’s ", inputType: "text", answer: "8|eight", placeholder: "age", short: true, ariaLabel: "Sister age", after: " years old." }
          ]
        }
      ]
    },
    {
      id: "2.18.2",
      type: "practice",
      labelEn: "2.18.2 Vocabulary",
      icons: ["write"],
      instructionEn: "Fill in the table.",
      instructionTet: "Enxe tabela ne’e.",
      questions: [
        { beforeBlank: "family : ", afterBlank: "", inputType: "text", answer: "família|familia", placeholder: "Tetun", ariaLabel: "family in Tetun" },
        { beforeBlank: "mother : ", afterBlank: "", inputType: "text", answer: "inan|amán|amá|inan/amá", placeholder: "Tetun", ariaLabel: "mother in Tetun" },
        { beforeBlank: "", afterBlank: " : aman / apá", inputType: "text", answer: "father", placeholder: "English", ariaLabel: "father in English" },
        { beforeBlank: "brother : ", afterBlank: "", inputType: "text", answer: "maun|alin-mane|maun/alin-mane|alin mane", placeholder: "Tetun", ariaLabel: "brother in Tetun" },
        { beforeBlank: "", afterBlank: " : alin-feto / biin", inputType: "text", answer: "sister", placeholder: "English", ariaLabel: "sister in English" }
      ]
    },
    {
      id: "2.18.3",
      type: "custom-html",
      labelEn: "2.18.3 Language focus",
      icons: ["write"],
      instructionEn: "Look at the sentences and copy the rule.",
      instructionTet: "Haree ba fraze sira no kopia regra ne’e.",
      bodyHtml: `
        <div class="info-callout-box" style="text-align:center;">
          <p style="margin:0 0 8px;">My father<strong>’s</strong> name is Pedro. &nbsp;·&nbsp; My sister<strong>’s</strong> name is Ana.</p>
          <p style="margin:0;"><strong>Use ’s to show possession.</strong><br><em>Uza ’s atu hatudu “-nia” (posesaun).</em></p>
        </div>
      `
    },
    {
      id: "2.18.4",
      type: "practice",
      labelEn: "2.18.4 Practice",
      icons: ["write"],
      instructionEn: "Fill in the blanks based on the story.",
      instructionTet: "Enxe mamuk sira bazeia ba istória.",
      questions: [
        { beforeBlank: "Marco’s father is ", afterBlank: ".", inputType: "text", answer: "Pedro", placeholder: "name", ariaLabel: "Q1" },
        { beforeBlank: "", afterBlank: "’s mother is Maria.", inputType: "text", answer: "Marco|Carlos|Ana", placeholder: "name", ariaLabel: "Q2" },
        { beforeBlank: "Carlos is Marco’s ", afterBlank: ".", inputType: "text", answer: "brother", placeholder: "relationship", ariaLabel: "Q3" },
        { beforeBlank: "Marco’s sister is ", afterBlank: ".", inputType: "text", answer: "Ana", placeholder: "name", ariaLabel: "Q4" },
        { beforeBlank: "Carlos’s brother is ", afterBlank: ".", inputType: "text", answer: "Marco", placeholder: "name", ariaLabel: "Q5" }
      ]
    },
    {
      id: "2.18.5",
      type: "your-turn",
      labelEn: "2.18.5 Writing",
      icons: ["write"],
      instructionEn: "Write about your family. (mother · father · brother · sister)",
      instructionTet: "Hakerek kona-ba ó-nia família.",
      lines: [
        { role: "1.", html: `My <input type="text" class="blank-input blank-input--inline" placeholder="mother" aria-label="Family member 1">’s name is <input type="text" class="blank-input blank-input--inline" placeholder="name" aria-label="Name 1">.` },
        { role: "2.", html: `My <input type="text" class="blank-input blank-input--inline" placeholder="father" aria-label="Family member 2">’s name is <input type="text" class="blank-input blank-input--inline" placeholder="name" aria-label="Name 2">.` }
      ],
      closingNoteEn: "write about : hakerek kona-ba"
    }
  ]
};
