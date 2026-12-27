window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-15"] = {
  period: 1,
  lesson: 15,
  code: "P1 L15",
  pages: "30–31",
  titleEn: "Where are you going?",
  titleTet: "Ó bá ne’ebé?",
  offlineAssets: [
    "./lessons/p1/l15.js",
    "./images/p1-l15/morning.jpg",
    "./images/p1-l15/afternoon.jpg",
    "./images/p1-l15/evening.jpg",
    "./images/p1-l15/night.jpg",
    "./images/p1-l15/home.jpg",
    "./images/p1-l15/school.jpg",
    "./images/p1-l15/church.jpg",
    "./images/p1-l15/shop.jpg",
    "./images/p1-l15/market.jpg",
    "./images/p1-l15/dialogue-1.jpg",
    "./images/p1-l15/dialogue-2.jpg",
    "./images/vowels/orange-door.png",
    "./images/vowels/blue-moon.png",
    "./images/vowels/green-tea.png",
    "./images/vowels/white-tie.png",
    "./images/vowels/rose-boat.png",
    "./images/vowels/purple-shirt.png",
    "./images/vowels/olive-sock.png",
    "./audio/K8-01-15-01_Vocabulary.mp3",
    "./audio/K8-01-15-02_Dialogue.mp3"
  ],
  sections: [
    {
      id: "1.15.1",
      type: "vocab-grid",
      labelEn: "1.15.1 Vocabulary",
      icons: ["listen", "repeat", "write"],
      instructionEn: "Listen and repeat. Then copy the words.",
      instructionTet: "Rona no repete. Tuirmai kopia liafuan sira.",
      audio: {
        id: "K8-01-15-01",
        title: "1.15.1 — Vocabulary",
        file: "./audio/K8-01-15-01_Vocabulary.mp3"
      },
      groups: [
        {
          cardTitleEn: "<strong>Times</strong> of day",
          cardTitleTet: "<strong>Tempu sira</strong> loron nian",
          imageStyle: "square",
          items: [
            { img: "./images/p1-l15/morning.jpg", vowels: ["orange-door"], enPlain: "morning", tet: "dadeer" },
            { img: "./images/p1-l15/afternoon.jpg", vowels: ["blue-moon"], enPlain: "afternoon", tet: "loraik" },
            { img: "./images/p1-l15/evening.jpg", vowels: ["green-tea"], enPlain: "evening", tet: "kalan" },
            { img: "./images/p1-l15/night.jpg", vowels: ["white-tie"], enPlain: "night", tet: "kalan" }
          ]
        },
        {
          cardTitleEn: "<strong>Places</strong> – Where are you going? I’m going…",
          cardTitleTet: "<strong>Fatin sira</strong> – Bá ne’ebé? Ha’u bá…",
          imageStyle: "square",
          items: [
            { img: "./images/p1-l15/home.jpg", vowels: ["rose-boat"], enPlain: "home", tet: "uma" },
            { img: "./images/p1-l15/school.jpg", vowels: ["blue-moon"], enPlain: "to school", tet: "eskola" },
            { img: "./images/p1-l15/church.jpg", vowels: ["purple-shirt"], enPlain: "to church", tet: "igreja" },
            { img: "./images/p1-l15/shop.jpg", vowels: ["olive-sock"], enPlain: "to the shop", tet: "loja" },
            { img: "./images/p1-l15/market.jpg", vowels: ["olive-sock"], enPlain: "to the market", tet: "merkadu" }
          ]
        }
      ]
    },
    {
      id: "1.15.2",
      type: "dialogue",
      labelEn: "1.15.2 Dialogue",
      icons: ["read", "listen"],
      instructionEn: "Read and listen.",
      instructionTet: "Lee no rona.",
      audio: {
        id: "K8-01-15-02",
        title: "1.15.2 — Dialogue",
        file: "./audio/K8-01-15-02_Dialogue.mp3"
      },
      multiDialogues: [
        {
          photo: { src: "./images/p1-l15/dialogue-1.jpg", alt: "Dona and Ana waving good morning on their way to school." },
          lines: [
            { speaker: "A", en: "Good morning, Dona!" },
            { speaker: "B", en: "Good morning, Ana!" },
            { speaker: "A", en: "Where are you going?" },
            { speaker: "B", en: "I’m going to school. And you?" },
            { speaker: "A", en: "I’m going to school, too!" }
          ]
        },
        {
          photo: { src: "./images/p1-l15/dialogue-2.jpg", alt: "Tom waving hello to Dona and Ana in the afternoon." },
          lines: [
            { speaker: "C", en: "Good afternoon, Dona! Hi, Ana!" },
            { speaker: "A", en: "Hi, Tom!" },
            { speaker: "C", en: "Where are you going?" },
            { speaker: "B", en: "We’re going to school. And you?" },
            { speaker: "C", en: "I’m going home." }
          ]
        }
      ]
    },
    {
      id: "1.15.3",
      type: "practice",
      labelEn: "1.15.3 Practice",
      icons: ["write"],
      instructionEn: "Answer the questions.",
      instructionTet: "Hatán pergunta sira.",
      wordBank: ["home", "school"],
      wordBankHintEn: "Tap a place to fill the blank:",
      wordBankHintTet: "Buti fatin ida atu enxe mamuk:",
      questions: [
        { beforeBlank: "Where are Ana and Dona going? They’re going to", afterBlank: ".", inputType: "tap-chip", answer: "school", ariaLabel: "Where are Ana and Dona going" },
        { beforeBlank: "Where is Tom going? He’s going", afterBlank: ".", inputType: "tap-chip", answer: "home", ariaLabel: "Where is Tom going" }
      ]
    },
    {
      id: "1.15.4",
      type: "your-turn",
      labelEn: "1.15.4 Your turn!",
      preNoteEn: "Work with a partner. Choose a time of day and a place.",
      preNoteTet: "Serbisu ho kolega. Hili tempu loron nian no fatin ida.",
      icons: ["speak"],
      instructionEn: "Practice the dialogue and take turns!",
      instructionTet: "Pratika diálogu no troka malu!",
      lines: [
        { speaker: "A", text: "Good (morning / afternoon / evening)…" },
        { speaker: "A", text: "Where are you going?" },
        { speaker: "B", beforeBlank: "I’m going ", afterBlank: ". And you?", ariaLabel: "Partner B place" },
        { speaker: "A", beforeBlank: "I’m going ", afterBlank: ".", ariaLabel: "Partner A place" }
      ]
    }
  ]
};
