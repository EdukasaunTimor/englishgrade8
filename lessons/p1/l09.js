window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-9"] = {
  period: 1,
  lesson: 9,
  code: "P1 L9",
  pages: "18–19",
  titleEn: "I’m a good language learner!",
  titleTet: "Ha’u aprende lian ho di’ak!",
  offlineAssets: [
    "./lessons/p1/l09.js",
    "./images/p1-l9/mario-ana-jose.jpg",
    "./images/vowels/black-cat.png",
    "./images/vowels/gray-day.png",
    "./images/vowels/white-tie.png",
    "./images/vowels/rose-boat.png",
    "./audio/K8-01-09-01_Vocabulary.mp3",
    "./audio/K8-01-09-02_Dialogue.mp3"
  ],
  sections: [
    {
      id: "1.9.1",
      type: "vocab-list",
      labelEn: "1.9.1 Vocabulary",
      icons: ["listen", "repeat", "write"],
      instructionEn: "Listen and repeat. Then write in your notebook.",
      instructionTet: "Rona no repete. Tuirmai hakerek iha kadernu.",
      audio: {
        id: "K8-01-09-01",
        title: "1.9.1 — Vocabulary",
        file: "./audio/K8-01-09-01_Vocabulary.mp3"
      },
      twoCol: true,
      items: [
        { vowels: ["black-cat"], en: "sad", tet: "triste" },
        { vowels: ["black-cat"], en: "bad", tet: "ladi’ak" },
        { vowels: ["black-cat"], en: "practice", tet: "pratika" },
        { vowels: ["gray-day"], en: "grade", tet: "valór" },
        { vowels: ["gray-day"], en: "mistake", tet: "sala" },
        { vowels: ["white-tie"], en: "shy", tet: "moe" },
        { vowels: ["rose-boat"], en: "don’t", tet: "labele / keta" }
      ]
    },
    {
      id: "1.9.2",
      type: "practice",
      labelEn: "1.9.2 Listening",
      icons: ["listen"],
      instructionEnHtml: "<strong>Listen</strong> to Mario, Ana and Jose. Is Mario happy <strong>or</strong> sad?",
      instructionTetHtml: "<strong>Rona</strong> ba Mário, Ana no José. Mário kontente <strong>ka</strong> triste?",
      audio: {
        id: "K8-01-09-02",
        title: "1.9.2 — Dialogue",
        file: "./audio/K8-01-09-02_Dialogue.mp3"
      },
      photo: {
        src: "./images/p1-l9/mario-ana-jose.jpg",
        alt: "Three Timorese students, Mario, Ana, and Jose, talking outdoors at school."
      },
      icons2: ["write", "listen"],
      instruction2En: "<strong>Copy</strong> the exercise in your notebook. Listen <strong>again</strong> and fill in the blanks.",
      instruction2Tet: "<strong>Kopia</strong> ezersísiu iha kadernu. Rona <strong>fali</strong> no prenxe fatin mamuk.",
      cardTitleEn: "Tips for learning English",
      cardTitleTet: "Dika hodi ajuda aprende Inglés",
      questions: [
        { beforeBlank: "Tip 1 (Ana): Don’t be", afterBlank: ".", inputType: "text", answer: "shy", placeholder: "word", ariaLabel: "Tip 1 blank" },
        { beforeBlank: "Tip 2 (Jose):", afterBlank: "to English music.", inputType: "text", answer: "Listen", placeholder: "word", ariaLabel: "Tip 2 blank" },
        { beforeBlank: "Tip 3 (Ana):", afterBlank: "English with your family or friends.", inputType: "text", answer: "Speak", placeholder: "word", ariaLabel: "Tip 3 blank" }
      ],
      reference: {
        folderLabel: "Audio Transcript",
        resourceId: "audio-transcripts",
        transcriptCode: "1.9.2",
        en: "Go to Audio Transcripts",
        tet: "Bá Testu Áudiu"
      }
    },
    {
      id: "1.9.3",
      type: "practice",
      mode: "choice",
      labelEn: "1.9.3 Practice",
      icons: ["write"],
      instructionEnHtml: "Read the question and <strong>choose</strong> the correct answer.",
      instructionTetHtml: "Lee pergunta no <strong>hili</strong> resposta loos.",
      questions: [
        {
          prompt: "1. Why is Mario sad?",
          answer: "B",
          options: [
            { letter: "A.", value: "A", en: "He is hungry." },
            { letter: "B.", value: "B", en: "His English grade is bad." }
          ]
        },
        {
          prompt: "2. Why does Mario not practice?",
          answer: "A",
          options: [
            { letter: "A.", value: "A", en: "He is shy." },
            { letter: "B.", value: "B", en: "He is tired." }
          ]
        },
        {
          prompt: "3. What does Jose do to learn?",
          answer: "B",
          options: [
            { letter: "A.", value: "A", en: "He plays football." },
            { letter: "B.", value: "B", en: "He listens to English music." }
          ]
        },
        {
          prompt: "4. Is it okay to make mistakes?",
          answer: "A",
          options: [
            { letter: "A.", value: "A", en: "Yes." },
            { letter: "B.", value: "B", en: "No." }
          ]
        }
      ]
    },
    {
      id: "1.9.4",
      type: "your-turn",
      labelEn: "1.9.4 Your turn!",
      icons: ["write"],
      instructionEnHtml: "Choose a good study habit. Write <strong>one</strong> sentence in your notebook.",
      instructionTetHtml: "<strong>Hili</strong> ábitu estuda ne’ebé di’ak. Hakerek fraze <strong>ida</strong> iha kadernu.",
      cardTitleEn: "My promise for English:",
      cardTitleTet: "Ha’u-nia promesa ba Inglés:",
      promptLines: [
        {
          enHtml: "This <strong>week</strong>, I promise to <input type=\"text\" class=\"blank-input\" style=\"width:190px;\" placeholder=\"tap an idea below\" aria-label=\"Your English promise\">.",
          tetHtml: "Iha <strong>semana</strong> ne’e, ha’u promete atu _______________."
        }
      ],
      promiseChips: [
        "speak English every day",
        "learn five new words",
        "not be shy",
        "practice with friends",
        "listen to English music",
        "watch English videos"
      ]
    }
  ]
};
