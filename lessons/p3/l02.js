window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["3-2"] = {
  period: 3,
  lesson: 2,
  code: "P3 L2",
  pages: "128–129",
  titleEn: "When’s Your Birthday?",
  titleTet: "Ó-nia Loron-Moris Bainhira?",
  offlineAssets: [
    "./lessons/p3/l02.js",
    "./images/p3-l2/birthmonth-line.jpg",
    "./images/p3-l2/birthday-cake.jpg",
    "./audio/K8-03-02-02_Listening.mp3"
  ],
  sections: [
    {
      id: "3.2.1",
      type: "custom-html",
      labelEn: "3.2.1 Vocabulary",
      icons: ["speak"],
      instructionEn: "Say the months and days again from P3 L1.",
      instructionTet: "Dehan fali fulan no loron sira hosi P3 L1.",
      bodyHtml: `
        <div class="info-callout-box" style="text-align:center;">
          <strong>Months:</strong> January · February · March · April · May · June · July · August · September · October · November · December<br>
          <strong>Days:</strong> Monday · Tuesday · Wednesday · Thursday · Friday · Saturday · Sunday
        </div>
      `
    },
    {
      id: "3.2.2",
      type: "practice",
      labelEn: "3.2.2 Listening",
      icons: ["listen", "write"],
      instructionEn: "Listen and write the dates.",
      instructionTet: "Rona no hakerek data sira.",
      audio: {
        id: "K8-03-02-02",
        title: "3.2.2 — Listening",
        file: "./audio/K8-03-02-02_Listening.mp3"
      },
      questions: [
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "Monday, January 10|Monday January 10|Monday, Jan 10", placeholder: "Day, Month #", ariaLabel: "Date 1" },
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "Tuesday, March 3|Tuesday March 3", placeholder: "Day, Month #", ariaLabel: "Date 2" },
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "Friday, August 7|Friday August 7", placeholder: "Day, Month #", ariaLabel: "Date 3" },
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "Sunday, December 31|Sunday December 31", placeholder: "Day, Month #", ariaLabel: "Date 4" }
      ]
    },
    {
      id: "3.2.3",
      type: "custom-html",
      labelEn: "3.2.3 Game",
      icons: ["listen", "write"],
      instructionEn: "Date Race",
      instructionTet: "Korrida Data",
      bodyHtml: `
        <div class="game-steps-card">
          <h3 class="game-steps-heading">Date Race</h3>
          <p style="margin:0 0 8px;"><strong>Setup:</strong> Make 2 or 3 teams. Stand in lines<sup>1</sup> and face the board<sup>2</sup>. Give chalk to the first student in each team.</p>
          <ul class="game-steps-list">
            <li>Listen to your teacher say a date.</li>
            <li>The first student goes to the board and writes the date (e.g. <strong>Friday, April 3</strong>).</li>
            <li>The first student to write the date correctly gets a point for the team!</li>
          </ul>
        </div>
        <ul class="lesson-footnotes">
          <li><strong>1</strong> stand in line : <em>hamriik tuir liña</em></li>
          <li><strong>2</strong> face the board : <em>hateke ba kuadru</em></li>
        </ul>
      `
    },
    {
      id: "3.2.4",
      type: "game",
      labelEn: "3.2.4 Game",
      gameTitle: "Birthday Line",
      introEnHtml: "Stand up! Ask the other<sup>3</sup> students the question and answer:<br><strong>A:</strong> When’s your birthday? &nbsp;&nbsp; <strong>B:</strong> It’s in (month).<br>Form a big line or circle based on your birth month.",
      introTetHtml: "Hamriik! Husu ba estudante seluk no forma liña ka sírkulu tuir imi-nia fulan-moris. (3 other : seluk)",
      photo: {
        src: "./images/p3-l2/birthmonth-line.jpg",
        alt: "Students standing in order by their birth month holding month signs."
      }
    },
    {
      id: "3.2.5",
      type: "your-turn",
      labelEn: "3.2.5 Your turn!",
      icons: ["speak"],
      instructionEn: "With a partner, ask and answer the question. Say the month and day.",
      instructionTet: "Ho kolega, husu no hatán pergunta ne’e. Dehan fulan no loron.",
      photo: {
        src: "./images/p3-l2/birthday-cake.jpg",
        alt: "Colorful paper-collage birthday cake with candles."
      },
      lines: [
        { speaker: "A", text: "What’s your birthday?" },
        { speaker: "B", beforeBlank: "It’s ", afterBlank: ".", ariaLabel: "Your birthday (e.g. November 7)" }
      ],
      closingNoteEn: "Example: It’s November 7."
    }
  ]
};
