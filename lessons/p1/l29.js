window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-29"] = {
  period: 1,
  lesson: 29,
  code: "P1 L29",
  pages: "58–59",
  titleEn: "Review 5: Feelings",
  titleTet: "Revizaun 5: Sentimentu sira",
  offlineAssets: [
    "./lessons/p1/l29.js",
    "./images/p1-l19/happy.jpg",
    "./images/p1-l19/sick.jpg",
    "./images/p1-l19/sad.jpg",
    "./images/p1-l19/hot.jpg",
    "./images/p1-l29/charades-masks.jpg",
    "./images/p1-l29/drawn-faces.jpg",
    "./images/p1-l29/feelings-cloud.jpg",
    "./audio/K8-01-29-02_Listening.mp3"
  ],
  sections: [
    {
      id: "1.29.1",
      type: "custom-html",
      labelEn: "1.29.1 Game",
      bodyHtml: `
        <p class="practice-lead">Review “feelings” vocabulary from Lesson 19, then play Charades<sup>1</sup>!</p>

        <div class="feelings-strip">
          <img src="./images/p1-l19/happy.jpg" alt="Happy student portrait" loading="lazy">
          <img src="./images/p1-l19/sick.jpg" alt="Sick student portrait" loading="lazy">
          <img src="./images/p1-l19/sad.jpg" alt="Sad student portrait" loading="lazy">
          <img src="./images/p1-l19/hot.jpg" alt="Hot student portrait" loading="lazy">
        </div>

        <div style="text-align:center;margin:14px 0 8px;">
          <span class="game-card-banner">Charades 2.0</span>
        </div>
        <p class="practice-lead">The teacher gives a word to one student. <strong>Do not speak!<sup>2</sup></strong></p>

        <div class="charades-options">
          <div class="charades-option-row">
            <div class="charades-option-box charades-option-box--a">
              <strong>Option A</strong>
              <span>Use your body to show the feeling!</span>
              <em>Uza isin atu hatudu sentimentu!</em>
            </div>
            <img src="./images/p1-l29/charades-masks.jpg" alt="Happy and sad theater masks" class="charades-art" loading="lazy">
          </div>

          <div class="charades-option-row charades-option-row--flip">
            <img src="./images/p1-l29/drawn-faces.jpg" alt="Simple drawn emoji faces showing different feelings" class="charades-art" loading="lazy">
            <div class="charades-option-box charades-option-box--b">
              <strong>Option B</strong>
              <span>Draw a face on the board!</span>
              <em>Dezeña oin ida iha kuadru!</em>
            </div>
          </div>
        </div>

        <p class="partner-note" style="margin-top:16px;">
          <span class="partner-note-en">Other students: Raise your hand to guess the word.</span>
          <span class="partner-note-tet">Estudante sira seluk: Foti liman atu si’ik liafuan ne’e.</span>
        </p>

        <ul class="lesson-footnotes">
          <li><strong>1</strong> charades : <em>xarada</em></li>
          <li><strong>2</strong> Do not speak! : <em>Keta ko’alia!</em></li>
        </ul>
      `
    },
    {
      id: "1.29.2",
      type: "custom-html",
      labelEn: "1.29.2 Listening",
      icons: ["listen", "speak"],
      instructionEnHtml: "Listen to your teacher read a sentence. Then shout <strong>“Good!”</strong> or <strong>“Bad!”</strong>",
      instructionTetHtml: "Rona manorin lee fraze ida. Tuirmai hakilar <strong>“Good!”</strong> (di’ak) ka <strong>“Bad!”</strong> (aat).",
      audio: {
        id: "K8-01-29-02",
        title: "1.29.2 — Listening: Good or bad?",
        file: "./audio/K8-01-29-02_Listening.mp3"
      },
      bodyHtml: `
        <div class="good-bad-emojis" aria-hidden="true">😊 😠</div>
        <p class="practice-lead" style="margin-bottom:8px;"><strong>Example:</strong></p>
        <div class="dialogue-card" style="max-width:460px;margin:0 auto;">
          <ul class="dialogue-lines">
            <li class="dialogue-line dialogue-line--named">
              <span class="speaker-role">Teacher:</span>
              <div class="line-text"><span class="line-en">I raise my hand to speak.</span></div>
            </li>
            <li class="dialogue-line dialogue-line--named">
              <span class="speaker-role">Students:</span>
              <div class="line-text"><span class="line-en">Good!</span></div>
            </li>
          </ul>
        </div>
      `
    },
    {
      id: "1.29.3",
      type: "custom-html",
      labelEn: "1.29.3 Writing",
      icons: ["write"],
      instructionEnHtml: "Write one sentence about <strong>how</strong> you feel today and why.",
      instructionTetHtml: "Hakerek fraze ida kona-ba <strong>oinsá</strong> mak ó sente ohin loron no tanbasá.",
      bodyHtml: `
        <p class="practice-lead" style="margin-bottom:8px;"><strong>Example:</strong></p>
        <div class="notebook-example-card">
          <p>I am happy because I am at school.</p>
          <p style="font-style:italic;color:var(--text-tetun);">Ha’u kontente tanba ha’u iha eskola.</p>
        </div>
        <figure style="max-width:560px;margin:18px auto 0;text-align:center;">
          <img src="./images/p1-l29/feelings-cloud.jpg" alt="Crocodile-shaped word cloud of English feelings words: Happy, Sad, Cold, Hot, Sick, Hungry, Thirsty, Shy, Angry, Tired." loading="lazy" style="margin:0 auto;border-radius:12px;">
        </figure>
      `
    }
  ]
};
