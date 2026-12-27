window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-4"] = {
  period: 1,
  lesson: 4,
  code: "P1 L4",
  pages: "8–9",
  titleEn: "My Classroom: People and Things",
  titleTet: "Ha’u-nia Sala-aula: Ema no Sasán sira",
  offlineAssets: [
    "./lessons/p1/l04.js",
    "./images/p1-l4/teacher.jpg",
    "./images/p1-l4/student.jpg",
    "./images/p1-l4/partner.jpg",
    "./images/p1-l4/pen.jpg",
    "./images/p1-l4/desk.jpg",
    "./images/p1-l4/chair.jpg",
    "./images/p1-l4/eraser.jpg",
    "./images/p1-l4/backpack.jpg",
    "./images/p1-l4/chalk.jpg",
    "./images/p1-l4/notebook.jpg",
    "./images/p1-l4/book.jpg",
    "./images/p1-l4/ruler.jpg",
    "./images/vowels/green-tea.png",
    "./images/vowels/blue-moon.png",
    "./images/vowels/olive-sock.png",
    "./images/vowels/red-pepper.png",
    "./images/vowels/gray-day.png",
    "./images/vowels/black-cat.png",
    "./images/vowels/rose-boat.png",
    "./images/vowels/wooden-hook.png",
    "./audio/K8-01-04-01_Vocabulary-People-and-things-in-my-classroom.mp3",
    "./audio/K8-01-04-03_Knowledge-Check.mp3"
  ],
  sections: [
    {
      id: "1.4.1",
      type: "vocab-grid",
      labelEn: "1.4.1 Vocabulary",
      preQuestionEn: "What words for people and things in the classroom do you remember?",
      preQuestionTet: "Imi hanoin-hetan liafuan saida ba ema no sasán iha sala-aula?",
      icons: ["listen", "repeat"],
      instructionEnHtml: "Listen <strong>and</strong> repeat.",
      instructionTetHtml: "Rona <strong>no</strong> repete.",
      audio: {
        id: "K8-01-04-01",
        title: "1.4.1 — Vocabulary: People and things in my classroom",
        file: "./audio/K8-01-04-01_Vocabulary-People-and-things-in-my-classroom.mp3"
      },
      cardTitleEn: "People and things in my <strong>classroom</strong>",
      cardTitleTet: "Ema ho sasán iha ha’u-nia <strong>sala-aula</strong>",
      imageStyle: "cutout",
      items: [
        { img: "./images/p1-l4/teacher.jpg", vowels: ["green-tea"], enPlain: "teacher" },
        { img: "./images/p1-l4/student.jpg", vowels: ["blue-moon"], enPlain: "student" },
        { img: "./images/p1-l4/partner.jpg", vowels: ["olive-sock"], enPlain: "partner" },
        { img: "./images/p1-l4/pen.jpg", vowels: ["red-pepper"], enPlain: "pen" },
        { img: "./images/p1-l4/desk.jpg", vowels: ["red-pepper"], enPlain: "desk" },
        { img: "./images/p1-l4/chair.jpg", vowels: ["red-pepper"], enPlain: "chair" },
        { img: "./images/p1-l4/eraser.jpg", vowels: ["gray-day"], enPlain: "eraser" },
        { img: "./images/p1-l4/backpack.jpg", vowels: ["black-cat"], enPlain: "backpack / bag" },
        { img: "./images/p1-l4/chalk.jpg", vowels: ["olive-sock"], enPlain: "chalk" },
        { img: "./images/p1-l4/notebook.jpg", vowels: ["rose-boat"], enPlain: "notebook" },
        { img: "./images/p1-l4/book.jpg", vowels: ["wooden-hook"], enPlain: "book" },
        { img: "./images/p1-l4/ruler.jpg", vowels: ["blue-moon"], enPlain: "ruler" }
      ]
    },
    {
      id: "1.4.2",
      type: "practice",
      labelEn: "1.4.2 Practice",
      icons: ["read"],
      instructionEnHtml: "<strong>Match</strong> the Tetun with the English.",
      instructionTetHtml: "<strong>Hapár</strong> Tetun ho Inglés.",
      wordBank: [
        "pasta", "manorin", "jís", "parseiru/kolega", "apagadór", "kadeira",
        "meza", "lapizeira", "livru", "estudante", "kadernu", "régua"
      ],
      wordBankHintEn: "Tap a Tetun word to match:",
      wordBankHintTet: "Buti liafuan Tetun atu hapár:",
      questions: [
        { beforeBlank: "teacher", afterBlank: "", inputType: "tap-chip", answer: "manorin", ariaLabel: "Tetun for teacher" },
        { beforeBlank: "student", afterBlank: "", inputType: "tap-chip", answer: "estudante", ariaLabel: "Tetun for student" },
        { beforeBlank: "partner", afterBlank: "", inputType: "tap-chip", answer: "parseiru/kolega", ariaLabel: "Tetun for partner" },
        { beforeBlank: "pen", afterBlank: "", inputType: "tap-chip", answer: "lapizeira", ariaLabel: "Tetun for pen" },
        { beforeBlank: "desk", afterBlank: "", inputType: "tap-chip", answer: "meza", ariaLabel: "Tetun for desk" },
        { beforeBlank: "chair", afterBlank: "", inputType: "tap-chip", answer: "kadeira", ariaLabel: "Tetun for chair" },
        { beforeBlank: "eraser", afterBlank: "", inputType: "tap-chip", answer: "apagadór", ariaLabel: "Tetun for eraser" },
        { beforeBlank: "backpack", afterBlank: "", inputType: "tap-chip", answer: "pasta", ariaLabel: "Tetun for backpack" },
        { beforeBlank: "chalk", afterBlank: "", inputType: "tap-chip", answer: "jís", ariaLabel: "Tetun for chalk" },
        { beforeBlank: "notebook", afterBlank: "", inputType: "tap-chip", answer: "kadernu", ariaLabel: "Tetun for notebook" },
        { beforeBlank: "book", afterBlank: "", inputType: "tap-chip", answer: "livru", ariaLabel: "Tetun for book" },
        { beforeBlank: "ruler", afterBlank: "", inputType: "tap-chip", answer: "régua", ariaLabel: "Tetun for ruler" }
      ]
    },
    {
      id: "1.4.3",
      type: "practice",
      labelEn: "1.4.3 Practice",
      leadInEn: "What do you do with a <strong>pen</strong>? I <strong>write</strong> with a pen!",
      leadInTet: "Ó halo saida ho <strong>lapizeira</strong>? Ha’u <strong>hakerek</strong> ho lapizeira!",
      icons: ["write"],
      instructionEnHtml: "Match the <strong>action</strong> with the object.",
      instructionTetHtml: "Hapár <strong>asaun</strong> ho objetu.",
      wordBank: [
        { label: "write", value: "write" },
        { label: "sit", value: "sit" },
        { label: "clean (hamoos)", value: "clean" },
        { label: "read", value: "read" },
        { label: "measure (sukat)", value: "measure" },
        { label: "carry (lori)", value: "carry" }
      ],
      wordBankHintEn: "Tap an action word, then type the object name:",
      wordBankHintTet: "Buti asaun ida, depois hakerek objetu nia naran:",
      questions: [
        {
          num: 1,
          thumb: "./images/p1-l4/pen.jpg",
          blanks: [
            { before: "I ", after: " with a ", inputType: "tap-chip", placeholder: "action", answer: "write", ariaLabel: "Action 1" },
            { before: "", after: ".", inputType: "text", short: true, placeholder: "object", answer: "pen", ariaLabel: "Object 1" }
          ]
        },
        {
          num: 2,
          thumb: "./images/p1-l4/chair.jpg",
          blanks: [
            { before: "I ", after: " in a ", inputType: "tap-chip", placeholder: "action", answer: "sit", ariaLabel: "Action 2" },
            { before: "", after: ".", inputType: "text", short: true, placeholder: "object", answer: "chair", ariaLabel: "Object 2" }
          ]
        },
        {
          num: 3,
          thumb: "./images/p1-l4/ruler.jpg",
          blanks: [
            { before: "I ", after: " with a ", inputType: "tap-chip", placeholder: "action", answer: "measure", ariaLabel: "Action 3" },
            { before: "", after: ".", inputType: "text", short: true, placeholder: "object", answer: "ruler", ariaLabel: "Object 3" }
          ]
        },
        {
          num: 4,
          thumb: "./images/p1-l4/book.jpg",
          blanks: [
            { before: "I ", after: " a ", inputType: "tap-chip", placeholder: "action", answer: "read", ariaLabel: "Action 4" },
            { before: "", after: ".", inputType: "text", short: true, placeholder: "object", answer: "book", ariaLabel: "Object 4" }
          ]
        },
        {
          num: 5,
          thumb: "./images/p1-l4/eraser.jpg",
          blanks: [
            { before: "I ", after: " the board with an ", inputType: "tap-chip", placeholder: "action", answer: "clean", ariaLabel: "Action 5" },
            { before: "", after: ".", inputType: "text", short: true, placeholder: "object", answer: "eraser", ariaLabel: "Object 5" }
          ]
        },
        {
          num: 6,
          thumb: "./images/p1-l4/backpack.jpg",
          blanks: [
            { before: "I ", after: " my ", inputType: "tap-chip", placeholder: "action", answer: "carry", ariaLabel: "Action 6" },
            { before: "", after: ".", inputType: "text", short: true, placeholder: "object", answer: "bag|backpack", ariaLabel: "Object 6" }
          ]
        }
      ],
      audioAfter: {
        id: "K8-01-04-03",
        title: "1.4.3 — Knowledge Check",
        file: "./audio/K8-01-04-03_Knowledge-Check.mp3",
        noteEn: "Listen to check your answers.",
        noteTet: "Rona hodi verifika resposta."
      }
    },
    {
      id: "1.4.4",
      type: "your-turn",
      labelEn: "1.4.4 Your turn!",
      icons: ["speak"],
      instructionEn: "With a partner, point to an object in the classroom and ask the question:",
      instructionTet: "Ho kolega, hatudu ba objetu iha sala-aula no husu pergunta ne’e:",
      promptLines: [
        { enHtml: "What do you do with a / an <input type=\"text\" class=\"blank-input blank-input--inline\" aria-label=\"Classroom object\">?" }
      ]
    }
  ]
};
