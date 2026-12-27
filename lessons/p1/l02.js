window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-2"] = {
  period: 1,
  lesson: 2,
  code: "P1 L2",
  pages: "4–5",
  titleEn: "How do you spell that?",
  titleTet: "Oinsá soletra ida-ne’e?",
  offlineAssets: [
    "./lessons/p1/l02.js",
    "./images/p1-l2/dialogue-spell.jpg",
    "./images/vowels/gray-day.png",
    "./images/vowels/green-tea.png",
    "./images/vowels/red-pepper.png",
    "./images/vowels/white-tie.png",
    "./images/vowels/rose-boat.png",
    "./images/vowels/blue-moon.png",
    "./images/vowels/olive-sock.png",
    "./audio/K8-01-02-01_Vocabulary.mp3",
    "./audio/K8-01-02-02_Dialogue.mp3",
    "./audio/K8-01-02-03_Vocabulary-Survival-Phrases.mp3"
  ],
  sections: [
    {
      id: "1.2.1",
      type: "vocab-table",
      tableType: "sound-letters",
      labelEn: "1.2.1 Vocabulary",
      labelTet: "Vokabuláriu",
      icons: ["listen", "repeat"],
      instructionEnHtml: "Listen and <strong>repeat.</strong>",
      instructionTetHtml: "Rona no <strong>repete.</strong>",
      audio: {
        id: "K8-01-02-01",
        title: "1.2.1 — Vocabulary",
        file: "./audio/K8-01-02-01_Vocabulary.mp3"
      },
      cardTitleEn: "English letters grouped by <strong>sound</strong>",
      cardTitleTet: "Letra Inglés fahe tuir <strong>son</strong>",
      columns: [
        { slug: "gray-day", letters: ["A", "H", "J", "K"] },
        { slug: "green-tea", letters: ["B", "C", "D", "E", "G", "P", "T", "V", "Z"] },
        { slug: "red-pepper", letters: ["F", "L", "M", "N", "S", "X"] },
        { slug: "white-tie", letters: ["I", "Y"] },
        { slug: "rose-boat", letters: ["O"] },
        { slug: "blue-moon", letters: ["Q", "U", "W"] },
        { slug: "olive-sock", letters: ["R"] }
      ]
    },
    {
      id: "1.2.2",
      type: "dialogue",
      labelEn: "1.2.2 Dialogue",
      icons: ["read", "listen"],
      instructionEnHtml: "<strong>Read</strong> and <strong>listen.</strong>",
      instructionTetHtml: "Lee no rona.",
      audio: {
        id: "K8-01-02-02",
        title: "1.2.2 — Dialogue",
        file: "./audio/K8-01-02-02_Dialogue.mp3"
      },
      lines: [
        { speaker: "A", en: "Hello, what’s your name?" },
        { speaker: "B", en: "My name is (???)." },
        { speaker: "A", en: "Sorry, I don’t understand. Can you repeat that?" },
        { speaker: "B", en: "I’m (???)." },
        { speaker: "A", en: "Oh. Can you spell that?" },
        { speaker: "B", en: "Yes. I’m Mona. That’s M-O-N-A (em-oh-en-a)." },
        { speaker: "A", en: "Oh. Thank you!" },
        { speaker: "B", en: "You’re welcome!" }
      ],
      photo: {
        src: "./images/p1-l2/dialogue-spell.jpg",
        alt: "Two Timorese students talking outdoors on school grounds."
      }
    },
    {
      id: "1.2.3",
      type: "vocab-table",
      tableType: "bilingual-phrases",
      labelEn: "1.2.3 Vocabulary",
      icons: ["listen", "repeat", "write"],
      instructionEnHtml: "Listen and repeat. Then <strong>write</strong> the phrases in your notebook.",
      instructionTetHtml: "Rona <strong>no</strong> repete. Tuirmai hakerek fraze iha kadernu.",
      audio: {
        id: "K8-01-02-03",
        title: "1.2.3 — Vocabulary Survival Phrases",
        file: "./audio/K8-01-02-03_Vocabulary-Survival-Phrases.mp3"
      },
      cardTitleEn: "“Survival” phrases",
      cardTitleTet: "Fraze sira atu “sobrevive”",
      col1: "English",
      col2: "Tetun",
      rows: [
        { en: "Sorry.", tet: "Deskulpa." },
        { en: "I don’t understand.", tet: "Ha’u la komprende." },
        { en: "Can you repeat that?", tet: "Bele repete ida-ne’e?" },
        { en: "Can you spell that?", tet: "Bele soletra ida-ne’e?" },
        { en: "Thank you!", tet: "Obrigada/Obrigadu!" },
        { en: "You’re welcome!", tet: "Nada!" }
      ]
    },
    {
      id: "1.2.4",
      type: "your-turn",
      labelEn: "1.2.4 Your turn!",
      icons: ["speak"],
      instructionEnHtml: "<strong>Practice</strong> the dialogue with a partner. Use your <strong>own</strong> names.",
      instructionTetHtml: "<strong>Pratika</strong> diálogu iha pár. Uza imi-nia naran <strong>rasik.</strong>",
      cardTitleEn: "Spell your name",
      cardTitleTet: "Soletra naran",
      lines: [
        { speaker: "A", text: "Good morning!" },
        { speaker: "B", text: "Good morning!" },
        { speaker: "A", text: "What’s your name?" },
        { speaker: "B", beforeBlank: "I’m ", afterBlank: ".", ariaLabel: "Your name" },
        { speaker: "A", text: "Can you spell that?" },
        { speaker: "B", beforeBlank: "That’s ", afterBlank: " …", ariaLabel: "Spell your name" },
        { speaker: "A", text: "Thank you!" },
        { speaker: "B", text: "You’re welcome!" }
      ],
      closingNoteEn: "Take turns! Then practice with other students.",
      closingNoteTet: "Troka malu! Tuirmai pratika ho estudante seluk."
    }
  ]
};
