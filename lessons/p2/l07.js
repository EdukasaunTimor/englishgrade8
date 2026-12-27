window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-7"] = {
  period: 2,
  lesson: 7,
  code: "P2 L7",
  pages: "76–77",
  titleEn: "One Country, Two Countries",
  titleTet: "Rai Ida, Rai Rua",
  offlineAssets: [
    "./lessons/p2/l07.js",
    "./images/p2-l7/baby.jpg",
    "./images/p2-l7/babies.jpg",
    "./images/p2-l7/city.jpg",
    "./images/p2-l7/cities.jpg",
    "./images/p2-l7/country.jpg",
    "./images/p2-l7/countries.jpg",
    "./images/p2-l7/classroom.jpg",
    "./images/p2-l7/box.jpg",
    "./images/p2-l7/boxes.jpg",
    "./images/p2-l7/person.png",
    "./images/p2-l7/man.png",
    "./images/p2-l7/woman.png",
    "./audio/K8-02-07-02_Language-Focus-1.mp3",
    "./audio/K8-02-07-03_Language-Focus-2.mp3",
    "./audio/K8-02-07-04_Language-Focus-3.mp3"
  ],
  sections: [
    {
      id: "2.7.1",
      type: "your-turn",
      labelEn: "2.7.1 Your turn!",
      icons: ["speak"],
      instructionEn: "Practice with a partner. Take turns!",
      instructionTet: "Pratika ho kolega. Troka malu!",
      lines: [
        { role: "Q:", html: `How many <input type="text" class="blank-input blank-input--inline" placeholder="pens / books" aria-label="Object plural"> do you have?` },
        { role: "A:", html: `I have <input type="text" class="blank-input blank-input--inline" placeholder="two" aria-label="Number"> <input type="text" class="blank-input blank-input--inline" placeholder="pens" aria-label="Object">.` }
      ]
    },
    {
      id: "2.7.2",
      type: "custom-html",
      labelEn: "2.7.2 Language focus 1",
      icons: ["listen", "repeat"],
      instructionEn: "Listen and repeat.",
      instructionTet: "Rona no repete.",
      audio: {
        id: "K8-02-07-02",
        title: "2.7.2 — Language Focus 1",
        file: "./audio/K8-02-07-02_Language-Focus-1.mp3"
      },
      bodyHtml: `
        <div class="vocab-card" style="margin-bottom:14px;">
          <div class="vocab-grid vocab-grid--square">
            <div class="vocab-grid-item">
              <img src="./images/p2-l7/baby.jpg" alt="one baby" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en">one bab<strong>y</strong></span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p2-l7/babies.jpg" alt="two babies" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en">two bab<strong>ies</strong></span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p2-l7/city.jpg" alt="one city (Dili)" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en">one cit<strong>y</strong></span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p2-l7/cities.jpg" alt="two cities (Baucau and Venilale)" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en">two cit<strong>ies</strong></span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p2-l7/country.jpg" alt="one country (Timor-Leste)" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en">one countr<strong>y</strong></span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p2-l7/countries.jpg" alt="two countries" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en">two countr<strong>ies</strong></span>
            </div>
          </div>
          <p class="practice-lead" style="margin-top:12px;">
            Look at the end of the words. What is different?
            <span class="practice-lead-tet">Haree ba liafuan nia rohan. Saida mak diferente?</span>
          </p>
        </div>
      `
    },
    {
      id: "2.7.2b",
      type: "practice",
      labelEn: "2.7.2 Rule check",
      icons: ["write"],
      instructionEn: "Fill in the blanks.",
      instructionTet: "Enxe mamuk sira.",
      questions: [
        {
          blanks: [
            { before: "Plural form for words that end with a consonant + the letter ", inputType: "text", answer: "y", placeholder: "?", short: true, ariaLabel: "Ending letter" },
            { before: ": Change the ", inputType: "text", answer: "y", placeholder: "?", short: true, ariaLabel: "Letter to change" },
            { before: " to ", inputType: "text", answer: "ie|i", placeholder: "ie", short: true, ariaLabel: "Change to" },
            { before: " and add ", inputType: "text", answer: "s|es", placeholder: "s", short: true, ariaLabel: "Add letter", after: ". (Ex. baby → babies)" }
          ]
        }
      ]
    },
    {
      id: "2.7.3",
      type: "custom-html",
      labelEn: "2.7.3 Language focus 2",
      icons: ["listen", "repeat"],
      instructionEn: "Listen and repeat.",
      instructionTet: "Rona no repete.",
      audio: {
        id: "K8-02-07-03",
        title: "2.7.3 — Language Focus 2",
        file: "./audio/K8-02-07-03_Language-Focus-2.mp3"
      },
      bodyHtml: `
        <div class="vocab-card" style="margin-bottom:14px;">
          <div class="vocab-grid vocab-grid--square">
            <div class="vocab-grid-item">
              <img src="./images/p2-l7/classroom.jpg" alt="one class" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en">one cla<strong>ss</strong></span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p2-l7/classroom.jpg" alt="two classes" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en">two class<strong>es</strong></span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p2-l7/box.jpg" alt="one box" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en">one bo<strong>x</strong></span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p2-l7/boxes.jpg" alt="two boxes" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en">two box<strong>es</strong></span>
            </div>
          </div>
          <p class="practice-lead" style="margin-top:12px;">
            Look at the end of the words. What is different?
            <span class="practice-lead-tet">Haree ba liafuan nia rohan. Saida mak diferente?</span>
          </p>
        </div>
      `
    },
    {
      id: "2.7.3b",
      type: "practice",
      labelEn: "2.7.3 Rule check",
      icons: ["write"],
      instructionEn: "Fill in the blanks.",
      instructionTet: "Enxe mamuk sira.",
      questions: [
        {
          blanks: [
            { before: "Plural form for words that end with -o, -s, -ss, -sh, -ch, or -x: Add ", inputType: "text", answer: "es", placeholder: "es", short: true, ariaLabel: "Add es", after: ". (Ex. class → classes)" }
          ]
        }
      ]
    },
    {
      id: "2.7.4",
      type: "custom-html",
      labelEn: "2.7.4 Language focus 3",
      icons: ["listen", "repeat", "write"],
      instructionEn: "Listen and repeat. Copy the words and the rule in your notebook.",
      instructionTet: "Rona no repete. Kopia liafuan sira no regra ne’e iha kadernu.",
      audio: {
        id: "K8-02-07-04",
        title: "2.7.4 — Language Focus 3",
        file: "./audio/K8-02-07-04_Language-Focus-3.mp3"
      },
      bodyHtml: `
        <div class="vocab-card" style="margin-bottom:14px;">
          <table class="lf-table">
            <thead>
              <tr><th>Singular (1)</th><th>Plural (2+)</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><img src="./images/p2-l7/person.png" alt="" style="height:44px;display:inline-block;vertical-align:middle;margin-right:8px;">one <strong>person</strong></td>
                <td><img src="./images/p2-l7/person.png" alt="" style="height:44px;display:inline-block;vertical-align:middle;"><img src="./images/p2-l7/person.png" alt="" style="height:44px;display:inline-block;vertical-align:middle;margin-right:8px;">two <strong>people</strong></td>
              </tr>
              <tr>
                <td><img src="./images/p2-l7/man.png" alt="" style="height:44px;display:inline-block;vertical-align:middle;margin-right:8px;">one <strong>man</strong></td>
                <td><img src="./images/p2-l7/man.png" alt="" style="height:44px;display:inline-block;vertical-align:middle;"><img src="./images/p2-l7/man.png" alt="" style="height:44px;display:inline-block;vertical-align:middle;margin-right:8px;">two <strong>men</strong></td>
              </tr>
              <tr>
                <td><img src="./images/p2-l7/woman.png" alt="" style="height:44px;display:inline-block;vertical-align:middle;margin-right:8px;">one <strong>woman</strong></td>
                <td><img src="./images/p2-l7/woman.png" alt="" style="height:44px;display:inline-block;vertical-align:middle;"><img src="./images/p2-l7/woman.png" alt="" style="height:44px;display:inline-block;vertical-align:middle;margin-right:8px;">two <strong>women</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="info-callout-box" style="text-align:center;">
          <strong>Plural form (irregular)</strong><br>
          No rule for irregular words. You just have to learn them!<br>
          <em>Laiha regra ba liafuan irregulár sira. Tenke aprende de’it!</em>
        </div>
      `
    }
  ]
};
