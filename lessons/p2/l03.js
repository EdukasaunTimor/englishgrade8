window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-3"] = {
  period: 2,
  lesson: 3,
  code: "P2 L3",
  pages: "68–69",
  titleEn: "I have a backpack. He has a backpack.",
  titleTet: "Ha’u iha pasta. Nia iha pasta.",
  offlineAssets: [
    "./lessons/p2/l03.js",
    "./images/p2-l3/ana-mario-backpacks.jpg",
    "./images/p2-l1/pen.jpg",
    "./images/p1-l4/book.jpg",
    "./images/p2-l1/eraser.jpg",
    "./images/p1-l4/backpack.jpg",
    "./audio/K8-02-03-01_Dialogue.mp3"
  ],
  sections: [
    {
      id: "2.3.1",
      type: "dialogue",
      labelEn: "2.3.1 Dialogue",
      icons: ["listen"],
      instructionEn: "Listen.",
      instructionTet: "Rona.",
      audio: {
        id: "K8-02-03-01",
        title: "2.3.1 — Dialogue",
        file: "./audio/K8-02-03-01_Dialogue.mp3"
      },
      lines: [
        { plain: true, enHtml: "Hello! My name is Ana. I’m from Baucau. I’m a student in Grade 8." },
        { plain: true, enHtml: "Today I <strong>have</strong> English class. I <strong>have</strong> my backpack, and I <strong>have</strong> my notebook. I’m ready<sup>1</sup> to learn!" },
        { divider: true },
        { plain: true, enHtml: "This is Mario. He’s my friend. He <strong>has</strong> English class with me. He <strong>has</strong> his backpack, and he’s ready to learn, too!<sup>2</sup>" }
      ],
      footnotes: [
        "<strong>1</strong> ready : <em>prontu</em>",
        "<strong>2</strong> too : <em>mós</em>"
      ],
      photo: {
        src: "./images/p2-l3/ana-mario-backpacks.jpg",
        alt: "Ana and Mario standing together with their backpacks ready for school."
      }
    },
    {
      id: "2.3.2",
      type: "practice",
      labelEn: "2.3.2 Practice",
      icons: ["write"],
      instructionEn: "Fill in the blanks with words from the dialogue.",
      instructionTet: "Enxe mamuk sira ho liafuan hosi diálogu.",
      wordBank: ["have", "has"],
      reusableChips: true,
      questions: [
        { beforeBlank: "I ", afterBlank: " English class.", inputType: "tap-chip", answer: "have", ariaLabel: "Question 1" },
        { beforeBlank: "I ", afterBlank: " my backpack.", inputType: "tap-chip", answer: "have", ariaLabel: "Question 2" },
        { beforeBlank: "He ", afterBlank: " English class.", inputType: "tap-chip", answer: "has", ariaLabel: "Question 3" },
        { beforeBlank: "He ", afterBlank: " his backpack.", inputType: "tap-chip", answer: "has", ariaLabel: "Question 4" }
      ]
    },
    {
      id: "2.3.3",
      type: "language-focus",
      labelEn: "2.3.3 Language focus",
      icons: ["write"],
      topicEn: "Compare English and Tetun.",
      topicTet: "Kompara Inglés ho Tetun.",
      instructionEn: "Copy the table.",
      instructionTet: "Kopia tabela ne’e.",
      table: {
        headers: ["Pronoun", "English verb", "Tetun"],
        rows: [
          ["I / you / we / they", "have", "iha"],
          ["she / he / it", "has", "iha"]
        ]
      }
    },
    {
      id: "2.3.4",
      type: "practice",
      labelEn: "2.3.4 Practice",
      icons: ["write"],
      instructionEn: "Fill in the blanks with “have” or “has” and the object.",
      instructionTet: "Enxe mamuk ho “have” ka “has” no sasán nia naran.",
      questions: [
        {
          num: 1,
          thumb: "./images/p2-l1/pen.jpg",
          blanks: [
            { before: "I ", inputType: "text", answer: "have", placeholder: "have/has", short: true, ariaLabel: "Q1 verb" },
            { before: " a ", inputType: "text", answer: "pen", placeholder: "object", short: true, ariaLabel: "Q1 object", after: "." }
          ]
        },
        {
          num: 2,
          thumb: "./images/p1-l4/book.jpg",
          blanks: [
            { before: "He ", inputType: "text", answer: "has", placeholder: "have/has", short: true, ariaLabel: "Q2 verb" },
            { before: " a ", inputType: "text", answer: "book", placeholder: "object", short: true, ariaLabel: "Q2 object", after: "." }
          ]
        },
        {
          num: 3,
          thumb: "./images/p2-l1/eraser.jpg",
          blanks: [
            { before: "She ", inputType: "text", answer: "has", placeholder: "have/has", short: true, ariaLabel: "Q3 verb" },
            { before: " an ", inputType: "text", answer: "eraser", placeholder: "object", short: true, ariaLabel: "Q3 object", after: "." }
          ]
        },
        {
          num: 4,
          thumb: "./images/p1-l4/backpack.jpg",
          blanks: [
            { before: "You ", inputType: "text", answer: "have", placeholder: "have/has", short: true, ariaLabel: "Q4 verb" },
            { before: " a ", inputType: "text", answer: "backpack|bag", placeholder: "object", short: true, ariaLabel: "Q4 object", after: "." }
          ]
        },
        {
          num: 5,
          blanks: [
            { before: "We ", inputType: "text", answer: "have", placeholder: "have/has", short: true, ariaLabel: "Q5 verb", after: " English class." }
          ]
        }
      ]
    },
    {
      id: "2.3.5",
      type: "your-turn",
      labelEn: "2.3.5 Your turn!",
      icons: ["write", "speak"],
      questionBanner: {
        en: "What’s (What is) in your backpack?",
        tet: "Saida mak iha ó-nia pasta laran?"
      },
      instructionEn: "Write the question and your answer. Practice with your partner.",
      instructionTet: "Hakerek pergunta no ó-nia resposta. Pratika ho kolega.",
      lines: [
        { role: "Q:", text: "What’s in your backpack?" },
        { role: "A:", html: `I have (a / an) <input type="text" class="blank-input blank-input--inline" placeholder="thing 1" aria-label="First item"> and (a / an) <input type="text" class="blank-input blank-input--inline" placeholder="thing 2" aria-label="Second item">.` }
      ]
    }
  ]
};
