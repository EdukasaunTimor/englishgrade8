window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["3-7"] = {
  period: 3,
  lesson: 7,
  code: "P3 L7",
  pages: "138–139",
  titleEn: "The Secret Code of English",
  titleTet: "Kódigu Segredu Inglés nian",
  offlineAssets: [
    "./lessons/p3/l07.js",
    "./images/p3-l7/moon.jpg",
    "./images/p3-l7/studying-candlelight.jpg",
    "./audio/K8-03-07-01_Practice.mp3"
  ],
  sections: [
    {
      id: "3.7.1",
      type: "custom-html",
      labelEn: "3.7.1 Speaking",
      icons: ["speak", "write"],
      instructionEn: "Discuss the questions with your teacher and other students. Then copy the word and its definition.",
      instructionTet: "Diskute pergunta sira ho manorin no estudante seluk. Tuirmai kopia liafuan no nia definisaun.",
      bodyHtml: `
        <div class="split-grid" style="align-items:center;margin-bottom:16px;">
          <div class="reading-prose-card">
            <p><strong>What color is the moon normally?</strong><br><em>Fulan nia kór saida normalmente?</em></p>
            <p><strong>Have you ever seen a blue moon?</strong><br><em>Ó haree ona fulan azúl?</em></p>
            <p><strong>What do you think this means? “Once in a blue moon”</strong><br><em>Ó hanoin ida-ne’e signifika saida?</em></p>
          </div>
          <figure class="photo-frame">
            <img src="./images/p3-l7/moon.jpg" alt="Full moon glowing in the night sky" loading="lazy">
          </figure>
        </div>
        <div class="info-callout-box">
          <p style="margin:0 0 8px;">We often use “picture words” (<strong>idioms</strong>) to say something else.<br><em>Ita dala barak uza “liafuan ho imajen” (dadalek) atu hatete buat seluk.</em></p>
          <p style="margin:0 0 8px;">The <strong>literal meaning</strong> is what you see—the picture. <em>(Signifikadu literál hanesan saida mak ó haree—imajen.)</em><br>
          The <strong>figurative meaning</strong> is the real meaning—the truth. <em>(Signifikadu figurativu mak signifikadu loloos—lia-loos.)</em></p>
          <p style="margin:0;"><strong>an idiom (n.):</strong> a phrase that has a literal (picture) meaning with a different figurative (true) meaning. <em>Tetun: dadalek</em></p>
        </div>
      `
    },
    {
      id: "3.7.2",
      type: "custom-html",
      labelEn: "3.7.2 Reading",
      icons: ["read"],
      instructionEn: "Read the text. These idioms are common in English-speaking places.",
      instructionTet: "Lee testu ne’e. Dadalek sira-ne’e komún iha fatin ne’ebé ko’alia Inglés.",
      bodyHtml: `
        <div class="lang-focus-card" style="margin-bottom:14px;">
          <table class="lf-table">
            <thead>
              <tr><th>Idiom</th><th>Literal meaning</th><th>Figurative meaning</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>It’s a piece of cake.</strong></td><td>a dessert</td><td><strong>very easy</strong></td></tr>
              <tr><td><strong>I feel under the weather.</strong></td><td>stand under a rain cloud</td><td><strong>feel sick</strong></td></tr>
              <tr><td><strong>Break a leg!</strong></td><td>break a bone</td><td><strong>Good luck!</strong></td></tr>
              <tr><td><strong>Spill the beans.</strong></td><td>drop food on the ground</td><td><strong>Tell a secret</strong></td></tr>
            </tbody>
          </table>
        </div>
        <figure class="photo-frame" style="max-width:440px;margin:0 auto;">
          <img src="./images/p3-l7/studying-candlelight.jpg" alt="Student studying late at night by candlelight" loading="lazy">
        </figure>
      `
    },
    {
      id: "3.7.3",
      type: "practice",
      labelEn: "3.7.3 Practice",
      icons: ["write"],
      instructionEn: "Rewrite the sentences with an idiom.",
      instructionTet: "Hakerek fali fraze sira ho dadalek (idiom) ida.",
      wordBank: ["a piece of cake", "under the weather", "Break a leg", "once in a blue moon", "spill the beans"],
      questions: [
        { beforeBlank: "My math test was ", afterBlank: ". (very easy)", inputType: "tap-chip", answer: "a piece of cake", ariaLabel: "Q1" },
        { beforeBlank: "I can’t go to the party; I feel ", afterBlank: ". (a bit sick)", inputType: "tap-chip", answer: "under the weather", ariaLabel: "Q2" },
        { beforeBlank: "You have a big chorus concert tonight? ", afterBlank: "! (Good luck)", inputType: "tap-chip", answer: "Break a leg", ariaLabel: "Q3" },
        { beforeBlank: "I only clean my room ", afterBlank: ". (very rarely)", inputType: "tap-chip", answer: "once in a blue moon", ariaLabel: "Q4" },
        { beforeBlank: "Don’t ", afterBlank: " about the surprise party! (tell the secret)", inputType: "tap-chip", answer: "spill the beans", ariaLabel: "Q5" }
      ],
      audioAfter: {
        id: "K8-03-07-01",
        title: "3.7.3 — Practice",
        file: "./audio/K8-03-07-01_Practice.mp3",
        noteEn: "Listen and repeat to check.",
        noteTet: "Rona no repete hodi verifika."
      }
    }
  ]
};
