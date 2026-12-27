window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-1"] = {
  period: 1,
  lesson: 1,
  code: "P1 L1",
  pages: "2–3",
  titleEn: "What’s your name?",
  titleTet: "Ó-nia naran saida?",
  offlineAssets: [
    "./lessons/p1/l01.js",
    "./images/p1-l1/dialogue-introductions.jpg",
    "./images/p1-l1/your-turn-introduce-yourself.jpg",
    "./images/vowels/blue-moon.png",
    "./images/vowels/white-tie.png",
    "./images/vowels/gray-day.png",
    "./images/vowels/green-tea.png",
    "./audio/K8-01-01-01_Dialogue-Introductions.mp3",
    "./audio/K8-01-01-03_English-Sounds.mp3"
  ],
  sections: [
    {
      id: "1.1.1",
      type: "dialogue",
      labelEn: "1.1.1 Dialogue",
      labelTet: "Diálogu",
      icons: ["read", "listen"],
      instructionEn: "Read and listen.",
      instructionTet: "Lee no rona.",
      audio: {
        id: "K8-01-01-01",
        title: "1.1.1 — Dialogue: Introductions",
        file: "./audio/K8-01-01-01_Dialogue-Introductions.mp3"
      },
      cardTitleEn: "Introductions",
      cardTitleTet: "Introdusaun sira",
      hasNamedPerson: true,
      lines: [
        { speaker: "A", showPersonLabel: true, en: "Good morning!", tet: "Dadeer di’ak!" },
        { speaker: "B", showPersonLabel: true, en: "Good morning!", tet: "Dadeer di’ak!" },
        { speaker: "A", en: "What’s your name?", tet: "Ó-nia naran saida?" },
        { speaker: "B", en: "My name is Malik, and you?", tet: "Ha’u-nia naran Malik, no ó?" },
        { speaker: "A", en: "I’m Dona. Nice to meet you.", tet: "Ha’u Dona. Kontente hasoru ó." },
        { speaker: "B", en: "Nice to meet you, too.", tet: "Kontente mós hasoru ó." }
      ],
      photo: {
        src: "./images/p1-l1/dialogue-introductions.jpg",
        alt: "Malik and Dona shaking hands and greeting each other in front of a classroom chalkboard."
      },
      notebookTask: {
        en: "Write the dialogue in your notebook.",
        tet: "Hakerek diálogu iha kadernu."
      }
    },
    {
      id: "1.1.2",
      type: "practice",
      labelEn: "1.1.2 Practice",
      labelTet: "Prátika",
      icons: ["write"],
      instructionEn: "Write the exercise in your notebook. Answer the questions.",
      instructionTet: "Hakerek ezersísiu iha kadernu. Hatán pergunta sira.",
      wordBank: ["Malik", "Dona"],
      wordBankHintEn: "Tap a name to fill the blank:",
      wordBankHintTet: "Buti naran ida atu enxe mamuk:",
      questions: [
        {
          beforeBlank: "Who is Person A? Person A is",
          afterBlank: ".",
          tet: "Sé mak ema A?",
          ariaLabel: "Answer for Who is Person A",
          inputType: "tap-chip",
          answer: "Dona"
        },
        {
          beforeBlank: "Who is Person B? Person B is",
          afterBlank: ".",
          tet: "Sé mak ema B?",
          ariaLabel: "Answer for Who is Person B",
          inputType: "tap-chip",
          answer: "Malik"
        },
        {
          beforeBlank: "Who are you? I’m",
          afterBlank: ".",
          tet: "Sé mak ó?",
          ariaLabel: "Answer for Who are you",
          inputType: "text",
          placeholder: "your name"
        }
      ]
    },
    {
      id: "1.1.3",
      type: "sounds",
      labelEn: "1.1.3 English sounds",
      labelTet: "Son Inglés",
      icons: ["listen", "repeat"],
      instructionEn: "Listen and repeat.",
      instructionTet: "Rona no repete.",
      audio: {
        id: "K8-01-01-03",
        title: "1.1.3 — English Sounds",
        file: "./audio/K8-01-01-03_English-Sounds.mp3"
      },
      columns: [
        [
          {
            vowelName: "Blue Moon",
            icon: "./images/vowels/blue-moon.png",
            words: ["wh<strong>o</strong>", "y<strong>ou</strong>", "t<strong>o</strong>", "t<strong>oo</strong>"]
          }
        ],
        [
          {
            vowelName: "White Tie",
            icon: "./images/vowels/white-tie.png",
            words: ["m<strong>y</strong>", "n<strong>i</strong>ce"]
          },
          {
            vowelName: "Gray Day",
            icon: "./images/vowels/gray-day.png",
            words: ["n<strong>a</strong>me"]
          }
        ],
        [
          {
            vowelName: "Green Tea",
            icon: "./images/vowels/green-tea.png",
            words: ["m<strong>ee</strong>t", "rep<strong>ea</strong>t"]
          }
        ]
      ],
      reference: {
        folderLabel: "English Sounds",
        resourceId: "english-sounds",
        en: "Go to English Sounds",
        tet: "Bá Son Inglés"
      }
    },
    {
      id: "1.1.4",
      type: "your-turn",
      labelEn: "1.1.4 Your turn!",
      labelTet: "Imi halo fali!",
      icons: ["speak"],
      instructionEn: "Practice the dialogue with a partner. Use your own names.",
      instructionTet: "Pratika diálogu ho kolega. Uza imi-nia naran <strong>rasik</strong>.",
      photo: {
        src: "./images/p1-l1/your-turn-introduce-yourself.jpg",
        alt: "Dona and Malik smiling together holding their school notebooks."
      },
      cardTitleEn: "Introduce yourself",
      cardTitleTet: "Introdús ó-nia an",
      lines: [
        { speaker: "A", text: "Good morning!" },
        { speaker: "B", text: "Good morning!" },
        { speaker: "A", text: "What’s your name?" },
        { speaker: "B", beforeBlank: "I’m ", afterBlank: ", and you?", ariaLabel: "Partner B name" },
        { speaker: "A", beforeBlank: "I’m ", afterBlank: ". Nice to meet you.", ariaLabel: "Partner A name" },
        { speaker: "B", text: "Nice to meet you, too." }
      ],
      closingNoteEn: "Change partners and practice again!",
      closingNoteTet: "Troka kolega no pratika fali!"
    }
  ]
};
