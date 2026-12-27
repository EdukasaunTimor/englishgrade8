window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-13"] = {
  period: 1,
  lesson: 13,
  code: "P1 L13",
  pages: "26–27",
  titleEn: "Where are you from?",
  titleTet: "Ó hosi ne’ebé?",
  offlineAssets: [
    "./lessons/p1/l13.js",
    "./images/p1-l13/dialogue-where-from.jpg",
    "./images/vowels/white-tie.png",
    "./images/vowels/red-pepper.png",
    "./images/vowels/orange-door.png",
    "./images/vowels/cup-of-mustard.png",
    "./images/vowels/gray-day.png",
    "./images/vowels/blue-moon.png",
    "./audio/K8-01-13-01_Dialogue.mp3",
    "./audio/K8-01-13-03_English-Sounds.mp3"
  ],
  sections: [
    {
      id: "1.13.1",
      type: "dialogue",
      labelEn: "1.13.1 Dialogue",
      icons: ["read", "listen", "write"],
      instructionEn: "Read and listen. Then copy the dialogue in your notebook.",
      instructionTet: "Lee no rona. Tuirmai kopia diálogu iha kadernu.",
      audio: {
        id: "K8-01-13-01",
        title: "1.13.1 — Dialogue",
        file: "./audio/K8-01-13-01_Dialogue.mp3"
      },
      cardTitleEn: "Where are you from?",
      cardTitleTet: "Ó hosi ne’ebé?",
      lines: [
        { speaker: "A", en: "Hi, Karla!" },
        { speaker: "B", enHtml: "Hello, Benny! This is my friend<sup>1</sup> Ana." },
        { speaker: "A", en: "Hi Ana! I’m Benny. Where are you from?" },
        { speaker: "C", enHtml: "I’m from<sup>2</sup> Ainaro. And you?" },
        { speaker: "A", en: "I’m from Baucau." }
      ],
      footnotes: [
        "1 &nbsp; my friend : <em>ha’u-nia belun / kolega</em>",
        "2 &nbsp; I’m from : <em>ha’u hosi</em>"
      ],
      photo: {
        src: "./images/p1-l13/dialogue-where-from.jpg",
        alt: "Benny, Karla, and Ana greeting each other at a Timorese market."
      }
    },
    {
      id: "1.13.2",
      type: "language-focus",
      labelEn: "1.13.2 Language focus",
      topicEn: "<strong>Look</strong> at the questions and answers.",
      topicTet: "<strong>Haree</strong> ba pergunta no resposta sira.",
      table: {
        headers: ["Question", "Answer"],
        rows: [
          ["What’s your name?", "I’m Dona. And you?"],
          ["Where are you from?", "I’m from Baucau. And you?"]
        ]
      },
      notes: [
        {
          enHtml: "What do you observe at the <strong>end</strong> of the answers?",
          tetHtml: "Saida mak ó observa iha resposta nia <strong>rohan</strong>?"
        },
        {
          enHtml: "Use this question to <strong>continue</strong> a conversation!",
          tetHtml: "Uza pergunta ida-ne’e atu <strong>kontinua</strong> konversa!"
        }
      ]
    },
    {
      id: "1.13.3",
      type: "sounds",
      labelEn: "1.13.3 English sounds",
      icons: ["listen", "repeat"],
      instructionEn: "Listen and repeat.",
      instructionTet: "Rona no repete.",
      audio: {
        id: "K8-01-13-03",
        title: "1.13.3 — English Sounds",
        file: "./audio/K8-01-13-03_English-Sounds.mp3"
      },
      columns: [
        [
          {
            vowelName: "White Tie",
            icon: "./images/vowels/white-tie.png",
            words: ["h<strong>i</strong>", "<strong>I</strong>’m", "m<strong>y</strong>", "n<strong>i</strong>ce"]
          }
        ],
        [
          {
            vowelName: "Red Pepper",
            icon: "./images/vowels/red-pepper.png",
            words: ["wh<strong>e</strong>re"]
          },
          {
            vowelName: "Orange Door",
            icon: "./images/vowels/orange-door.png",
            words: ["y<strong>our</strong>"]
          }
        ],
        [
          {
            vowelName: "Cup of Mustard",
            icon: "./images/vowels/cup-of-mustard.png",
            words: ["fr<strong>o</strong>m"]
          },
          {
            vowelName: "Gray Day",
            icon: "./images/vowels/gray-day.png",
            words: ["n<strong>a</strong>me"]
          }
        ],
        [
          {
            vowelName: "Blue Moon",
            icon: "./images/vowels/blue-moon.png",
            words: ["y<strong>ou</strong>", "t<strong>oo</strong>"]
          }
        ]
      ]
    },
    {
      id: "1.13.4",
      type: "your-turn",
      labelEn: "1.13.4 Your turn!",
      icons: ["write", "speak"],
      instructionEn: "Copy the dialogue. Then practice with a partner.",
      instructionTet: "Kopia diálogu. Tuirmai pratika ho kolega.",
      cardTitleEn: "Asking for personal information",
      cardTitleTet: "Husu ba informasaun pesoál",
      lines: [
        { speaker: "A", text: "What’s your name?" },
        { speaker: "B", beforeBlank: "I’m ", afterBlank: ". And you?", ariaLabel: "Partner B name" },
        { speaker: "A", beforeBlank: "I’m ", afterBlank: ". Nice to meet you!", ariaLabel: "Partner A name" },
        { speaker: "B", text: "Nice to meet you, too! Where are you from?" },
        { speaker: "A", beforeBlank: "I’m from ", afterBlank: ". And you?", ariaLabel: "Partner A hometown" },
        { speaker: "B", beforeBlank: "I’m from ", afterBlank: ".", ariaLabel: "Partner B hometown" }
      ],
      closingNoteEn: "Practice with <strong>other</strong> students!",
      closingNoteTet: "Pratika ho estudante sira <strong>seluk</strong>!"
    }
  ]
};
