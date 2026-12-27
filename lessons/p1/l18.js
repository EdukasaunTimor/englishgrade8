window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-18"] = {
  period: 1,
  lesson: 18,
  code: "P1 L18",
  pages: "36–37",
  titleEn: "She, He, It!",
  titleTet: "Nia (Feto, Mane, Sasán)!",
  offlineAssets: [
    "./lessons/p1/l18.js",
    "./images/p1-l14/id-girl.jpg",
    "./images/p1-l14/id-boy.jpg",
    "./images/p1-l4/backpack.jpg",
    "./images/vowels/green-tea.png",
    "./images/vowels/silver-pin.png",
    "./audio/K8-01-18-01_Language-Focus.mp3",
    "./audio/K8-01-18-02_Listening.mp3",
    "./audio/K8-01-18-04_Language-Focus.mp3"
  ],
  sections: [
    {
      id: "1.18.1",
      type: "language-focus",
      labelEn: "1.18.1 Language focus",
      topicEn: "Subject <strong>pronouns</strong>",
      topicTet: "Pronome emak",
      icons: ["listen", "repeat"],
      instructionEn: "Listen and repeat. Point to the picture.",
      instructionTet: "Rona no repete. Hatudu ba imajen.",
      audio: {
        id: "K8-01-18-01",
        title: "1.18.1 — Language Focus",
        file: "./audio/K8-01-18-01_Language-Focus.mp3"
      },
      pronounCards: [
        { img: "./images/p1-l14/id-girl.jpg", word: "she", slug: "green-tea" },
        { img: "./images/p1-l14/id-boy.jpg", word: "he", slug: "green-tea" },
        { img: "./images/p1-l4/backpack.jpg", word: "it", slug: "silver-pin", contain: true }
      ]
    },
    {
      id: "1.18.2",
      type: "practice",
      labelEn: "1.18.2 Listening",
      icons: ["write", "listen"],
      instructionEn: "Copy the table. Then listen and write the answers.",
      instructionTet: "Kopia tabela. Tuirmai rona no hakerek resposta sira.",
      audio: {
        id: "K8-01-18-02",
        title: "1.18.2 — Listening",
        file: "./audio/K8-01-18-02_Listening.mp3"
      },
      questions: [
        {
          num: 1,
          thumb: "./images/p1-l14/id-boy.jpg",
          promptEn: "1. What’s his name?",
          blanks: [
            { before: "", after: " name is ", inputType: "text", short: true, placeholder: "His", answer: "His", ariaLabel: "Q1 pronoun" },
            { before: "", after: ".", inputType: "text", short: true, placeholder: "name", answer: "Paulo", ariaLabel: "Q1 name" }
          ]
        },
        {
          num: 2,
          thumb: "./images/p1-l14/id-boy.jpg",
          promptEn: "2. How old is he?",
          blanks: [
            { before: "He’s ", after: " years old.", inputType: "text", short: true, placeholder: "age", answer: "11|eleven", ariaLabel: "Q2 age" }
          ]
        },
        {
          num: 3,
          thumb: "./images/p1-l14/id-boy.jpg",
          promptEn: "3. Where’s he from?",
          blanks: [
            { before: "", after: "’s from ", inputType: "text", short: true, placeholder: "He", answer: "He", ariaLabel: "Q3 pronoun" },
            { before: "", after: ".", inputType: "text", short: true, placeholder: "place", answer: "Likisa|Liquica", ariaLabel: "Q3 place" }
          ]
        },
        {
          num: 4,
          thumb: "./images/p1-l14/id-girl.jpg",
          promptEn: "4. What’s her name?",
          blanks: [
            { before: "", after: " name is ", inputType: "text", short: true, placeholder: "Her", answer: "Her", ariaLabel: "Q4 pronoun" },
            { before: "", after: ".", inputType: "text", short: true, placeholder: "name", answer: "Mona", ariaLabel: "Q4 name" }
          ]
        },
        {
          num: 5,
          thumb: "./images/p1-l14/id-girl.jpg",
          promptEn: "5. How old is she?",
          blanks: [
            { before: "She’s ", after: ".", inputType: "text", short: true, placeholder: "age", answer: "12|twelve|12 years old|twelve years old", ariaLabel: "Q5 age" }
          ]
        },
        {
          num: 6,
          thumb: "./images/p1-l14/id-girl.jpg",
          promptEn: "6. Where’s she from?",
          blanks: [
            { before: "", after: "’s from ", inputType: "text", short: true, placeholder: "She", answer: "She", ariaLabel: "Q6 pronoun" },
            { before: "", after: ".", inputType: "text", short: true, placeholder: "place", answer: "Ainaro", ariaLabel: "Q6 place" }
          ]
        }
      ]
    },
    {
      id: "1.18.3",
      type: "practice",
      labelEn: "1.18.3 Translate",
      icons: ["write"],
      instructionEn: "Fill in the table.",
      instructionTet: "Prenxe tabela.",
      wordBank: ["she", "he", "it"],
      wordBankHintEn: "Tap the English pronoun for each Tetun meaning:",
      wordBankHintTet: "Buti pronome Inglés ba Tetun ida-idak:",
      questions: [
        { beforeBlank: "nia (feto) →", afterBlank: "", inputType: "tap-chip", answer: "she", ariaLabel: "English for nia (feto)" },
        { beforeBlank: "nia (mane) →", afterBlank: "", inputType: "tap-chip", answer: "he", ariaLabel: "English for nia (mane)" },
        { beforeBlank: "nia (sasán) →", afterBlank: "", inputType: "tap-chip", answer: "it", ariaLabel: "English for nia (sasán)" }
      ]
    },
    {
      id: "1.18.4",
      type: "language-focus",
      labelEn: "1.18.4 Language focus",
      topicEn: "<strong>Verb:</strong> to be",
      topicTet: "<strong>Verbu:</strong> mak, sai (Tetun) · ser, estar (Portugés)",
      icons: ["listen", "repeat"],
      instructionEn: "Listen and repeat.",
      instructionTet: "Rona no repete.",
      audio: {
        id: "K8-01-18-04",
        title: "1.18.4 — Language Focus",
        file: "./audio/K8-01-18-04_Language-Focus.mp3"
      },
      formGroups: [
        {
          titleEnHtml: "<strong>long</strong> forms: more formal, good for writing",
          titleTetHtml: "forma <strong>naruk</strong>: formál liu, di’ak ba hakerek",
          items: [
            { word: "is", slug: "silver-pin", caption: "is" },
            { img: "./images/p1-l14/id-girl.jpg", word: "she is", captionHtml: "she <strong>is</strong>" },
            { img: "./images/p1-l14/id-boy.jpg", word: "he is", captionHtml: "he <strong>is</strong>" },
            { img: "./images/p1-l4/backpack.jpg", word: "it is", captionHtml: "it <strong>is</strong>", contain: true }
          ]
        },
        {
          titleEnHtml: "<strong>short</strong> forms: more friendly, good for speaking",
          titleTetHtml: "forma <strong>badak</strong>: amigavel liu, di’ak ba ko’alia",
          items: [
            { word: "she’s", slug: "green-tea", caption: "she’s" },
            { word: "he’s", slug: "green-tea", caption: "he’s" },
            { word: "it’s", slug: "silver-pin", caption: "it’s" }
          ]
        }
      ]
    },
    {
      id: "1.18.5",
      type: "practice",
      mode: "groups",
      labelEn: "1.18.5 Practice",
      icons: ["write"],
      instructionEn: "Fill in the blanks with the correct form of “to be”.",
      instructionTet: "Prenxe fatin mamuk ho forma “to be” ne’ebé loos.",
      groups: [
        {
          reusableChips: true,
          wordBank: ["is", "am", "are"],
          wordBankHintEn: "Long forms — tap is, am, or are:",
          wordBankHintTet: "Forma naruk — buti is, am, ka are:",
          questions: [
            {
              blanks: [
                { before: "Who ", after: " you? I ", inputType: "tap-chip", placeholder: "to be", answer: "are", ariaLabel: "Q1a" },
                { before: "", after: " a student.", inputType: "tap-chip", placeholder: "to be", answer: "am", ariaLabel: "Q1b" }
              ]
            },
            { beforeBlank: "What’s your name? My name", afterBlank: "Dona.", inputType: "tap-chip", answer: "is", ariaLabel: "Q2" },
            { beforeBlank: "Who’s this? This", afterBlank: "my teacher.", inputType: "tap-chip", answer: "is", ariaLabel: "Q3" },
            { beforeBlank: "Where are you from? We", afterBlank: "from Viqueque.", inputType: "tap-chip", answer: "are", ariaLabel: "Q4" }
          ]
        },
        {
          reusableChips: true,
          wordBank: ["’s", "’m", "’re"],
          wordBankHintEn: "Short forms — tap ’s, ’m, or ’re:",
          wordBankHintTet: "Forma badak — buti ’s, ’m, ka ’re:",
          questions: [
            {
              blanks: [
                { before: "What", after: " your name? I", inputType: "tap-chip", placeholder: "short", answer: "’s", ariaLabel: "Q5a" },
                { before: "", after: " Markus.", inputType: "tap-chip", placeholder: "short", answer: "’m", ariaLabel: "Q5b" }
              ]
            },
            { beforeBlank: "Where are you from? We", afterBlank: "from Oecusse.", inputType: "tap-chip", answer: "’re", ariaLabel: "Q6" },
            {
              blanks: [
                { before: "Who", after: " she? She", inputType: "tap-chip", placeholder: "short", answer: "’s", ariaLabel: "Q7a" },
                { before: "", after: " Ana.", inputType: "tap-chip", placeholder: "short", answer: "’s", ariaLabel: "Q7b" }
              ]
            },
            {
              blanks: [
                { before: "Where", after: " he going? He", inputType: "tap-chip", placeholder: "short", answer: "’s", ariaLabel: "Q8a" },
                { before: "", after: " going to school.", inputType: "tap-chip", placeholder: "short", answer: "’s", ariaLabel: "Q8b" }
              ]
            }
          ]
        }
      ]
    }
  ]
};
