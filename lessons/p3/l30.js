window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["3-30"] = {
  period: 3,
  lesson: 30,
  code: "P3 L30",
  pages: "182–183",
  titleEn: "Review 6: Asking Why",
  titleTet: "Revizaun 6: Husu Tanbasá",
  offlineAssets: [
    "./lessons/p3/l30.js",
    "./images/p3-l30/why-chain.jpg"
  ],
  sections: [
    {
      id: "3.30.1",
      type: "custom-html",
      labelEn: "3.30.1 Speaking",
      icons: ["speak"],
      instructionEn: "❔🔗 The Why Chain 🔗❔ — Start a chain of “Why” questions. Every answer must start with “Because.”",
      instructionTet: "Hahú korenti pergunta “Why”. Resposta hotu tenke hahú ho “Because.”",
      bodyHtml: `
        <div class="dialogue-card" style="max-width:540px;margin:0 auto 14px;">
          <div class="dialogue-card-header"><h3 class="dialogue-card-title">Example: The Why Chain</h3></div>
          <ul class="dialogue-lines">
            <li class="dialogue-line dialogue-line--named"><span class="speaker-role">Teacher:</span><div class="line-text">I am drinking water. Why?</div></li>
            <li class="dialogue-line dialogue-line--named"><span class="speaker-role">Student 1:</span><div class="line-text"><strong>Because</strong> you are thirsty. Why are you thirsty?</div></li>
            <li class="dialogue-line dialogue-line--named"><span class="speaker-role">Student 2:</span><div class="line-text"><strong>Because</strong> you need water. Why do you need water?</div></li>
          </ul>
        </div>
        <figure class="photo-frame" style="max-width:560px;margin:0 auto;">
          <img src="./images/p3-l30/why-chain.jpg" alt="Braided palm frond chain linking Why? and Because" loading="lazy">
        </figure>
      `
    },
    {
      id: "3.30.2",
      type: "practice",
      labelEn: "3.30.2 Practice",
      icons: ["write"],
      instructionEn: "Match the facts to the reasons in your notebook.",
      instructionTet: "Kombina faktu sira ho razaun sira iha kadernu.",
      wordBank: [
        "… because I have a test.",
        "… because she is happy.",
        "… because I know the answers.",
        "… because the sun is shining."
      ],
      questions: [
        { beforeBlank: "Maria is smiling ", afterBlank: "", inputType: "tap-chip", answer: "… because she is happy.", ariaLabel: "Fact 1" },
        { beforeBlank: "It’s hot ", afterBlank: "", inputType: "tap-chip", answer: "… because the sun is shining.", ariaLabel: "Fact 2" },
        { beforeBlank: "I’m nervous ", afterBlank: "", inputType: "tap-chip", answer: "… because I have a test.", ariaLabel: "Fact 3" },
        { beforeBlank: "I’m confident ", afterBlank: "", inputType: "tap-chip", answer: "… because I know the answers.", ariaLabel: "Fact 4" }
      ]
    },
    {
      id: "3.30.3",
      type: "practice",
      labelEn: "3.30.3 Writing",
      icons: ["write"],
      cardTitleEn: "🌉 The Because Bridge 🌉",
      leadInEn: "<strong>Example:</strong> I am happy. It is a holiday. → <em>I am happy because it is a holiday.</em>",
      instructionEn: "Connect the two sentences with the “because” bridge.",
      instructionTet: "Liga fraze rua ne’e ho ponte “because”.",
      questions: [
        { promptEn: "Sister Ant is tired. She is working hard.", beforeBlank: "→ ", afterBlank: "", inputType: "text", answer: "Sister Ant is tired because she is working hard.", placeholder: "Connect with because", ariaLabel: "Bridge 1" },
        { promptEn: "The students are quiet. The teacher is talking.", beforeBlank: "→ ", afterBlank: "", inputType: "text", answer: "The students are quiet because the teacher is talking.", placeholder: "Connect with because", ariaLabel: "Bridge 2" },
        { promptEn: "We are going home. It is 4 o’clock.", beforeBlank: "→ ", afterBlank: "", inputType: "text", answer: "We are going home because it is 4 o’clock.|We are going home because it is 4 o'clock.", placeholder: "Connect with because", ariaLabel: "Bridge 3" },
        { promptEn: "We are happy. We are learning English.", beforeBlank: "→ ", afterBlank: "", inputType: "text", answer: "We are happy because we are learning English.", placeholder: "Connect with because", ariaLabel: "Bridge 4" }
      ]
    }
  ]
};
