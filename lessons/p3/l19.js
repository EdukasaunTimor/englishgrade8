window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["3-19"] = {
  period: 3,
  lesson: 19,
  code: "P3 L19",
  pages: "162–163",
  titleEn: "The “Why” Workshop",
  titleTet: "Kolókiu “Tanbasá”",
  offlineAssets: [
    "./lessons/p3/l19.js",
    "./images/p3-l19/missing-chalk.jpg",
    "./images/vowels/white-tie.png",
    "./images/vowels/auburn-dog.png",
    "./audio/K8-03-19-03_Reading.mp3"
  ],
  sections: [
    {
      id: "3.19.1",
      type: "custom-html",
      labelEn: "3.19.1 Game",
      icons: ["listen", "speak"],
      instructionEn: "The Why Chain — Listen to your teacher. Use “because” to answer “why”!",
      instructionTet: "Rona ó-nia manorin. Uza “because” (tanba) atu hatán “why” (tanbasá)!",
      bodyHtml: `
        <div class="info-callout-box" style="text-align:center;margin-bottom:14px;">
          <img src="./images/vowels/white-tie.png" class="vowel-dot-img" alt="" style="vertical-align:middle;margin-right:4px;"><strong>why?</strong> <em>(tanbasá?)</em>
          &nbsp;&nbsp;↔&nbsp;&nbsp;
          <img src="./images/vowels/auburn-dog.png" class="vowel-dot-img" alt="" style="vertical-align:middle;margin-right:4px;"><strong>because</strong> <em>(tanba)</em>
        </div>
        <div class="dialogue-card" style="max-width:540px;margin:0 auto;">
          <div class="dialogue-card-header"><h3 class="dialogue-card-title">Example: The Why Chain</h3></div>
          <ul class="dialogue-lines">
            <li class="dialogue-line dialogue-line--named"><span class="speaker-role">Teacher:</span><div class="line-text">I’m tired. Why?</div></li>
            <li class="dialogue-line dialogue-line--named"><span class="speaker-role">Students:</span><div class="line-text"><strong>Because</strong> it’s hot!</div></li>
            <li class="dialogue-line dialogue-line--named"><span class="speaker-role">Teacher:</span><div class="line-text">Why is it hot?</div></li>
            <li class="dialogue-line dialogue-line--named"><span class="speaker-role">Students:</span><div class="line-text"><strong>Because</strong> the sun is in the sky!</div></li>
            <li class="dialogue-line dialogue-line--named"><span class="speaker-role">Teacher:</span><div class="line-text">Why is the sun in the sky?</div></li>
          </ul>
        </div>
      `
    },
    {
      id: "3.19.2",
      type: "practice",
      labelEn: "3.19.2 Language focus",
      icons: ["write"],
      leadInEn: "<strong>FACT / OPINION</strong> (<em>faktu/opiniaun</em>) + <strong>because</strong> (<em>tanba</em>) + <strong>WHY / REASON</strong> (<em>razaun</em>)<br>Example: <em>I’m tired because it’s hot.</em>",
      instructionEn: "Link the facts/opinions with the reasons using “because”.",
      instructionTet: "Liga faktu/opiniaun ho razaun sira uza “because”.",
      wordBank: ["it’s my birthday", "I’m thirsty", "I’m late", "I’m hungry", "it’s cold", "I’m tired"],
      questions: [
        { beforeBlank: "I’m drinking water because ", afterBlank: ".", inputType: "tap-chip", answer: "I’m thirsty", ariaLabel: "Q1" },
        { beforeBlank: "I’m running because ", afterBlank: ".", inputType: "tap-chip", answer: "I’m late", ariaLabel: "Q2" },
        { beforeBlank: "I’m happy because ", afterBlank: ".", inputType: "tap-chip", answer: "it’s my birthday", ariaLabel: "Q3" },
        { beforeBlank: "I’m wearing a jacket because ", afterBlank: ".", inputType: "tap-chip", answer: "it’s cold", ariaLabel: "Q4" },
        { beforeBlank: "I’m eating because ", afterBlank: ".", inputType: "tap-chip", answer: "I’m hungry", ariaLabel: "Q5" },
        { beforeBlank: "I’m sleeping because ", afterBlank: ".", inputType: "tap-chip", answer: "I’m tired", ariaLabel: "Q6" }
      ]
    },
    {
      id: "3.19.3",
      type: "custom-html",
      labelEn: "3.19.3 Reading",
      icons: ["read", "listen"],
      instructionEn: "Read and listen to the story. Who has the chalk?",
      instructionTet: "Lee no rona istória ne’e. Sé mak iha jís?",
      audio: {
        id: "K8-03-19-03",
        title: "3.19.3 — Reading: The Case of the Missing Chalk",
        file: "./audio/K8-03-19-03_Reading.mp3"
      },
      bodyHtml: `
        <div class="story-banner">The Case of the Missing Chalk</div>
        <div class="split-grid" style="align-items:center;">
          <div class="reading-prose-card">
            <p>The classroom is quiet after the break, but Ana notices something strange<sup>1</sup> on the teacher’s heavy<sup>2</sup> wooden<sup>3</sup> desk.</p>
            <p>Something is missing!<sup>4</sup> The box of white chalk is usually full,<sup>5</sup> but now it is completely empty.<sup>6</sup> Who has the chalk?</p>
            <p>Ana looks around the room for clues and sees dusty<sup>7</sup> white fingerprints<sup>8</sup> on the back of Maria’s blue shirt.<sup>9</sup></p>
          </div>
          <figure class="photo-frame">
            <img src="./images/p3-l19/missing-chalk.jpg" alt="Ana discovering white chalk fingerprints on the back of Maria's blue shirt" loading="lazy">
          </figure>
        </div>
        <ul class="lesson-footnotes">
          <li><strong>1</strong> something strange : <em>buat ruma oin-foun</em> · <strong>2</strong> heavy : <em>todan</em> · <strong>3</strong> wooden : <em>ai nian</em></li>
          <li><strong>4</strong> Something is missing! : <em>Buat ruma falta!</em> · <strong>5</strong> full : <em>nakonu</em> · <strong>6</strong> empty : <em>mamuk</em></li>
          <li><strong>7</strong> dusty : <em>ho jís u’ut</em> · <strong>8</strong> fingerprints : <em>liman-fatin</em> · <strong>9</strong> shirt : <em>faru, kamiza</em></li>
        </ul>
      `
    },
    {
      id: "3.19.3b",
      type: "practice",
      labelEn: "3.19.3 Comprehension",
      icons: ["write", "speak"],
      instructionEn: "Read again and answer the questions. Then discuss with your class.",
      instructionTet: "Lee fali no hatán pergunta sira. Tuirmai diskute ho klase.",
      questions: [
        { promptEn: "Who has the chalk?", promptTet: "Sé mak iha jís?", beforeBlank: "", afterBlank: " has the chalk.", inputType: "text", answer: "Maria", placeholder: "Name", ariaLabel: "Who has the chalk" },
        { promptEn: "Why do you think that?", promptTet: "Tanbasá mak ó hanoin ida-ne’e?", beforeBlank: "Because ", afterBlank: ".", inputType: "text", placeholder: "there are dusty white fingerprints on her shirt", ariaLabel: "Why" }
      ]
    }
  ]
};
