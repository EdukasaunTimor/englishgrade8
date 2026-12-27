window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["3-26"] = {
  period: 3,
  lesson: 26,
  code: "P3 L26",
  pages: "174–175",
  titleEn: "Review 2: Let’s Celebrate!",
  titleTet: "Revizaun 2: Mai Ita Selebra!",
  offlineAssets: [
    "./lessons/p3/l26.js",
    "./images/p3-l26/timor-fireworks.jpg",
    "./images/p3-l26/tl-flag.png",
    "./images/p3-l26/tl-map.png"
  ],
  sections: [
    {
      id: "3.26.1",
      type: "practice",
      labelEn: "3.26.1 Vocabulary",
      icons: ["write"],
      cardTitleEn: "Timorese Holidays",
      instructionEn: "Match the English holiday name with its Tetun name. Use your Word List if you need help.",
      instructionTet: "Kombina naran feriadu Inglés ho nia naran Tetun.",
      photo: {
        src: "./images/p3-l26/timor-fireworks.jpg",
        alt: "Timorese students celebrating under fireworks and the Timor-Leste flag."
      },
      wordBank: [
        "Loron Restaurasaun Independénsia",
        "Loron Proklamasaun Independénsia",
        "Loron Santu Hotu-hotu",
        "Tinan Foun",
        "Loron Finados",
        "Loron Juventude",
        "Loron Veteranu sira-nian",
        "Loron Natál",
        "Idul Adha",
        "Idul Fitri",
        "Loron Konsulta Populár",
        "Loron Imakulada Konseisaun",
        "Loron Serbisu-Na’in",
        "Festa Korpu de Kristu"
      ],
      questions: [
        { beforeBlank: "New Year’s Day → ", afterBlank: "", inputType: "tap-chip", answer: "Tinan Foun", ariaLabel: "1" },
        { beforeBlank: "Veterans Day → ", afterBlank: "", inputType: "tap-chip", answer: "Loron Veteranu sira-nian", ariaLabel: "2" },
        { beforeBlank: "Labor Day → ", afterBlank: "", inputType: "tap-chip", answer: "Loron Serbisu-Na’in", ariaLabel: "3" },
        { beforeBlank: "Independence Restoration Day → ", afterBlank: "", inputType: "tap-chip", answer: "Loron Restaurasaun Independénsia", ariaLabel: "4" },
        { beforeBlank: "Idul Fitri → ", afterBlank: "", inputType: "tap-chip", answer: "Idul Fitri", ariaLabel: "5" },
        { beforeBlank: "Corpus Christi → ", afterBlank: "", inputType: "tap-chip", answer: "Festa Korpu de Kristu", ariaLabel: "6" },
        { beforeBlank: "Idul Adha → ", afterBlank: "", inputType: "tap-chip", answer: "Idul Adha", ariaLabel: "7" },
        { beforeBlank: "Popular Consultation Day → ", afterBlank: "", inputType: "tap-chip", answer: "Loron Konsulta Populár", ariaLabel: "8" },
        { beforeBlank: "All Saints’ Day → ", afterBlank: "", inputType: "tap-chip", answer: "Loron Santu Hotu-hotu", ariaLabel: "9" },
        { beforeBlank: "All Souls’ Day → ", afterBlank: "", inputType: "tap-chip", answer: "Loron Finados", ariaLabel: "10" },
        { beforeBlank: "Youth Day → ", afterBlank: "", inputType: "tap-chip", answer: "Loron Juventude", ariaLabel: "11" },
        { beforeBlank: "Proclamation of Independence Day → ", afterBlank: "", inputType: "tap-chip", answer: "Loron Proklamasaun Independénsia", ariaLabel: "12" },
        { beforeBlank: "Day of the Immaculate Conception → ", afterBlank: "", inputType: "tap-chip", answer: "Loron Imakulada Konseisaun", ariaLabel: "13" },
        { beforeBlank: "Christmas Day → ", afterBlank: "", inputType: "tap-chip", answer: "Loron Natál", ariaLabel: "14" }
      ]
    },
    {
      id: "3.26.2",
      type: "practice",
      labelEn: "3.26.2 Practice",
      icons: ["write"],
      cardTitleEn: "What’s the holiday?",
      instructionEn: "Match the English name to the correct description.",
      instructionTet: "Kombina naran feriadu Inglés ho deskrisaun ne’ebé loos.",
      wordBank: [
        "We watch fireworks at midnight and eat a big dinner.",
        "We remember the young people at Santa Cruz with a long walk.",
        "Families go to church and have a special meal together.",
        "We visit the cemetery to remember family members who died.",
        "We honor the brave people who fought for our country."
      ],
      questions: [
        { beforeBlank: "Christmas Day → ", afterBlank: "", inputType: "tap-chip", answer: "Families go to church and have a special meal together.", ariaLabel: "Christmas Day" },
        { beforeBlank: "New Year’s Day → ", afterBlank: "", inputType: "tap-chip", answer: "We watch fireworks at midnight and eat a big dinner.", ariaLabel: "New Year's Day" },
        { beforeBlank: "Youth Day → ", afterBlank: "", inputType: "tap-chip", answer: "We remember the young people at Santa Cruz with a long walk.", ariaLabel: "Youth Day" },
        { beforeBlank: "Veterans Day → ", afterBlank: "", inputType: "tap-chip", answer: "We honor the brave people who fought for our country.", ariaLabel: "Veterans Day" },
        { beforeBlank: "All Souls’ Day → ", afterBlank: "", inputType: "tap-chip", answer: "We visit the cemetery to remember family members who died.", ariaLabel: "All Souls' Day" }
      ]
    },
    {
      id: "3.26.3",
      type: "your-turn",
      labelEn: "3.26.3 Your turn!",
      icons: ["speak"],
      instructionEn: "Interview your partner. Ask the question and give¹ a reason.",
      instructionTet: "Entrevista ó-nia kolega. Husu pergunta no fó razaun.",
      lines: [
        { speaker: "A", text: "What’s your favorite holiday?" },
        { speaker: "B", html: `My favorite holiday is <input type="text" class="blank-input blank-input--inline" placeholder="holiday" aria-label="Favorite holiday"> because <input type="text" class="blank-input blank-input--inline" placeholder="reason" aria-label="Reason">.` }
      ],
      closingNoteEn: "1 give a reason : fó razaun"
    }
  ]
};
