window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-8"] = {
  period: 1,
  lesson: 8,
  code: "P1 L8",
  pages: "16–17",
  titleEn: "I’m a good student!",
  titleTet: "Ha’u estudante di’ak!",
  offlineAssets: [
    "./lessons/p1/l08.js",
    "./images/p1-l8/help-each-other.jpg",
    "./images/p1-l8/respect.jpg",
    "./images/p1-l8/raise-hand.jpg",
    "./images/p1-l8/come-on-time.jpg",
    "./images/p1-l8/wait-turn.jpg",
    "./images/p1-l8/work-together.jpg",
    "./images/p1-l8/try-best.jpg",
    "./images/p1-l8/kind-words.jpg",
    "./images/p1-l8/be-honest.jpg",
    "./images/p1-l8/clean-classroom.jpg",
    "./images/p1-l8/please-thank-you.jpg",
    "./images/vowels/red-pepper.png",
    "./images/vowels/green-tea.png",
    "./images/vowels/cup-of-mustard.png",
    "./images/vowels/gray-day.png",
    "./images/vowels/olive-sock.png",
    "./images/vowels/black-cat.png",
    "./images/vowels/white-tie.png",
    "./images/vowels/purple-shirt.png",
    "./images/vowels/blue-moon.png",
    "./audio/K8-01-08-01_Vocabulary-Good-Actions.mp3"
  ],
  sections: [
    {
      id: "1.8.1",
      type: "vocab-grid",
      labelEn: "1.8.1 Vocabulary",
      icons: ["listen", "repeat"],
      instructionEn: "Listen and repeat.",
      instructionTet: "Rona no repete.",
      audio: {
        id: "K8-01-08-01",
        title: "1.8.1 — Vocabulary: Good Actions",
        file: "./audio/K8-01-08-01_Vocabulary-Good-Actions.mp3"
      },
      cardTitleEn: "Good actions",
      cardTitleTet: "Asaun di’ak",
      imageStyle: "photo",
      items: [
        { img: "./images/p1-l8/help-each-other.jpg", vowels: ["red-pepper", "green-tea", "cup-of-mustard"], enHtml: "<strong>help</strong> each other", tet: "tulun malu" },
        { img: "./images/p1-l8/respect.jpg", vowels: ["red-pepper"], enHtml: "res<strong>pect</strong>", tet: "respeita" },
        { img: "./images/p1-l8/raise-hand.jpg", vowels: ["gray-day", "olive-sock", "black-cat"], enHtml: "<strong>raise</strong> our <strong>hand</strong>", tet: "foti liman" },
        { img: "./images/p1-l8/come-on-time.jpg", vowels: ["cup-of-mustard", "olive-sock", "white-tie"], enHtml: "<strong>come</strong> on <strong>time</strong>", tet: "mai tuir oras" },
        { img: "./images/p1-l8/wait-turn.jpg", vowels: ["gray-day", "olive-sock", "purple-shirt"], enHtml: "<strong>wait</strong> our <strong>turn</strong>", tet: "hein ita-nia vés" },
        { img: "./images/p1-l8/work-together.jpg", vowels: ["purple-shirt", "red-pepper"], enHtml: "<strong>work</strong> to<strong>ge</strong>ther", tet: "serbisu hamutuk" },
        { img: "./images/p1-l8/try-best.jpg", vowels: ["white-tie", "olive-sock", "red-pepper"], enHtml: "<strong>try</strong> our <strong>best</strong>", tet: "halo tuir buat ne’ebé bele" },
        { img: "./images/p1-l8/kind-words.jpg", vowels: ["blue-moon", "white-tie", "purple-shirt"], enHtml: "<strong>use</strong> kind <strong>words</strong>", tet: "uza liafuan laran-di’ak" },
        { img: "./images/p1-l8/be-honest.jpg", vowels: ["olive-sock"], enHtml: "be <strong>hon</strong>est", tet: "laran-moos" },
        { img: "./images/p1-l8/clean-classroom.jpg", vowels: ["green-tea", "cup-of-mustard", "black-cat"], enHtml: "<strong>clean</strong> the <strong>class</strong>room", tet: "hamoos sala-aula" },
        { img: "./images/p1-l8/please-thank-you.jpg", vowels: ["gray-day", "green-tea", "black-cat", "gray-day", "blue-moon"], enHtml: "<strong>say</strong> please and <strong>thank</strong> you", tet: "hatete favór no obrigadu" }
      ]
    },
    {
      id: "1.8.2",
      type: "practice",
      mode: "tables",
      labelEn: "1.8.2 Practice",
      icons: ["write"],
      instructionEn: "Copy the tables. Then fill in the English phrases.",
      instructionTet: "Kopia tabela sira-ne’e. Hafoin hakerek fraze Inglés.",
      tables: [
        {
          hintEn: "Table 1 — Tap an English phrase to match the Tetun:",
          hintTet: "Tabela 1 — Buti fraze Inglés atu hapár ho Tetun:",
          wordBank: [
            { text: "We respect each other." },
            { text: "We help each other." },
            { text: "We raise our hand to speak." },
            { text: "We listen to each other.", usedExample: true },
            { text: "We use kind words." }
          ],
          rows: [
            { num: 1, tet: "Ita rona malu.", prefilled: "We listen to each other." },
            { num: 2, tet: "Ita tulun malu.", answer: "We help each other." },
            { num: 3, tet: "Ita uza liafuan di’ak.", answer: "We use kind words." },
            { num: 4, tet: "Ita respeita malu.", answer: "We respect each other." },
            { num: 5, tet: "Ita foti liman atu ko’alia.", answer: "We raise our hand to speak." }
          ]
        },
        {
          hintEn: "Table 2 — Tap an English phrase to match the Tetun:",
          hintTet: "Tabela 2 — Buti fraze Inglés atu hapár ho Tetun:",
          wordBank: [
            "We clean the classroom.",
            "We come on time.",
            "We try to do our best.",
            "We work together.",
            "We are honest.",
            "We say please and thank you."
          ],
          rows: [
            { num: 6, tet: "Ita hamoos ita-nia sala-aula.", answer: "We clean the classroom." },
            { num: 7, tet: "Ita halo buat tuir ita bele.", answer: "We try to do our best." },
            { num: 8, tet: "Ita mai tuir oras.", answer: "We come on time." },
            { num: 9, tet: "Ita dehan favór no obrigadu.", answer: "We say please and thank you." },
            { num: 10, tet: "Ita serbisu hamutuk.", answer: "We work together." },
            { num: 11, tet: "Ita laran-moos.", answer: "We are honest." }
          ]
        }
      ]
    },
    {
      id: "1.8.3",
      type: "your-turn",
      labelEn: "1.8.3 Your turn!",
      preNoteEn: "Work in <strong>small</strong> groups.",
      preNoteTet: "Serbisu iha grupu <strong>ki’ik</strong>.",
      icons: ["write"],
      instructionEnHtml: "<strong>Write</strong> <strong>more</strong> sentences about how to be a good student.",
      instructionTetHtml: "Hakerek fraze <strong>barak liután</strong> kona-ba oinsá atu sai estudante di’ak.",
      closingNoteEn: "<strong>Try</strong> to write in English, but you can also write in Tetun.",
      closingNoteTet: "<strong>Koko</strong> atu hakerek ho Inglés, maibé imi bele mós hakerek ho Tetun."
    }
  ]
};
