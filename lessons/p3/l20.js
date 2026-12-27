window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["3-20"] = {
  period: 3,
  lesson: 20,
  code: "P3 L20",
  pages: "164–165",
  titleEn: "Mission Control",
  titleTet: "Sentru Kontrola Misaun nian",
  offlineAssets: [
    "./lessons/p3/l20.js",
    "./images/p3-l20/sequence-signpost.jpg",
    "./images/p3-l20/tablet.jpg",
    "./audio/K8-03-20-02_Listening.mp3"
  ],
  sections: [
    {
      id: "3.20.1",
      type: "custom-html",
      labelEn: "3.20.1 Game",
      icons: ["speak"],
      instructionEn: "Review the sequence words. Then play a quick round of “Teacher Says” with three actions!",
      instructionTet: "Halo revizaun ba liafuan sekuénsia sira. Tuirmai halimar “Teacher Says” ho asaun tolu!",
      bodyHtml: `
        <div class="split-grid" style="align-items:center;margin-bottom:14px;">
          <div class="lang-focus-card" style="margin:0;">
            <h3 class="lang-focus-heading">Sequence Words</h3>
            <table class="lf-table">
              <thead>
                <tr><th>Step</th><th>English</th><th>Tetun</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>1</strong></td><td>First,</td><td><em>Dahuluk,</em></td></tr>
                <tr><td><strong>2, 3, etc.</strong></td><td>Then, Next, After that</td><td><em>Tuirmai, Depois, Hafoin</em></td></tr>
                <tr><td><strong>Final</strong></td><td>Finally, Last</td><td><em>Ikusliu, Ikusmai</em></td></tr>
              </tbody>
            </table>
          </div>
          <figure class="photo-frame">
            <img src="./images/p3-l20/sequence-signpost.jpg" alt="Signpost pointing to First, Then, Next, Finally" loading="lazy">
          </figure>
        </div>
        <div class="info-callout-box" style="text-align:center;">
          <strong>Example:</strong> Teacher says, “First, stand up. Then, touch your head, and finally, jump!”<br>
          <em>Remember: Only do what “Teacher says” to do!</em>
        </div>
      `
    },
    {
      id: "3.20.2",
      type: "practice",
      labelEn: "3.20.2 Practice",
      icons: ["listen", "write"],
      instructionEn: "Listen to the instructions about how to set up a new tablet. Write the correct number for each step (1, 2, 3, 4).",
      instructionTet: "Rona instrusaun kona-ba oinsá konfigura tablet foun. Hakerek númeru ne’ebé loos (1, 2, 3, 4).",
      audio: {
        id: "K8-03-20-02",
        title: "3.20.2 — Practice: Setting up a new tablet",
        file: "./audio/K8-03-20-02_Listening.mp3"
      },
      photo: {
        src: "./images/p3-l20/tablet.jpg",
        alt: "Tablet screen showing Welcome login prompt"
      },
      wordBank: ["1", "2", "3", "4"],
      questions: [
        { beforeBlank: "# ", afterBlank: " — Enter password", inputType: "tap-chip", answer: "4", ariaLabel: "Enter password step" },
        { beforeBlank: "# ", afterBlank: " — Choose language", inputType: "tap-chip", answer: "2", ariaLabel: "Choose language step" },
        { beforeBlank: "# ", afterBlank: " — Press power button", inputType: "tap-chip", answer: "1", ariaLabel: "Press power button step" },
        { beforeBlank: "# ", afterBlank: " — Connect to Wi-Fi", inputType: "tap-chip", answer: "3", ariaLabel: "Connect to Wi-Fi step" }
      ]
    },
    {
      id: "3.20.3",
      type: "custom-html",
      labelEn: "3.20.3 Speaking & Listening",
      icons: ["speak", "listen", "draw"],
      instructionEn: "🖼️ The Secret Drawing 🎨 — Work with a partner. Partner A reads box 1 while Partner B draws without looking. Then switch for box 2!",
      instructionTet: "Serbisu ho kolega. Estudante A lee kaixa 1 no Estudante B dezeña la hateke ba livru. Depois troka malu!",
      bodyHtml: `
        <div class="story-comic-grid">
          <div class="reading-prose-card">
            <h3 style="margin:0 0 8px;color:var(--brand-navy);">Box 1 (Partner A tells Partner B)</h3>
            <p><strong>First,</strong> draw a big circle.<br>
            <strong>Next,</strong> draw a triangle on top of the circle.<br>
            <strong>Then,</strong> draw a happy face inside the circle.<br>
            <strong>Finally,</strong> draw three legs under the circle.</p>
          </div>
          <div class="reading-prose-card">
            <h3 style="margin:0 0 8px;color:var(--brand-navy);">Box 2 (Partner B tells Partner A)</h3>
            <p><strong>First,</strong> draw a big square.<br>
            <strong>Next,</strong> draw a small square inside the big square.<br>
            <strong>Then,</strong> draw a star next to the squares.<br>
            <strong>Finally,</strong> write your name under the star.</p>
          </div>
        </div>
      `
    }
  ]
};
