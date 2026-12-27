window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["3-3"] = {
  period: 3,
  lesson: 3,
  code: "P3 L3",
  pages: "130–131",
  titleEn: "My Favorite Holiday",
  titleTet: "Ha’u-nia Feriadu Favoritu",
  offlineAssets: [
    "./lessons/p3/l03.js",
    "./images/p3-l3/holidays-collage.jpg",
    "./audio/K8-03-03-01_Dialogue.mp3"
  ],
  sections: [
    {
      id: "3.3.1",
      type: "practice",
      labelEn: "3.3.1 Vocabulary & Listening",
      icons: ["write", "listen"],
      instructionEn: "Translate the words to English. Use the Word List. Then listen to Maria and Joe and check off each word when you hear it!",
      instructionTet: "Tradús liafuan sira ba Inglés. Uza Lista Liafuan. Tuirmai rona Maria no Joe!",
      audio: {
        id: "K8-03-03-01",
        title: "3.3.1 — Dialogue: Maria and Joe",
        file: "./audio/K8-03-03-01_Dialogue.mp3"
      },
      wordBank: ["holiday", "favorite", "because", "like", "New Year’s Day", "Valentine’s Day", "Veterans Day", "Christmas"],
      questions: [
        { beforeBlank: "feriadu : ", afterBlank: "", inputType: "tap-chip", answer: "holiday", ariaLabel: "feriadu" },
        { beforeBlank: "favoritu : ", afterBlank: "", inputType: "tap-chip", answer: "favorite", ariaLabel: "favoritu" },
        { beforeBlank: "tanba : ", afterBlank: "", inputType: "tap-chip", answer: "because", ariaLabel: "tanba" },
        { beforeBlank: "gosta : ", afterBlank: "", inputType: "tap-chip", answer: "like", ariaLabel: "gosta" },
        { beforeBlank: "Tinan Foun : ", afterBlank: "", inputType: "tap-chip", answer: "New Year’s Day", ariaLabel: "Tinan Foun" },
        { beforeBlank: "Loron Domin : ", afterBlank: "", inputType: "tap-chip", answer: "Valentine’s Day", ariaLabel: "Loron Domin" },
        { beforeBlank: "Loron Veteranu sira-nian : ", afterBlank: "", inputType: "tap-chip", answer: "Veterans Day", ariaLabel: "Loron Veteranu sira-nian" },
        { beforeBlank: "Natál : ", afterBlank: "", inputType: "tap-chip", answer: "Christmas", ariaLabel: "Natál" }
      ],
      reference: {
        folderLabel: "Word List",
        resourceId: "word-list-tet-en",
        en: "Open Word List: Tetun → English",
        tet: "Loke Lista Liafuan: Tetun → Inglés"
      }
    },
    {
      id: "3.3.2",
      type: "dialogue",
      labelEn: "3.3.2 Dialogue",
      icons: ["speak"],
      instructionEn: "Practice the dialogue with a partner.",
      instructionTet: "Pratika diálogu ho kolega.",
      lines: [
        { role: "Joe:", en: "Hi, Maria. What’s your favorite holiday?" },
        { role: "Maria:", en: "Hi, Joe. I like Veterans Day because my father is a veteran. What’s your favorite holiday?" },
        { role: "Joe:", en: "I like Christmas because I like singing. Do you like New Year’s?" },
        { role: "Maria:", en: "Yes. I like New Year’s because I see the fireworks." },
        { role: "Joe:", en: "I also like Valentine’s Day because I like the flowers!" }
      ],
      photo: {
        src: "./images/p3-l3/holidays-collage.jpg",
        alt: "Collage of Veterans Day, Christmas, New Year's fireworks, and Valentine's Day."
      }
    },
    {
      id: "3.3.3",
      type: "your-turn",
      labelEn: "3.3.3 Drawing",
      icons: ["draw", "write"],
      instructionEn: "Draw a quick¹ picture of your favorite holiday in your notebook. Write the sentence:",
      instructionTet: "Dezeña imajen lalais kona-ba ó-nia feriadu favoritu iha kadernu. Hakerek fraze ne’e:",
      lines: [
        { role: "Sentence:", html: `My favorite holiday is <input type="text" class="blank-input blank-input--inline" placeholder="holiday" aria-label="Favorite holiday"> because <input type="text" class="blank-input" placeholder="reason" aria-label="Reason">.` }
      ],
      promiseChips: [
        "I like the food",
        "there is no school",
        "I like candy / flowers",
        "I watch the fireworks",
        "I like singing"
      ],
      closingNoteEn: "1 quick : lalais"
    },
    {
      id: "3.3.4",
      type: "your-turn",
      labelEn: "3.3.4 Your turn!",
      icons: ["speak"],
      instructionEn: "Stand up and talk to 3 other students. Ask the question. Show² your picture and share your answer.",
      instructionTet: "Hamriik no ko’alia ho estudante seluk na’in-3. Hatudu ó-nia imajen no fahe resposta.",
      lines: [
        { speaker: "A", text: "What’s your favorite holiday?" },
        { speaker: "B", html: `My favorite holiday is <input type="text" class="blank-input blank-input--inline" placeholder="holiday" aria-label="Partner holiday"> because <input type="text" class="blank-input blank-input--inline" placeholder="reason" aria-label="Partner reason">.` }
      ],
      closingNoteEn: "2 show : hatudu"
    }
  ]
};
