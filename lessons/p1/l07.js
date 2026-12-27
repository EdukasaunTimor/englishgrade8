window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-7"] = {
  period: 1,
  lesson: 7,
  code: "P1 L7",
  pages: "14–15",
  titleEn: "My Classroom: Actions",
  titleTet: "Ha’u-nia Sala-aula: Asaun sira",
  offlineAssets: [
    "./lessons/p1/l07.js",
    "./images/p1-l7/stand-up.jpg",
    "./images/p1-l7/sit-down.jpg",
    "./images/p1-l7/point.jpg",
    "./images/p1-l7/open-book.jpg",
    "./images/p1-l7/close-book.jpg",
    "./images/p1-l7/take-turns.jpg",
    "./images/p1-l7/discuss.jpg",
    "./images/p1-l7/share.jpg",
    "./images/p1-l7/choose.jpg",
    "./images/p1-l7/teacher-says.jpg",
    "./images/vowels/black-cat.png",
    "./images/vowels/brown-cow.png",
    "./images/vowels/turquoise-toy.png",
    "./images/vowels/rose-boat.png",
    "./images/vowels/gray-day.png",
    "./images/vowels/cup-of-mustard.png",
    "./images/vowels/red-pepper.png",
    "./images/vowels/blue-moon.png",
    "./audio/K8-01-07-01_Vocabulary.mp3"
  ],
  sections: [
    {
      id: "1.7.1",
      type: "vocab-grid",
      labelEn: "1.7.1 Vocabulary",
      preQuestionEn: "<strong>Remember</strong> these actions from grade 7?",
      preQuestionTet: "Sei <strong>hanoin-hetan</strong> asaun sira-ne’e hosi klase 7?",
      icons: ["listen", "repeat"],
      instructionEnHtml: "Listen and <strong>repeat</strong>. Then listen and <strong>do</strong>!",
      instructionTetHtml: "Rona no <strong>repete</strong>. Tuirmai rona no <strong>halo</strong>!",
      audio: {
        id: "K8-01-07-01",
        title: "1.7.1 — Vocabulary",
        file: "./audio/K8-01-07-01_Vocabulary.mp3"
      },
      cardTitleEn: "Classroom actions",
      cardTitleTet: "Asaun sira iha sala-aula",
      imageStyle: "square",
      vowelsBelowWord: true,
      items: [
        { img: "./images/p1-l7/stand-up.jpg", vowels: ["black-cat"], enHtml: "<strong>stand</strong> up", enPlain: "stand up" },
        { img: "./images/p1-l7/sit-down.jpg", vowels: ["brown-cow"], enHtml: "sit <strong>down</strong>", enPlain: "sit down" },
        { img: "./images/p1-l7/point.jpg", vowels: ["turquoise-toy"], enHtml: "<strong>point</strong>", enPlain: "point" },
        { img: "./images/p1-l7/open-book.jpg", vowels: ["rose-boat"], enHtml: "<strong>open</strong> your book", enPlain: "open your book" },
        { img: "./images/p1-l7/close-book.jpg", vowels: ["rose-boat"], enHtml: "<strong>close</strong> your book", enPlain: "close your book" },
        { img: "./images/p1-l7/take-turns.jpg", vowels: ["gray-day"], enHtml: "<strong>take</strong> turns", enPlain: "take turns" },
        { img: "./images/p1-l7/discuss.jpg", vowels: ["cup-of-mustard"], enHtml: "dis<strong>cuss</strong>", enPlain: "discuss" },
        { img: "./images/p1-l7/share.jpg", vowels: ["red-pepper"], enHtml: "<strong>share</strong>", enPlain: "share" },
        { img: "./images/p1-l7/choose.jpg", vowels: ["blue-moon"], enHtml: "<strong>choose</strong>", enPlain: "choose" }
      ]
    },
    {
      id: "1.7.2",
      type: "practice",
      labelEn: "1.7.2 Practice",
      icons: ["write"],
      instructionEnHtml: "<strong>Match</strong> the Tetun with the English.",
      instructionTetHtml: "<strong>Hapár</strong> Tetun ho Inglés.",
      wordBank: ["troka malu", "tuur", "hatudu", "taka", "hili", "diskute", "hamriik", "fahe", "loke"],
      wordBankHintEn: "Tap a Tetun word to match:",
      wordBankHintTet: "Buti liafuan Tetun atu hapár:",
      questions: [
        { beforeBlank: "stand up", afterBlank: "", inputType: "tap-chip", answer: "hamriik", ariaLabel: "Tetun for stand up" },
        { beforeBlank: "sit down", afterBlank: "", inputType: "tap-chip", answer: "tuur", ariaLabel: "Tetun for sit down" },
        { beforeBlank: "point", afterBlank: "", inputType: "tap-chip", answer: "hatudu", ariaLabel: "Tetun for point" },
        { beforeBlank: "open", afterBlank: "", inputType: "tap-chip", answer: "loke", ariaLabel: "Tetun for open" },
        { beforeBlank: "close", afterBlank: "", inputType: "tap-chip", answer: "taka", ariaLabel: "Tetun for close" },
        { beforeBlank: "take turns", afterBlank: "", inputType: "tap-chip", answer: "troka malu", ariaLabel: "Tetun for take turns" },
        { beforeBlank: "discuss", afterBlank: "", inputType: "tap-chip", answer: "diskute", ariaLabel: "Tetun for discuss" },
        { beforeBlank: "share", afterBlank: "", inputType: "tap-chip", answer: "fahe", ariaLabel: "Tetun for share" },
        { beforeBlank: "choose", afterBlank: "", inputType: "tap-chip", answer: "hili", ariaLabel: "Tetun for choose" }
      ]
    },
    {
      id: "1.7.3",
      type: "game",
      labelEn: "1.7.3 Game",
      gameTitle: "Teacher Says",
      introEnHtml: "Your teacher will <strong>say</strong> an action.",
      introTetHtml: "Imi-nia manorin sei <strong>haruka</strong> asaun ida.",
      rules: [
        {
          kind: "do",
          enHtml: "<strong>If</strong> your teacher says “Teacher says” and an action, do it!",
          tetHtml: "<strong>Se</strong> manorin dehan “Teacher says” no asaun, halo tuir!"
        },
        {
          kind: "dont",
          enHtml: "If your teacher does <strong>not</strong> say “Teacher says”, <strong>don’t</strong> do it.",
          tetHtml: "Se nia <strong>la</strong> dehan “Teacher says”, <strong>keta</strong> halo."
        }
      ],
      outroEnHtml: "If you make a <strong>mistake</strong>, you must leave the game.",
      outroTetHtml: "Se halo <strong>sala</strong>, tenke sai hosi jogu.",
      photo: {
        src: "./images/p1-l7/teacher-says.jpg",
        alt: "Classroom of students pointing toward the chalkboard during Teacher Says.",
        caption: "Teacher says, “Point to the board!”"
      }
    }
  ]
};
