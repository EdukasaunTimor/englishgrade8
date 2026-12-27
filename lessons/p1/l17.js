window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-17"] = {
  period: 1,
  lesson: 17,
  code: "P1 L17",
  pages: "34–35",
  titleEn: "How old are you?",
  titleTet: "Ó tinan hira?",
  offlineAssets: [
    "./lessons/p1/l17.js",
    "./images/p1-l17/circle-the-number.jpg",
    "./images/p1-l17/how-old-dialogue.jpg",
    "./images/p1-l17/numbers-art.jpg",
    "./audio/K8-01-17-03_Dialogue.mp3"
  ],
  sections: [
    {
      id: "1.17.1",
      type: "vocab-numbers",
      labelEn: "1.17.1 Practice",
      icons: ["speak"],
      instructionEn: "Say numbers 1 to 20.",
      instructionTet: "Temi númeru 1 to’o 20.",
      diceEndText: "3 three, … 19 nineteen, 20 twenty!",
      reference: {
        folderLabel: "Numbers",
        resourceId: "numbers",
        en: "Go to Numbers",
        tet: "Bá Númeru sira"
      }
    },
    {
      id: "1.17.2",
      type: "game",
      labelEn: "1.17.2 Game",
      gameTitle: "Circle the number!",
      photoFirst: true,
      photo: {
        src: "./images/p1-l17/circle-the-number.jpg",
        alt: "Three Timorese students standing at a chalkboard covered in numbers 1 to 20."
      },
      steps: [
        { enHtml: "First, <strong>make</strong> 2 or 3 teams.", tetHtml: "Dahuluk, <strong>halo</strong> ekipa 2 ka 3." },
        { enHtml: "Then, <strong>line</strong> up facing the board.", tetHtml: "Hafoin, forma <strong>liña</strong> iha kuadru oin." },
        { enHtml: "Next, one student from each team goes to the board with <strong>chalk</strong>.", tetHtml: "Tuirmai, estudante ida husi ekipa ida-idak bá kuadru ho <strong>jís</strong>." },
        { enHtml: "<strong>Finally</strong>, the teacher says a number. <strong>Circle it!</strong>", tetHtml: "<strong>Ikusliu</strong>, manorin temi númeru. <strong>Tau sírkulu hale’u!</strong>" }
      ]
    },
    {
      id: "1.17.3",
      type: "dialogue",
      labelEn: "1.17.3 Dialogue",
      icons: ["read", "listen"],
      instructionEn: "Read and listen.",
      instructionTet: "Lee no rona.",
      audio: {
        id: "K8-01-17-03",
        title: "1.17.3 — Dialogue",
        file: "./audio/K8-01-17-03_Dialogue.mp3"
      },
      photoFirst: true,
      photo: {
        src: "./images/p1-l17/how-old-dialogue.jpg",
        alt: "Two students talking about their ages in a classroom."
      },
      cardTitleEn: "How old?",
      cardTitleTet: "Tinan hira?",
      lines: [
        { speaker: "A", en: "How old are you?" },
        { speaker: "B", en: "I’m twelve years old. And you?" },
        { speaker: "A", en: "I’m thirteen years old." }
      ]
    },
    {
      id: "1.17.4",
      type: "your-turn",
      labelEn: "1.17.4 Your turn!",
      icons: ["write", "speak"],
      instructionEn: "Copy the dialogue. Practice with a partner.",
      instructionTet: "Kopia diálogu. Pratika ho kolega.",
      cardTitleEn: "How old?",
      cardTitleTet: "Tinan hira?",
      lines: [
        { speaker: "A", text: "How old are you?" },
        { speaker: "B", beforeBlank: "I’m ", afterBlank: " years old. And you?", ariaLabel: "Partner B age" },
        { speaker: "A", beforeBlank: "I’m ", afterBlank: " years old.", ariaLabel: "Partner A age" }
      ],
      closingNoteEn: "<strong>Find</strong> new partners and practice again.",
      closingNoteTet: "<strong>Buka</strong> parseiru foun no pratika fali.",
      footerBannerImg: {
        src: "./images/p1-l17/numbers-art.jpg",
        alt: "Colorful mosaic artwork of numbers 1, 2, 3, 4, 5, 6."
      }
    }
  ]
};
