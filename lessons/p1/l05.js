window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-5"] = {
  period: 1,
  lesson: 5,
  code: "P1 L5",
  pages: "10–11",
  titleEn: "My Student Book",
  titleTet: "Ha’u-nia Livru ba Estudante",
  offlineAssets: [
    "./lessons/p1/l05.js",
    "./images/vowels/green-tea.png",
    "./images/vowels/gray-day.png",
    "./images/vowels/white-tie.png",
    "./images/vowels/silver-pin.png",
    "./images/vowels/auburn-dog.png",
    "./audio/K8-01-05-01_Parts-of-the-book.mp3",
    "./audio/K8-01-05-02_Vocabulary.mp3"
  ],
  sections: [
    {
      id: "1.5.1",
      type: "book-guide",
      labelEn: "1.5.1 Reading",
      labelTet: "Lee",
      icons: ["read", "listen"],
      instructionEn: "Read and listen.",
      instructionTet: "Lee no rona.",
      audio: {
        id: "K8-01-05-01",
        title: "1.5.1 — Parts of the book",
        file: "./audio/K8-01-05-01_Parts-of-the-book.mp3"
      },
      rows: [
        {
          color: "yellow",
          pillEn: "A dialogue",
          pillTet: "Diálogu",
          descEn: "is a useful <strong>conversation</strong>.",
          descTet: "mak <strong>konversa</strong> ne’ebé util.",
          exampleHtml: "<strong>A</strong> Good morning!<br><strong>B</strong> Good morning!"
        },
        {
          color: "blue",
          pillEn: "An exercise",
          pillTet: "Ezersísiu",
          descEn: "helps you <strong>practice</strong> new material.",
          descTet: "ajuda atu <strong>pratika</strong> materiál foun.",
          exampleHtml: "1. Who is Person A? ____.<br>2. Who is Person B? ____."
        },
        {
          color: "green",
          pillEn: "Grammar",
          pillTet: "Gramátika",
          descEn: "helps you understand the <strong>structure</strong> of a language.",
          descTet: "ajuda atu komprende dalen nia <strong>estrutura</strong>.",
          exampleHtml: "<strong>Question word</strong><br><em>Liafuan ba pergunta</em><br><strong>how many?</strong> <em>hira</em>"
        },
        {
          color: "orange",
          pillEn: "Vocabulary",
          pillTet: "Vokabuláriu",
          descEn: "helps you learn and use <strong>new words</strong>.",
          descTet: "ajuda atu aprende no uza <strong>liafuan foun</strong>.",
          exampleHtml: "read : <em>lee</em><br>listen : <em>rona</em>"
        }
      ],
      iconsIntroEn: "Finally, these <strong>icons</strong> show <strong>actions</strong> for you to do.",
      iconsIntroTet: "Ikusliu, <strong>íkone</strong> sira-ne’e hatudu <strong>asaun</strong> atu imi halo.",
      iconLegend: [
        { icon: "listen", en: "listen", tet: "rona" },
        { icon: "repeat", en: "repeat", tet: "repete" },
        { icon: "speak", en: "say or speak", tet: "temi ka ko’alia" },
        { icon: "read", en: "read", tet: "lee" },
        { icon: "write", en: "write", tet: "hakerek" },
        { icon: "draw", en: "draw", tet: "dezeña" }
      ],
      notebookTask: {
        en: "Draw the icons with their names in your notebook.",
        tet: "Dezeña íkone ho sira-nia naran iha kadernu."
      }
    },
    {
      id: "1.5.2",
      type: "vocab-list",
      labelEn: "1.5.2 Vocabulary",
      icons: ["listen", "repeat"],
      instructionEnHtml: "Listen <strong>and</strong> repeat.",
      instructionTetHtml: "Rona <strong>no</strong> repete.",
      audio: {
        id: "K8-01-05-02",
        title: "1.5.2 — Vocabulary",
        file: "./audio/K8-01-05-02_Vocabulary.mp3"
      },
      cardTitleEn: "Communication skills",
      cardTitleTet: "Abilidade komunikasaun",
      twoCol: true,
      items: [
        { vowels: ["green-tea"], icon: "speak", en: "speak" },
        { vowels: ["green-tea"], icon: "repeat", en: "repeat" },
        { vowels: ["green-tea"], icon: "read", en: "read" },
        { vowels: ["gray-day"], icon: "speak", en: "say" },
        { vowels: ["silver-pin"], icon: "listen", en: "listen" },
        { vowels: ["white-tie"], icon: "write", en: "write" },
        { vowels: ["auburn-dog"], icon: "draw", en: "draw" }
      ]
    },
    {
      id: "1.5.3",
      type: "practice",
      labelEn: "1.5.3 Practice",
      icons: ["write"],
      instructionEnHtml: "In your notebook, write the word from the <strong>box</strong> that matches the graphic.",
      instructionTetHtml: "Iha kadernu, hakerek liafuan hosi <strong>kaixa</strong> ne’ebé hanesan ho gráfiku.",
      wordBank: [
        { label: "listen", value: "listen", usedExample: true },
        { label: "write", value: "write" },
        { label: "draw", value: "draw" },
        { label: "say", value: "say" },
        { label: "repeat", value: "repeat" },
        { label: "read", value: "read" },
        { label: "dialogue", value: "dialogue" },
        { label: "vocabulary", value: "vocabulary" },
        { label: "grammar", value: "grammar" },
        { label: "exercise", value: "exercise" }
      ],
      wordBankHintEn: "Tap a word to match each icon or box:",
      wordBankHintTet: "Buti liafuan atu hapár ho íkone ka kaixa:",
      questions: [
        { num: 1, icon: "listen", prefilled: "listen" },
        { num: 2, icon: "speak", inputType: "tap-chip", answer: "say", ariaLabel: "Icon 2" },
        { num: 3, icon: "read", inputType: "tap-chip", answer: "read", ariaLabel: "Icon 3" },
        { num: 4, icon: "write", inputType: "tap-chip", answer: "write", ariaLabel: "Icon 4" },
        { num: 5, icon: "draw", inputType: "tap-chip", answer: "draw", ariaLabel: "Icon 5" },
        { num: 6, icon: "repeat", inputType: "tap-chip", answer: "repeat", ariaLabel: "Icon 6" },
        { num: 7, swatch: "yellow", inputType: "tap-chip", answer: "dialogue", ariaLabel: "Yellow box" },
        { num: 8, swatch: "blue", inputType: "tap-chip", answer: "exercise", ariaLabel: "Blue box" },
        { num: 9, swatch: "green", inputType: "tap-chip", answer: "grammar", ariaLabel: "Green box" },
        { num: 10, swatch: "orange", inputType: "tap-chip", answer: "vocabulary", ariaLabel: "Orange box" }
      ]
    }
  ]
};
