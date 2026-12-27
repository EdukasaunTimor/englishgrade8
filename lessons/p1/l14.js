window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-14"] = {
  period: 1,
  lesson: 14,
  code: "P1 L14",
  pages: "28–29",
  titleEn: "Where is your friend from?",
  titleTet: "Ó-nia belun hosi ne’ebé?",
  offlineAssets: [
    "./lessons/p1/l14.js",
    "./images/p1-l14/id-girl.jpg",
    "./images/p1-l14/id-boy.jpg",
    "./images/p1-l14/introduce-friend.jpg",
    "./images/vowels/green-tea.png",
    "./images/vowels/purple-shirt.png",
    "./images/vowels/silver-pin.png",
    "./audio/K8-01-14-02_Dialogue-Introduce-your-friend.mp3",
    "./audio/K8-01-14-03_English-Sounds.mp3"
  ],
  sections: [
    {
      id: "1.14.1",
      type: "id-cards",
      labelEn: "1.14.1 Speaking",
      leadEn: "Today you have a new identity!",
      leadTet: "Ohin imi iha identidade foun!",
      icons: ["speak"],
      instructionEn: "Work with a partner.",
      instructionTet: "Serbisu ho kolega.",
      promptEn: "Tap ONLY your card (Person A or Person B), then ask each other for your personal information (see 1.13.4).",
      promptTet: "Buti de’it ó-nia kartaun (Ema A ka Ema B), depois husu malu imi-nia informasaun pesoál (haree 1.13.4).",
      cards: [
        { roleLabel: "Person A (p. 198)", photo: "./images/p1-l14/id-girl.jpg", name: "Joana", from: "Maliana", age: "13" },
        { roleLabel: "Person B (p. 210)", photo: "./images/p1-l14/id-boy.jpg", name: "Julio", from: "Baucau", age: "14" }
      ]
    },
    {
      id: "1.14.2",
      type: "dialogue",
      labelEn: "1.14.2 Dialogue",
      icons: ["read", "listen", "write"],
      instructionEn: "Read and listen. Then copy the dialogue in your notebook.",
      instructionTet: "Lee no rona. Tuirmai kopia diálogu iha kadernu.",
      audio: {
        id: "K8-01-14-02",
        title: "1.14.2 — Dialogue: Introduce your friend",
        file: "./audio/K8-01-14-02_Dialogue-Introduce-your-friend.mp3"
      },
      cardTitleEn: "Introduce your friend",
      cardTitleTet: "Introdús ó-nia belun",
      lines: [
        { plain: true, en: "Hello! This is my friend." },
        { plain: true, en: "Her name is Karla." },
        { plain: true, en: "She’s from Covalima." },
        { divider: true },
        { plain: true, en: "Hello! This is my friend." },
        { plain: true, en: "His name is Laurence." },
        { plain: true, en: "He’s from Lospalos." }
      ],
      photo: {
        src: "./images/p1-l14/introduce-friend.jpg",
        alt: "Four friends introducing each other and shaking hands at a cafe table."
      }
    },
    {
      id: "1.14.3",
      type: "sounds",
      labelEn: "1.14.3 English sounds",
      icons: ["listen", "repeat"],
      instructionEn: "Listen and repeat.",
      instructionTet: "Rona no repete.",
      audio: {
        id: "K8-01-14-03",
        title: "1.14.3 — English Sounds",
        file: "./audio/K8-01-14-03_English-Sounds.mp3"
      },
      rows: [
        { slug: "green-tea", enHtml: "<strong>she</strong> – <strong>she’s</strong> from", tet: "nia (feto) – nia hosi" },
        { slug: "green-tea", enHtml: "<strong>he</strong> – <strong>he’s</strong> from", tet: "nia (mane) – nia hosi" },
        { slug: "purple-shirt", enHtml: "<strong>her</strong> – <strong>her</strong> name", tet: "nia (feto) – nia naran" },
        { slug: "silver-pin", enHtml: "<strong>his</strong> – <strong>his</strong> name", tet: "nia (mane) – nia naran" },
        { slug: "silver-pin", enHtml: "<strong>this</strong> – <strong>this</strong> is", tet: "ida-ne’e – ida-ne’e mak" }
      ]
    },
    {
      id: "1.14.4",
      type: "your-turn",
      labelEn: "1.14.4 Your turn!",
      icons: ["speak"],
      instructionEn: "Practice with other students!",
      instructionTet: "Pratika ho estudante sira seluk!",
      cardTitleEn: "Introduce your friend",
      cardTitleTet: "Introdús ó-nia belun",
      promptLines: [
        { enHtml: "Hello! This is my friend." },
        { enHtml: "Her / His name is <input type=\"text\" class=\"blank-input blank-input--inline\" aria-label=\"Friend name\">." },
        { enHtml: "She’s / He’s from <input type=\"text\" class=\"blank-input blank-input--inline\" aria-label=\"Friend hometown\">." }
      ]
    }
  ]
};
