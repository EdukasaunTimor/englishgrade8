window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-17"] = {
  period: 2,
  lesson: 17,
  code: "P2 L17",
  pages: "96–97",
  titleEn: "Her Name, His Name",
  titleTet: "Ninia Naran, Ninia Naran",
  offlineAssets: [
    "./lessons/p2/l17.js",
    "./images/p2-l17/zelia-carlos-dog.jpg",
    "./images/vowels/purple-shirt.png",
    "./images/vowels/silver-pin.png",
    "./audio/K8-02-17-01_Reading.mp3",
    "./audio/K8-02-17-02_Language-Focus.mp3"
  ],
  sections: [
    {
      id: "2.17.1",
      type: "dialogue",
      labelEn: "2.17.1 Reading",
      icons: ["read", "listen"],
      instructionEn: "Read and listen.",
      instructionTet: "Lee no rona.",
      audio: {
        id: "K8-02-17-01",
        title: "2.17.1 — Reading: Zelia, Carlos and Their Dog",
        file: "./audio/K8-02-17-01_Reading.mp3"
      },
      cardTitleEn: "Zelia, Carlos and Their Dog",
      lines: [
        { plain: true, enHtml: "Hello! This is my sister. <strong>Her</strong> name is Zelia." },
        { plain: true, enHtml: "This is my brother. <strong>His</strong> name is Carlos." },
        { plain: true, enHtml: "And this is our dog. <strong>Its</strong> name is… Doggie!" }
      ],
      photo: {
        src: "./images/p2-l17/zelia-carlos-dog.jpg",
        alt: "Zelia and Carlos sitting happily on either side of their dog Doggie."
      }
    },
    {
      id: "2.17.2",
      type: "language-focus",
      labelEn: "2.17.2 Language focus",
      icons: ["listen", "repeat"],
      instructionEn: "Listen and repeat.",
      instructionTet: "Rona no repete.",
      audio: {
        id: "K8-02-17-02",
        title: "2.17.2 — Language Focus",
        file: "./audio/K8-02-17-02_Language-Focus.mp3"
      },
      pronounCards: [
        { word: "her", slug: "purple-shirt", caption: "her name" },
        { word: "his", slug: "silver-pin", caption: "his name" },
        { word: "its", slug: "silver-pin", caption: "its name" }
      ]
    },
    {
      id: "2.17.2b",
      type: "practice",
      labelEn: "2.17.2 Possessive adjectives",
      icons: ["write"],
      instructionEn: "Complete the table in your notebook.",
      instructionTet: "Kompleta tabela ne’e iha kadernu.",
      wordBank: [{ label: "her", value: "her", usedExample: true }, "his", "its"],
      questions: [
        { beforeBlank: "", prefilled: "her", afterBlank: " → ninia (ema feto)" },
        { beforeBlank: "", afterBlank: " → ninia (ema mane)", inputType: "tap-chip", answer: "his", ariaLabel: "his" },
        { beforeBlank: "", afterBlank: " → ninia (ideia, animál, sasán)", inputType: "tap-chip", answer: "its", ariaLabel: "its" }
      ]
    },
    {
      id: "2.17.3",
      type: "practice",
      labelEn: "2.17.3 Practice",
      icons: ["write"],
      instructionEn: "Fill in the blanks. Use each word one time.",
      instructionTet: "Enxe mamuk sira. Uza liafuan ida-idak dala ida de’it.",
      leadInEn: "<strong>Ex.</strong> This is <u>my</u> <u>sister</u>.",
      wordBank: [
        { label: "my", value: "my", usedExample: true },
        "your", "our", "their", "her", "his", "its",
        "name", "classroom", "notebook", "school",
        { label: "sister", value: "sister", usedExample: true },
        "bag", "name"
      ],
      questions: [
        {
          blanks: [
            { before: "", inputType: "tap-chip", answer: "Our|our", placeholder: "possessive", ariaLabel: "Q1 possessive" },
            { before: " ", inputType: "tap-chip", answer: "classroom", placeholder: "noun", ariaLabel: "Q1 noun", after: " has many desks." }
          ]
        },
        {
          blanks: [
            { before: "She writes in ", inputType: "tap-chip", answer: "her", placeholder: "possessive", ariaLabel: "Q2 possessive" },
            { before: " ", inputType: "tap-chip", answer: "notebook", placeholder: "noun", ariaLabel: "Q2 noun", after: "." }
          ]
        },
        {
          blanks: [
            { before: "", inputType: "tap-chip", answer: "Their|their", placeholder: "possessive", ariaLabel: "Q3 possessive" },
            { before: " ", inputType: "tap-chip", answer: "school", placeholder: "noun", ariaLabel: "Q3 noun", after: " is in Suai." }
          ]
        },
        {
          blanks: [
            { before: "", inputType: "tap-chip", answer: "Its|its", placeholder: "possessive", ariaLabel: "Q4 possessive" },
            { before: " ", inputType: "tap-chip", answer: "name", placeholder: "noun", ariaLabel: "Q4 noun", after: " is Doggie." }
          ]
        },
        {
          blanks: [
            { before: "What’s ", inputType: "tap-chip", answer: "your", placeholder: "possessive", ariaLabel: "Q5 possessive" },
            { before: " ", inputType: "tap-chip", answer: "name", placeholder: "noun", ariaLabel: "Q5 noun", after: "?" }
          ]
        },
        {
          blanks: [
            { before: "", inputType: "tap-chip", answer: "His|his", placeholder: "possessive", ariaLabel: "Q6 possessive" },
            { before: " ", inputType: "tap-chip", answer: "bag", placeholder: "noun", ariaLabel: "Q6 noun", after: " is on the desk." }
          ]
        }
      ]
    }
  ]
};
