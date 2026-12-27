window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-16"] = {
  period: 1,
  lesson: 16,
  code: "P1 L16",
  pages: "32–33",
  titleEn: "“You” and “I” Make “We”!",
  titleTet: "“Ó” ho “Ha’u” Halo “Ami”!",
  offlineAssets: [
    "./lessons/p1/l16.js",
    "./images/p1-l16/pronoun-i.jpg",
    "./images/p1-l16/pronoun-you.jpg",
    "./images/p1-l16/pronoun-we.jpg",
    "./images/p1-l16/pronoun-they.jpg",
    "./images/vowels/white-tie.png",
    "./images/vowels/blue-moon.png",
    "./images/vowels/green-tea.png",
    "./images/vowels/gray-day.png",
    "./images/vowels/black-cat.png",
    "./images/vowels/olive-sock.png",
    "./images/vowels/wooden-hook.png",
    "./images/vowels/red-pepper.png",
    "./audio/K8-01-16-01_Language-Focus.mp3",
    "./audio/K8-01-16-04_Language-Focus.mp3"
  ],
  sections: [
    {
      id: "1.16.1",
      type: "language-focus",
      labelEn: "1.16.1 Language focus",
      topicEn: "Subject <strong>pronouns</strong>",
      topicTet: "Pronome emak",
      icons: ["listen", "repeat"],
      instructionEnHtml: "Listen and repeat. <strong>Point</strong> to yourself and others.",
      instructionTetHtml: "Rona no repete. <strong>Hatudu</strong> ba ó-nia an no ema seluk.",
      audio: {
        id: "K8-01-16-01",
        title: "1.16.1 — Language Focus",
        file: "./audio/K8-01-16-01_Language-Focus.mp3"
      },
      pronounCards: [
        { img: "./images/p1-l16/pronoun-i.jpg", word: "I", slug: "white-tie" },
        { img: "./images/p1-l16/pronoun-you.jpg", word: "you", slug: "blue-moon" },
        { img: "./images/p1-l16/pronoun-we.jpg", word: "we", slug: "green-tea" },
        { img: "./images/p1-l16/pronoun-they.jpg", word: "they", slug: "gray-day" }
      ]
    },
    {
      id: "1.16.2",
      type: "practice",
      labelEn: "1.16.2 Practice",
      icons: ["write"],
      instructionEn: "Match the phrases.",
      instructionTet: "Hapár fraze sira.",
      wordBank: [
        { label: "A. Ó ha’u-nia belun.", value: "Ó ha’u-nia belun." },
        { label: "B. Ha’u estudante.", value: "Ha’u estudante.", usedExample: true },
        { label: "C. Imi estudante sira.", value: "Imi estudante sira." },
        { label: "D. Ita/Ami estudante sira.", value: "Ita/Ami estudante sira." },
        { label: "E. Sira hosi Baucau.", value: "Sira hosi Baucau." }
      ],
      wordBankHintEn: "Tap the matching Tetun phrase:",
      wordBankHintTet: "Buti fraze Tetun ne’ebé hanesan:",
      questions: [
        { beforeBlank: "I’m a student. →", prefilled: "Ha’u estudante." },
        { beforeBlank: "You’re my friend. →", afterBlank: "", inputType: "tap-chip", answer: "Ó ha’u-nia belun.", ariaLabel: "Match You're my friend" },
        { beforeBlank: "We’re students. →", afterBlank: "", inputType: "tap-chip", answer: "Ita/Ami estudante sira.", ariaLabel: "Match We're students" },
        { beforeBlank: "They’re from Baucau. →", afterBlank: "", inputType: "tap-chip", answer: "Sira hosi Baucau.", ariaLabel: "Match They're from Baucau" },
        { beforeBlank: "You’re students. →", afterBlank: "", inputType: "tap-chip", answer: "Imi estudante sira.", ariaLabel: "Match You're students" }
      ]
    },
    {
      id: "1.16.3",
      type: "practice",
      labelEn: "1.16.3 Translate",
      icons: ["write"],
      instructionEn: "Complete the table.",
      instructionTet: "Prenxe tabela.",
      wordBank: ["you", "we", "ha’u", "sira"],
      wordBankHintEn: "Tap a pronoun to complete each pair:",
      wordBankHintTet: "Buti pronome atu prenxe:",
      questions: [
        { beforeBlank: "English: I  ↔  Tetun:", afterBlank: "", inputType: "tap-chip", answer: "ha’u", ariaLabel: "Tetun for I" },
        { beforeBlank: "Tetun: ó, imi, Ita-Boot  ↔  English:", afterBlank: "", inputType: "tap-chip", answer: "you", ariaLabel: "English for ó, imi, Ita-Boot" },
        { beforeBlank: "Tetun: ita, ami  ↔  English:", afterBlank: "", inputType: "tap-chip", answer: "we", ariaLabel: "English for ita, ami" },
        { beforeBlank: "English: they  ↔  Tetun:", afterBlank: "", inputType: "tap-chip", answer: "sira", ariaLabel: "Tetun for they" }
      ]
    },
    {
      id: "1.16.4",
      type: "language-focus",
      labelEn: "1.16.4 Language focus",
      topicEn: "<strong>Verb:</strong> to be",
      topicTet: "<strong>Verbu:</strong> mak, sai (Tetun) · ser, estar (Portugés)",
      icons: ["listen", "repeat"],
      instructionEn: "Listen and repeat.",
      instructionTet: "Rona no repete.",
      audio: {
        id: "K8-01-16-04",
        title: "1.16.4 — Language Focus",
        file: "./audio/K8-01-16-04_Language-Focus.mp3"
      },
      formGroups: [
        {
          titleEnHtml: "<strong>long</strong> forms: more formal, good for writing",
          titleTetHtml: "forma <strong>naruk</strong>: formál liu, di’ak ba hakerek",
          items: [
            { img: "./images/p1-l16/pronoun-i.jpg", word: "I am", slug: "black-cat", captionHtml: "<strong>am</strong> · I am" },
            { img: "./images/p1-l16/pronoun-you.jpg", word: "you are", slug: "olive-sock", captionHtml: "<strong>are</strong> · you are" },
            { img: "./images/p1-l16/pronoun-we.jpg", word: "we are", caption: "we are" },
            { img: "./images/p1-l16/pronoun-they.jpg", word: "they are", caption: "they are" }
          ]
        },
        {
          titleEnHtml: "<strong>short</strong> forms: more friendly, good for speaking",
          titleTetHtml: "forma <strong>badak</strong>: amigavel liu, di’ak ba ko’alia",
          items: [
            { word: "I’m", slug: "white-tie", caption: "I’m" },
            { word: "you’re", slug: "wooden-hook", caption: "you’re" },
            { word: "we’re", slug: "green-tea", caption: "we’re" },
            { word: "they’re", slug: "red-pepper", caption: "they’re" }
          ]
        }
      ]
    },
    {
      id: "1.16.5",
      type: "practice",
      mode: "groups",
      labelEn: "1.16.5 Practice",
      icons: ["write"],
      instructionEn: "Write the form of “to be”.",
      instructionTet: "Hakerek forma ba verbu “to be”.",
      groups: [
        {
          reusableChips: true,
          wordBank: ["am", "are"],
          wordBankHintEn: "Long forms — tap am or are:",
          wordBankHintTet: "Forma naruk — buti am ka are:",
          questions: [
            { beforeBlank: "Where are you from? I", afterBlank: "from Baucau.", inputType: "tap-chip", answer: "am", ariaLabel: "Q1" },
            { beforeBlank: "Where", afterBlank: "they from? They’re from Dili.", inputType: "tap-chip", answer: "are", ariaLabel: "Q2" },
            { beforeBlank: "Are you students? Yes, we", afterBlank: "!", inputType: "tap-chip", answer: "are", ariaLabel: "Q3" },
            { beforeBlank: "Where", afterBlank: "you going? I’m going home.", inputType: "tap-chip", answer: "are", ariaLabel: "Q4" }
          ]
        },
        {
          reusableChips: true,
          wordBank: ["’m", "’re"],
          wordBankHintEn: "Short forms — tap ’m or ’re:",
          wordBankHintTet: "Forma badak — buti ’m ka ’re:",
          questions: [
            { beforeBlank: "What’s your name? I", afterBlank: "Dina.", inputType: "tap-chip", answer: "’m", ariaLabel: "Q5" },
            { beforeBlank: "Where are you from? I", afterBlank: "from Bobonaro.", inputType: "tap-chip", answer: "’m", ariaLabel: "Q6" },
            { beforeBlank: "Who are they? They", afterBlank: "my friends.", inputType: "tap-chip", answer: "’re", ariaLabel: "Q7" },
            { beforeBlank: "Where are we going? We", afterBlank: "going to school.", inputType: "tap-chip", answer: "’re", ariaLabel: "Q8" }
          ]
        }
      ]
    }
  ]
};
