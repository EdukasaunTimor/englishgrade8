window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-3"] = {
  period: 1,
  lesson: 3,
  code: "P1 L3",
  pages: "6–7",
  titleEn: "My Numbers",
  titleTet: "Ha’u-nia Númeru sira",
  offlineAssets: [
    "./lessons/p1/l03.js",
    "./images/p1-l3/teacher-dialogue.jpg",
    "./audio/K8-01-03-01_Vocabulary-Numbers-one-to-thirty.mp3",
    "./audio/K8-01-03-03_Dialogue.mp3"
  ],
  sections: [
    {
      id: "1.3.1",
      type: "vocab-numbers",
      labelEn: "1.3.1 Vocabulary",
      icons: ["speak"],
      instructionEn: "Say numbers 1–30 (one to thirty).",
      instructionTet: "Temi númeru 1–30 (ida to’o tolunulu).",
      audio: {
        id: "K8-01-03-01",
        title: "1.3.1 — Vocabulary Numbers one to thirty",
        file: "./audio/K8-01-03-01_Vocabulary-Numbers-one-to-thirty.mp3"
      },
      reference: {
        folderLabel: "Numbers",
        resourceId: "numbers",
        en: "Go to Numbers",
        tet: "Bá Númeru sira"
      }
    },
    {
      id: "1.3.2",
      type: "practice",
      labelEn: "1.3.2 Practice",
      icons: ["draw"],
      instructionEnHtml: "<strong>Draw</strong> the diagram in your notebook.",
      instructionTetHtml: "<strong>Dezeña</strong> diagrama iha kadernu.",
      diagram: {
        badge: "P1 L2",
        labels: [
          { en: "P1 = Period 1", tet: "Períodu" },
          { en: "L2 = Lesson 2", tet: "Lisaun" }
        ]
      },
      icons2: ["write"],
      instruction2En: "<strong>Write</strong> the question word and exercise in your notebook. <strong>Answer</strong> the questions.",
      instruction2Tet: "<strong>Hakerek</strong> liafuan pergunta ho ezersísiu iha kadernu. <strong>Hatán</strong> pergunta sira.",
      grammarBox: {
        titleEn: "Question word",
        titleTet: "Liafuan pergunta",
        en: "how many?",
        tet: "hira?"
      },
      cardTitleEn: "In my student book…",
      cardTitleTet: "Iha ha’u-nia livru ba estudante…",
      wordBank: ["3", "30", "90"],
      wordBankHintEn: "Tap a number to fill the blank:",
      wordBankHintTet: "Buti númeru ida atu enxe mamuk:",
      questions: [
        {
          promptEn: "How many <strong>periods</strong> are there?",
          promptTet: "Iha <strong>períodu</strong> hira?",
          beforeBlank: "There are",
          afterBlank: "periods.",
          inputType: "tap-chip",
          tapPlaceholder: "tap number",
          answer: "3",
          ariaLabel: "How many periods are there"
        },
        {
          promptEn: "How many <strong>lessons</strong> are there?",
          promptTet: "Iha <strong>lisaun</strong> hira?",
          blanks: [
            { before: "There are ", after: " lessons per period and ", inputType: "tap-chip", placeholder: "tap number", answer: "30", ariaLabel: "Lessons per period" },
            { before: "", after: " in total.", inputType: "tap-chip", placeholder: "tap number", answer: "90", ariaLabel: "Total lessons" }
          ]
        }
      ]
    },
    {
      id: "1.3.3",
      type: "dialogue",
      labelEn: "1.3.3 Dialogue",
      icons: ["read", "listen"],
      instructionEnHtml: "<strong>Read</strong> and <strong>listen.</strong>",
      instructionTetHtml: "Lee no rona.",
      audio: {
        id: "K8-01-03-03",
        title: "1.3.3 — Dialogue",
        file: "./audio/K8-01-03-03_Dialogue.mp3"
      },
      photoFirst: true,
      photo: {
        src: "./images/p1-l3/teacher-dialogue.jpg",
        alt: "Timorese teacher smiling in the classroom."
      },
      lines: [
        { role: "Teacher:", en: "Good morning, students!" },
        { role: "Students:", en: "Good morning, teacher!" },
        { role: "Teacher:", enHtml: "Please <strong>open</strong> your books.", tetHtml: "Favór <strong>loke</strong> imi-nia livru." },
        { role: "", enHtml: "<strong>Go to</strong> Period 1, Lesson 3.", tetHtml: "<strong>Bá buka iha</strong> Períodu 1, Lisaun 3." },
        { role: "", enHtml: "What is the <strong>name</strong> of the lesson?", tetHtml: "Lisaun nia <strong>naran</strong> saida?" },
        { role: "Students:", en: "The name of the lesson is “My Numbers”!" }
      ]
    },
    {
      id: "1.3.4",
      type: "your-turn",
      labelEn: "1.3.4 Your turn!",
      icons: ["listen", "speak"],
      instructionEnHtml: "<strong>Listen</strong> to your teacher. <strong>Say</strong> the lesson name.",
      instructionTetHtml: "Rona ba ó-nia manorin. Temi lisaun nia naran.",
      lines: [
        { role: "Teacher:", html: "Go to Period <input type=\"text\" class=\"blank-input blank-input--inline\" style=\"width:52px;\" aria-label=\"Period number\">, Lesson <input type=\"text\" class=\"blank-input blank-input--inline\" style=\"width:52px;\" aria-label=\"Lesson number\">.<br>What is the name of the lesson?" },
        { role: "You:", html: "The name of the lesson is <input type=\"text\" class=\"blank-input\" style=\"width:160px;\" aria-label=\"Lesson name\">." }
      ],
      lessonBadges: [
        { code: "P1 L1", en: "What’s your name?", tet: "Ó-nia naran saida?" },
        { code: "P1 L2", en: "How do you spell that?", tet: "Oinsá soletra ida-ne’e?" },
        { code: "P1 L3", en: "My Numbers", tet: "Ha’u-nia Númeru sira" }
      ]
    }
  ]
};
