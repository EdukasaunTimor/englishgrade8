window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-27"] = {
  period: 2,
  lesson: 27,
  code: "P2 L27",
  pages: "116–117",
  titleEn: "Review 3: Time and Routine",
  titleTet: "Revizaun 3: Tempu no Rotina",
  offlineAssets: [
    "./lessons/p2/l27.js",
    "./images/p2-l27/digital-clock.jpg"
  ],
  sections: [
    {
      id: "2.27.1",
      type: "custom-html",
      labelEn: "2.27.1 Practice",
      icons: ["listen", "write"],
      instructionEn: "Listen to your teacher. Write the times you hear.",
      instructionTet: "Rona ó-nia manorin. Hakerek oras sira-ne’ebé ó rona.",
      bodyHtml: `
        <figure class="photo-frame" style="max-width:440px;margin:0 auto;">
          <img src="./images/p2-l27/digital-clock.jpg" alt="Colorful digital clock illustration" loading="lazy">
        </figure>
      `
    },
    {
      id: "2.27.2",
      type: "your-turn",
      labelEn: "2.27.2 Your turn!",
      icons: ["draw", "speak"],
      instructionEn: "Draw 3 clocks with digital time. Then show your clocks to your partner. Point to a clock and ask, “What time is it?” Take turns!",
      instructionTet: "Dezeña relójiu 3 ho oras dijitál. Hatudu ba ó-nia kolega no husu “What time is it?” Troka malu!",
      lines: [
        { speaker: "A", text: "What time is it?" },
        { speaker: "B", beforeBlank: "It’s ", afterBlank: ".", ariaLabel: "Digital time" }
      ]
    },
    {
      id: "2.27.3",
      type: "custom-html",
      labelEn: "2.27.3 School Schedule",
      icons: ["read"],
      instructionEn: "Read the school schedule. (schedule : oráriu)",
      instructionTet: "Lee oráriu eskola nian.",
      bodyHtml: `
        <div class="interview-table-scroll">
          <table class="lf-table">
            <thead>
              <tr><th>Time</th><th>Monday</th><th>Tuesday</th><th>Wednesday</th><th>Thursday</th><th>Friday</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>08:00</strong></td><td colspan="5" style="text-align:center;"><em>school starts</em></td></tr>
              <tr><td><strong>08:15</strong></td><td>English</td><td>Art &amp; Culture</td><td>English</td><td>Art &amp; Culture</td><td>English</td></tr>
              <tr><td><strong>09:00</strong></td><td>Tetun</td><td>Tetun</td><td>Tetun</td><td>Tetun</td><td>Tetun</td></tr>
              <tr><td><strong>09:45</strong></td><td>Science</td><td>Health</td><td>Science</td><td>Health</td><td>Science</td></tr>
              <tr><td><strong>12:30</strong></td><td colspan="5" style="text-align:center;"><em>school ends</em></td></tr>
            </tbody>
          </table>
        </div>
        <ul class="lesson-footnotes">
          <li><strong>1</strong> start : <em>hahú</em></li>
          <li><strong>2</strong> end : <em>remata</em></li>
        </ul>
      `
    },
    {
      id: "2.27.3b",
      type: "practice",
      labelEn: "2.27.3 Practice",
      icons: ["write"],
      instructionEn: "Answer the questions.",
      instructionTet: "Hatán pergunta sira.",
      questions: [
        { promptEn: "What time does school start?¹", beforeBlank: "It starts at ", afterBlank: ".", inputType: "text", answer: "8:00|08:00|8 o'clock|8:00 a.m.|8 a.m.", placeholder: "e.g. 8:00", ariaLabel: "School start time" },
        { promptEn: "What time is English?", beforeBlank: "English is at ", afterBlank: ".", inputType: "text", answer: "8:15|08:15|8:15 a.m.", placeholder: "e.g. 8:15", ariaLabel: "English time" },
        { promptEn: "What time is Science?", beforeBlank: "Science is at ", afterBlank: ".", inputType: "text", answer: "9:45|09:45|9:45 a.m.", placeholder: "e.g. 9:45", ariaLabel: "Science time" },
        { promptEn: "What time is Tetun?", beforeBlank: "Tetun is at ", afterBlank: ".", inputType: "text", answer: "9:00|09:00|9 o'clock|9:00 a.m.", placeholder: "e.g. 9:00", ariaLabel: "Tetun time" },
        { promptEn: "What time does school end?²", beforeBlank: "It ends at ", afterBlank: ".", inputType: "text", answer: "12:30|12:30 p.m.", placeholder: "e.g. 12:30", ariaLabel: "School end time" }
      ]
    }
  ]
};
