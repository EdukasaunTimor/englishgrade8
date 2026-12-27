window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["3-25"] = {
  period: 3,
  lesson: 25,
  code: "P3 L25",
  pages: "172–173",
  titleEn: "Review 1: Months, Days and Dates",
  titleTet: "Revizaun 1: Fulan, Loron no Data sira",
  offlineAssets: [
    "./lessons/p3/l25.js",
    "./images/p3-l25/antonio-calendar.jpg",
    "./images/p3-l25/antonio-surprise.jpg",
    "./audio/K8-03-25-02_Reading-Antonios-Birthday-Suprise.mp3"
  ],
  sections: [
    {
      id: "3.25.1",
      type: "practice",
      labelEn: "3.25.1 Vocabulary",
      icons: ["write"],
      instructionEn: "Translate the words. Use the Word List!",
      instructionTet: "Tradús liafuan sira. Uza Lista Liafuan!",
      wordBank: ["surpreza", "parede", "hamnasa", "hein", "aban", "tomak", "fila ba kotuk", "hakilar"],
      questions: [
        { beforeBlank: "surprise : ", afterBlank: "", inputType: "tap-chip", answer: "surpreza", ariaLabel: "surprise" },
        { beforeBlank: "wall : ", afterBlank: "", inputType: "tap-chip", answer: "parede", ariaLabel: "wall" },
        { beforeBlank: "smile : ", afterBlank: "", inputType: "tap-chip", answer: "hamnasa", ariaLabel: "smile" },
        { beforeBlank: "wait : ", afterBlank: "", inputType: "tap-chip", answer: "hein", ariaLabel: "wait" },
        { beforeBlank: "tomorrow : ", afterBlank: "", inputType: "tap-chip", answer: "aban", ariaLabel: "tomorrow" },
        { beforeBlank: "whole : ", afterBlank: "", inputType: "tap-chip", answer: "tomak", ariaLabel: "whole" },
        { beforeBlank: "turn around : ", afterBlank: "", inputType: "tap-chip", answer: "fila ba kotuk", ariaLabel: "turn around" },
        { beforeBlank: "shout : ", afterBlank: "", inputType: "tap-chip", answer: "hakilar", ariaLabel: "shout" }
      ],
      reference: {
        folderLabel: "Word List",
        resourceId: "word-list-en-tet",
        en: "Open Word List: English → Tetun",
        tet: "Loke Lista Liafuan"
      }
    },
    {
      id: "3.25.2",
      type: "custom-html",
      labelEn: "3.25.2 Reading",
      icons: ["read", "listen"],
      instructionEn: "Read the story. Whose¹ birthday is it?",
      instructionTet: "Lee istória ne’e. Sé-nia loron-moris? (1 whose : sé nian)",
      audio: {
        id: "K8-03-25-02",
        title: "3.25.2 — Reading: Antonio’s Birthday Surprise",
        file: "./audio/K8-03-25-02_Reading-Antonios-Birthday-Suprise.mp3"
      },
      bodyHtml: `
        <div class="story-banner">Antonio’s Birthday Surprise</div>
        <div class="story-comic-grid">
          <figure class="story-panel">
            <img src="./images/p3-l25/antonio-calendar.jpg" alt="Antonio and Mona looking at the January calendar on the classroom wall" loading="lazy">
            <figcaption>It is Monday, January 8. Antonio is sitting at his wooden desk at school. He looks at the big calendar on the wall. “January is my favorite month,” Antonio says to his friend, Mona. “Why?” Mona asks with a smile. “Because my birthday is in January!” he answers.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p3-l25/antonio-surprise.jpg" alt="Antonio's classmates turning around and wishing him Happy Birthday" loading="lazy">
            <figcaption>Mona looks at the calendar. “Wait! Today is January 8,” she says. “When is your birthday, Antonio?” He points to the calendar. “It is tomorrow, January 9!” Then, the whole class hears them. All of Antonio’s friends turn around and smile. “Happy birthday for tomorrow, Antonio!” they shout happily.</figcaption>
          </figure>
        </div>
      `
    },
    {
      id: "3.25.3",
      type: "practice",
      labelEn: "3.25.3 Practice",
      icons: ["write"],
      instructionEn: "Answer the questions based on the story.",
      instructionTet: "Hatán pergunta sira bazeia ba istória.",
      questions: [
        { promptEn: "What day of the week is it today in the story?", beforeBlank: "It is ", afterBlank: ".", inputType: "text", answer: "Monday", placeholder: "Day", ariaLabel: "Q1" },
        { promptEn: "Why is January Antonio’s favorite month?", beforeBlank: "Because ", afterBlank: ".", inputType: "text", answer: "his birthday is in January|my birthday is in January|his birthday is January 9", placeholder: "his birthday is in January", ariaLabel: "Q2" },
        { promptEn: "When is Antonio’s birthday?", beforeBlank: "It is ", afterBlank: ".", inputType: "text", answer: "January 9|Tuesday, January 9|tomorrow, January 9|Jan 9", placeholder: "Month Day", ariaLabel: "Q3" },
        { promptEn: "When is your birthday? (Write the full date: Month Day.)", beforeBlank: "My birthday is ", afterBlank: ".", inputType: "text", placeholder: "e.g. November 7", ariaLabel: "Q4" }
      ]
    },
    {
      id: "3.25.4",
      type: "custom-html",
      labelEn: "3.25.4 Game",
      icons: ["speak"],
      instructionEn: "The Date Decoder — Look at the calendar that your teacher shows you. Talk about the dates.",
      instructionTet: "Haree ba kalendáriu ne’ebé manorin hatudu no ko’alia kona-ba data sira.",
      bodyHtml: `
        <div class="game-steps-card">
          <h3 class="game-steps-heading">The Date Decoder Clues</h3>
          <ul class="game-steps-list">
            <li><strong>Clue 1:</strong> It is the second Monday in January.</li>
            <li><strong>Clue 2:</strong> It is the day before the first Wednesday in May.</li>
            <li><strong>Clue 3:</strong> It is the last Friday of this month.</li>
          </ul>
        </div>
      `
    }
  ]
};
