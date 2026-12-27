window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-30"] = {
  period: 2,
  lesson: 30,
  code: "P2 L30",
  pages: "122–123",
  titleEn: "Review 6: Jobs and Community",
  titleTet: "Revizaun 6: Serbisu no Komunidade",
  offlineAssets: [
    "./lessons/p2/l30.js",
    "./images/p2-l30/mime-game.jpg",
    "./images/vowels/white-tie.png"
  ],
  sections: [
    {
      id: "2.30.1",
      type: "custom-html",
      labelEn: "2.30.1 Game",
      icons: ["speak"],
      instructionEn: "Mime Game — What is a “mime”?",
      instructionTet: "Jogu Mímika — Saida mak “mime”?",
      bodyHtml: `
        <div class="split-grid" style="align-items:center;margin-bottom:16px;">
          <div class="reading-prose-card">
            <p style="margin-bottom:8px;">
              <img src="./images/vowels/white-tie.png" class="vowel-dot-img" alt="" style="vertical-align:middle;margin-right:6px;">
              <strong>mime</strong>
            </p>
            <p>A mime is a person who<sup>1</sup> tells a story<sup>2</sup> with only<sup>3</sup> their body<sup>4</sup> and their face.<sup>5</sup> They do not<sup>6</sup> use their voice<sup>7</sup> and they do not speak.</p>
          </div>
          <figure class="photo-frame">
            <img src="./images/p2-l30/mime-game.jpg" alt="Student miming a job action silently in front of classmates." loading="lazy">
          </figure>
        </div>
        <div class="game-steps-card">
          <h3 class="game-steps-heading">How to play:</h3>
          <ul class="game-steps-list">
            <li>The teacher shows the word for a job to a student.</li>
            <li>The student “mimes” the job.</li>
            <li>The other students guess the job! Ask: <em>“Are you a teacher? Are you a farmer?”</em></li>
          </ul>
        </div>
        <ul class="lesson-footnotes">
          <li><strong>1</strong> a person who : <em>ema ida-ne’ebé</em></li>
          <li><strong>2</strong> tell a story : <em>konta istória</em></li>
          <li><strong>3</strong> only : <em>de’it</em></li>
          <li><strong>4</strong> body : <em>isin-lolon</em></li>
          <li><strong>5</strong> face : <em>oin</em></li>
          <li><strong>6</strong> do not + verb : <em>la + verbu</em></li>
          <li><strong>7</strong> voice : <em>lian</em></li>
        </ul>
      `
    },
    {
      id: "2.30.2",
      type: "practice",
      labelEn: "2.30.2 Practice",
      icons: ["write"],
      cardTitleEn: "Plural Hunt",
      instructionEn: "Write the plural forms.",
      instructionTet: "Hakerek forma plurál sira.",
      questions: [
        { beforeBlank: "pen → ", afterBlank: "", inputType: "text", answer: "pens", placeholder: "plural", ariaLabel: "Plural of pen" },
        { beforeBlank: "pencil → ", afterBlank: "", inputType: "text", answer: "pencils", placeholder: "plural", ariaLabel: "Plural of pencil" },
        { beforeBlank: "baby → ", afterBlank: "", inputType: "text", answer: "babies", placeholder: "plural", ariaLabel: "Plural of baby" },
        { beforeBlank: "city → ", afterBlank: "", inputType: "text", answer: "cities", placeholder: "plural", ariaLabel: "Plural of city" },
        { beforeBlank: "box → ", afterBlank: "", inputType: "text", answer: "boxes", placeholder: "plural", ariaLabel: "Plural of box" },
        { beforeBlank: "class → ", afterBlank: "", inputType: "text", answer: "classes", placeholder: "plural", ariaLabel: "Plural of class" },
        { beforeBlank: "man → ", afterBlank: "", inputType: "text", answer: "men", placeholder: "plural", ariaLabel: "Plural of man" },
        { beforeBlank: "woman → ", afterBlank: "", inputType: "text", answer: "women", placeholder: "plural", ariaLabel: "Plural of woman" }
      ]
    },
    {
      id: "2.30.3",
      type: "your-turn",
      labelEn: "2.30.3 Writing",
      icons: ["write"],
      cardTitleEn: "Job Description",
      instructionEn: "Write sentences about three jobs. Include an adjective. Use the Word List to help.",
      instructionTet: "Hakerek fraze kona-ba serbisu tolu. Inklui adjetivu ida.",
      lines: [
        { role: "1.", text: "The strong construction worker builds a wall." },
        { role: "2.", html: `<input type="text" class="blank-input" placeholder="Your sentence about a job" aria-label="Job sentence 2">` },
        { role: "3.", html: `<input type="text" class="blank-input" placeholder="Your sentence about a job" aria-label="Job sentence 3">` }
      ]
    }
  ]
};
