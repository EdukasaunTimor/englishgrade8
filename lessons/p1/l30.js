window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-30"] = {
  period: 1,
  lesson: 30,
  code: "P1 L30",
  pages: "60–61",
  titleEn: "Review 6: Vocabulary Games and Reflection",
  titleTet: "Revizaun 6: Jogu Vokabuláriu ho Reflesaun",
  offlineAssets: [
    "./lessons/p1/l30.js",
    "./images/p1-l30/hot-seat.jpg",
    "./images/p1-l30/board-rush.jpg"
  ],
  sections: [
    {
      id: "1.30.1",
      type: "custom-html",
      labelEn: "1.30.1 Game",
      bodyHtml: `
        <div style="text-align:center;margin-bottom:10px;">
          <span class="game-card-banner" style="background:#DBEAFE;color:var(--brand-navy);">Hot Seat!</span>
        </div>
        <p class="practice-lead"><strong>Setup<sup>1</sup>:</strong> Place<sup>2</sup> one chair in front of<sup>3</sup> the chalkboard (the “Hot Seat”).</p>
        <figure class="photo-frame" style="max-width:460px;margin:12px auto 16px;">
          <img src="./images/p1-l30/hot-seat.jpg" alt="A student sitting in a chair facing away from the chalkboard while the teacher writes the word eraser." loading="lazy">
        </figure>
        <div class="game-steps-card">
          <h3 class="game-steps-heading">How to play:</h3>
          <ul class="game-steps-list">
            <li>First, make two teams (Team A and Team B).</li>
            <li>Next, one student sits in the “Hot Seat” (chair).
              <ul><li><strong>Rule:</strong> Do not look at the board!</li></ul>
            </li>
            <li>The teacher writes a word on the board.</li>
            <li>Next, the team describes the word.
              <ul><li><strong>Rule:</strong> Use simple English. Do not say the word. No Tetun!</li></ul>
            </li>
            <li>Finally, the student guesses the word.</li>
            <li>Switch<sup>4</sup> teams!</li>
          </ul>
        </div>
        <ul class="lesson-footnotes">
          <li><strong>1</strong> set up : <em>preparasaun</em></li>
          <li><strong>2</strong> place : <em>tau</em></li>
          <li><strong>3</strong> in front of : <em>iha … oin</em></li>
          <li><strong>4</strong> switch : <em>troka</em></li>
        </ul>
      `
    },
    {
      id: "1.30.2",
      type: "custom-html",
      labelEn: "1.30.2 Game",
      bodyHtml: `
        <div style="text-align:center;margin-bottom:10px;">
          <span class="game-card-banner">Board Rush!</span>
        </div>
        <p class="practice-lead"><strong>Setup:</strong> Make 2 or 3 teams. Stand in lines<sup>5</sup> and face the board<sup>6</sup>.<br>Give chalk to the first student in each team.</p>
        <figure class="photo-frame" style="max-width:500px;margin:12px auto 16px;">
          <img src="./images/p1-l30/board-rush.jpg" alt="Three students standing at the chalkboard holding chalk ready for Board Rush." loading="lazy">
        </figure>
        <div class="game-steps-card">
          <h3 class="game-steps-heading">How to play:</h3>
          <ul class="game-steps-list">
            <li>First, the teacher says a word or number. (Example: “fifteen!” or “notebook!”)</li>
            <li>Next, run (carefully!) to the board.</li>
            <li>Then, write the word.</li>
            <li>Finally, pass the chalk to the next student in your team.</li>
          </ul>
          <p class="game-rule-callout"><strong>The Rule:</strong> The first correct word gets 1 point!</p>
        </div>
        <ul class="lesson-footnotes">
          <li><strong>5</strong> stand in line : <em>hamriik tuir liña</em></li>
          <li><strong>6</strong> facing the board : <em>hateke ba kuadru</em></li>
        </ul>
      `
    },
    {
      id: "1.30.3",
      type: "custom-html",
      labelEn: "1.30.3 Reflection",
      bodyHtml: `
        <div class="reflection-mindmap" aria-hidden="true">
          <div class="reflection-cloud">
            <span>English</span>
            <span>Grade 8</span>
            <span>Period 1</span>
          </div>
        </div>
        <div class="notebook-prompt" style="max-width:560px;margin:16px auto 0;">
          <div class="instruction-text" style="text-align:center;width:100%;">
            <span class="instruction-en">Each student goes to the board.<br>Write one word or phrase that you remember from Period 1.<br>Finally, copy the mind map into your notebook.</span>
          </div>
        </div>
      `
    }
  ]
};
