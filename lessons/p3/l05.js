window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["3-5"] = {
  period: 3,
  lesson: 5,
  code: "P3 L5",
  pages: "134–135",
  titleEn: "English-Speaking Countries",
  titleTet: "Nasaun sira-ne’ebé Ko’alia Inglés",
  offlineAssets: [
    "./lessons/p3/l05.js",
    "./images/p3-l5/world-map.jpg",
    "./images/flags/australia.png",
    "./images/flags/new-zealand.png",
    "./images/flags/usa.png",
    "./images/flags/canada.png",
    "./images/flags/india.png",
    "./images/flags/uk.png",
    "./images/flags/nigeria.png",
    "./images/flags/south-africa.png",
    "./images/p3-l5/kangaroo.jpg",
    "./images/p3-l5/maple-leaf.jpg",
    "./images/p3-l5/springbok.jpg",
    "./images/p3-l5/statue-of-liberty.jpg",
    "./images/p3-l5/taj-mahal.jpg",
    "./images/p3-l5/london-eye.jpg",
    "./images/p3-l5/zuma-rock.jpg",
    "./images/p3-l5/nz-sheep.jpg",
    "./audio/K8-03-05-01_Vocabulary.mp3"
  ],
  sections: [
    {
      id: "3.5.1",
      type: "custom-html",
      labelEn: "3.5.1 Vocabulary",
      icons: ["listen", "repeat"],
      instructionEn: "People speak English in many countries. Here are some examples. Listen and repeat.",
      instructionTet: "Ema ko’alia Inglés iha nasaun barak. Iha ne’e ezemplu balu. Rona no repete.",
      audio: {
        id: "K8-03-05-01",
        title: "3.5.1 — Vocabulary: English-Speaking Countries",
        file: "./audio/K8-03-05-01_Vocabulary.mp3"
      },
      bodyHtml: `
        <figure class="photo-frame" style="max-width:720px;margin:0 auto 16px;">
          <img src="./images/p3-l5/world-map.jpg" alt="Asia-centered world map showing English-speaking countries" loading="lazy">
        </figure>
        <div class="flag-grid">
          <div class="flag-card">
            <img src="./images/flags/australia.png" alt="Flag of Australia" class="flag-img">
            <span class="flag-country">Australia</span><span class="flag-nat">Australian</span>
            <img src="./images/p3-l5/kangaroo.jpg" alt="Kangaroo" class="landmark-img" loading="lazy">
            <small>kangaroo</small>
          </div>
          <div class="flag-card">
            <img src="./images/flags/new-zealand.png" alt="Flag of New Zealand" class="flag-img">
            <span class="flag-country">New Zealand</span><span class="flag-nat">New Zealander</span>
            <img src="./images/p3-l5/nz-sheep.jpg" alt="New Zealand sheep" class="landmark-img" loading="lazy">
            <small>sheep</small>
          </div>
          <div class="flag-card">
            <img src="./images/flags/usa.png" alt="Flag of the United States" class="flag-img">
            <span class="flag-country">the United States</span><span class="flag-nat">American</span>
            <img src="./images/p3-l5/statue-of-liberty.jpg" alt="Statue of Liberty" class="landmark-img" loading="lazy">
            <small>Statue of Liberty</small>
          </div>
          <div class="flag-card">
            <img src="./images/flags/canada.png" alt="Flag of Canada" class="flag-img">
            <span class="flag-country">Canada</span><span class="flag-nat">Canadian</span>
            <img src="./images/p3-l5/maple-leaf.jpg" alt="Maple leaf" class="landmark-img" loading="lazy">
            <small>maple leaf</small>
          </div>
          <div class="flag-card">
            <img src="./images/flags/india.png" alt="Flag of India" class="flag-img">
            <span class="flag-country">India</span><span class="flag-nat">Indian</span>
            <img src="./images/p3-l5/taj-mahal.jpg" alt="Taj Mahal" class="landmark-img" loading="lazy">
            <small>Taj Mahal</small>
          </div>
          <div class="flag-card">
            <img src="./images/flags/uk.png" alt="Flag of the United Kingdom" class="flag-img">
            <span class="flag-country">the United Kingdom</span><span class="flag-nat">British</span>
            <img src="./images/p3-l5/london-eye.jpg" alt="London Eye" class="landmark-img" loading="lazy">
            <small>London Eye</small>
          </div>
          <div class="flag-card">
            <img src="./images/flags/nigeria.png" alt="Flag of Nigeria" class="flag-img">
            <span class="flag-country">Nigeria</span><span class="flag-nat">Nigerian</span>
            <img src="./images/p3-l5/zuma-rock.jpg" alt="Zuma Rock" class="landmark-img" loading="lazy">
            <small>Zuma Rock</small>
          </div>
          <div class="flag-card">
            <img src="./images/flags/south-africa.png" alt="Flag of South Africa" class="flag-img">
            <span class="flag-country">South Africa</span><span class="flag-nat">South African</span>
            <img src="./images/p3-l5/springbok.jpg" alt="Springbok" class="landmark-img" loading="lazy">
            <small>springbok</small>
          </div>
        </div>
      `
    },
    {
      id: "3.5.2",
      type: "practice",
      labelEn: "3.5.2 Practice",
      icons: ["write"],
      instructionEn: "Look at the pictures above. Where are they? Write sentences.",
      instructionTet: "Haree ba imajen sira iha leten. Sira iha ne’ebé? Hakerek fraze sira.",
      questions: [
        { beforeBlank: "The kangaroo is in ", afterBlank: ".", inputType: "text", answer: "Australia", placeholder: "country", ariaLabel: "Q1" },
        {
          blanks: [
            { before: "The ", inputType: "text", answer: "Statue", placeholder: "word", short: true, ariaLabel: "Q2a" },
            { before: " ", inputType: "text", answer: "of", placeholder: "word", short: true, ariaLabel: "Q2b" },
            { before: " ", inputType: "text", answer: "Liberty", placeholder: "word", short: true, ariaLabel: "Q2c" },
            { before: " is ", inputType: "text", answer: "in", placeholder: "in", short: true, ariaLabel: "Q2d", after: " the United States." }
          ]
        },
        {
          blanks: [
            { before: "The ", inputType: "text", answer: "springbok", placeholder: "animal", short: true, ariaLabel: "Q3a" },
            { before: " ", inputType: "text", answer: "is", placeholder: "is", short: true, ariaLabel: "Q3b" },
            { before: " ", inputType: "text", answer: "in", placeholder: "in", short: true, ariaLabel: "Q3c", after: " South Africa." }
          ]
        },
        {
          blanks: [
            { before: "The Taj Mahal ", inputType: "text", answer: "is", placeholder: "is", short: true, ariaLabel: "Q4a" },
            { before: " ", inputType: "text", answer: "in", placeholder: "in", short: true, ariaLabel: "Q4b" },
            { before: " ", inputType: "text", answer: "India", placeholder: "country", short: true, ariaLabel: "Q4c", after: "." }
          ]
        },
        {
          blanks: [
            { before: "The maple leaf ", inputType: "text", answer: "is", placeholder: "is", short: true, ariaLabel: "Q5a" },
            { before: " ", inputType: "text", answer: "in", placeholder: "in", short: true, ariaLabel: "Q5b" },
            { before: " ", inputType: "text", answer: "Canada", placeholder: "country", short: true, ariaLabel: "Q5c", after: "." }
          ]
        }
      ]
    },
    {
      id: "3.5.3",
      type: "dialogue",
      labelEn: "3.5.3 Speaking",
      icons: ["speak"],
      instructionEn: "Stand up and talk to 3 other students. Practice the dialogue.",
      instructionTet: "Hamriik no ko’alia ho estudante seluk na’in-3. Pratika diálogu ne’e.",
      lines: [
        { speaker: "A", en: "Where do you want to go?" },
        { speaker: "B", en: "I want to go to the United States. I want to see the Statue of Liberty. And you?" },
        { speaker: "A", en: "I want to go to Australia. I want to see the kangaroos." }
      ]
    },
    {
      id: "3.5.4",
      type: "your-turn",
      labelEn: "3.5.4 Writing",
      icons: ["write"],
      instructionEn: "Write about where you want to go.",
      instructionTet: "Hakerek kona-ba fatin ne’ebé ó hakarak bá.",
      lines: [
        { role: "My trip:", html: `I want to go to <input type="text" class="blank-input blank-input--inline" placeholder="country" aria-label="Country">. I want to see <input type="text" class="blank-input" placeholder="place / thing / animal" aria-label="Thing to see">.` }
      ]
    }
  ]
};
