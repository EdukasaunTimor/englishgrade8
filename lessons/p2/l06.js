window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-6"] = {
  period: 2,
  lesson: 6,
  code: "P2 L6",
  pages: "74–75",
  titleEn: "One Pen, Two Pens",
  titleTet: "Lapizeira Ida, Lapizeira Rua",
  offlineAssets: [
    "./lessons/p2/l06.js",
    "./images/p2-l6/looking-in-backpacks.jpg",
    "./images/p2-l1/pen.jpg",
    "./images/p2-l1/pencil.jpg",
    "./images/p1-l4/backpack.jpg",
    "./images/p1-l4/book.jpg",
    "./audio/K8-02-06-01_Dialogue.mp3",
    "./audio/K8-02-06-04_Practice.mp3"
  ],
  sections: [
    {
      id: "2.6.1",
      type: "dialogue",
      labelEn: "2.6.1 Dialogue",
      icons: ["read", "listen"],
      instructionEn: "Read and listen.",
      instructionTet: "Lee no rona.",
      audio: {
        id: "K8-02-06-01",
        title: "2.6.1 — Dialogue",
        file: "./audio/K8-02-06-01_Dialogue.mp3"
      },
      lines: [
        { speaker: "A", en: "Hi, Malik! What’s in your bag?" },
        { speaker: "B", enHtml: "Hi, Dona! I have school supplies<sup>1</sup> in my bag." },
        { speaker: "A", enHtml: "Me, too! How many<sup>2</sup> pens and pencils do you have?" },
        { speaker: "B", en: "I have one pen and two pencils. And you?" },
        { speaker: "A", en: "I have two pens and three pencils." }
      ],
      footnotes: [
        "<strong>1</strong> school supplies : <em>sasán eskola nian</em>",
        "<strong>2</strong> how many : <em>hira</em>"
      ],
      photo: {
        src: "./images/p2-l6/looking-in-backpacks.jpg",
        alt: "Dona and Malik looking through their school supplies in their backpacks."
      }
    },
    {
      id: "2.6.2",
      type: "practice",
      labelEn: "2.6.2 Practice",
      icons: ["write"],
      instructionEn: "Fill in the words from the dialogue.",
      instructionTet: "Enxe liafuan sira hosi diálogu.",
      questions: [
        {
          promptEn: "What does Dona have in her bag?",
          blanks: [
            { before: "She has ", inputType: "text", answer: "two|2", placeholder: "number", short: true, ariaLabel: "Dona pens number" },
            { before: " ", inputType: "text", answer: "pens", placeholder: "item", short: true, ariaLabel: "Dona pens" },
            { before: " and ", inputType: "text", answer: "three|3", placeholder: "number", short: true, ariaLabel: "Dona pencils number" },
            { before: " ", inputType: "text", answer: "pencils", placeholder: "item", short: true, ariaLabel: "Dona pencils", after: "." }
          ]
        },
        {
          promptEn: "What does Malik have in his bag?",
          blanks: [
            { before: "He has ", inputType: "text", answer: "one|1", placeholder: "number", short: true, ariaLabel: "Malik pen number" },
            { before: " ", inputType: "text", answer: "pen", placeholder: "item", short: true, ariaLabel: "Malik pen" },
            { before: " and ", inputType: "text", answer: "two|2", placeholder: "number", short: true, ariaLabel: "Malik pencils number" },
            { before: " ", inputType: "text", answer: "pencils", placeholder: "item", short: true, ariaLabel: "Malik pencils", after: "." }
          ]
        },
        {
          promptEn: "How many total pens do Dona and Malik have?",
          blanks: [
            { before: "They have ", inputType: "text", answer: "three|3", placeholder: "number", short: true, ariaLabel: "Total pens", after: " pens." }
          ]
        },
        {
          promptEn: "How many total pencils do they have?",
          blanks: [
            { before: "They ", inputType: "text", answer: "have", placeholder: "verb", short: true, ariaLabel: "Q4 verb" },
            { before: " ", inputType: "text", answer: "five|5", placeholder: "number", short: true, ariaLabel: "Total pencils" },
            { before: " ", inputType: "text", answer: "pencils", placeholder: "item", short: true, ariaLabel: "Q4 item", after: "." }
          ]
        }
      ]
    },
    {
      id: "2.6.3",
      type: "custom-html",
      labelEn: "2.6.3 Language focus",
      icons: ["write"],
      instructionEn: "Look at the end of the words. What is different? Fill in the blank.",
      instructionTet: "Haree ba liafuan nia rohan. Saida mak diferente? Enxe mamuk.",
      bodyHtml: `
        <div class="vocab-card" style="margin-bottom:16px;">
          <div class="vocab-grid vocab-grid--cutout">
            <div class="vocab-grid-item">
              <img src="./images/p2-l1/pen.jpg" alt="one pen" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en">one pen</span>
            </div>
            <div class="vocab-grid-item">
              <div style="display:flex;gap:4px;justify-content:center;">
                <img src="./images/p2-l1/pen.jpg" alt="two pens" style="width:48px;height:68px;object-fit:contain;" loading="lazy">
                <img src="./images/p2-l1/pen.jpg" alt="" style="width:48px;height:68px;object-fit:contain;" loading="lazy">
              </div>
              <span class="vocab-grid-en">two pen<strong>s</strong></span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p2-l1/pencil.jpg" alt="one pencil" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en">one pencil</span>
            </div>
            <div class="vocab-grid-item">
              <div style="display:flex;gap:4px;justify-content:center;">
                <img src="./images/p2-l1/pencil.jpg" alt="two pencils" style="width:48px;height:68px;object-fit:contain;" loading="lazy">
                <img src="./images/p2-l1/pencil.jpg" alt="" style="width:48px;height:68px;object-fit:contain;" loading="lazy">
              </div>
              <span class="vocab-grid-en">two pencil<strong>s</strong></span>
            </div>
          </div>
        </div>
        <div class="info-callout-box" style="text-align:center;">
          <strong>Plural form (regular)</strong><br>
          singular: 1 thing &nbsp;·&nbsp; plural: 2+ things<br>
          Add the letter “<strong>s</strong>” to make the plural form.
        </div>
      `
    },
    {
      id: "2.6.4",
      type: "practice",
      labelEn: "2.6.4 Practice",
      icons: ["write"],
      instructionEn: "Write the correct singular or plural form of the word.",
      instructionTet: "Hakerek forma singulár ka plurál ne’ebé loos.",
      questions: [
        { num: 1, thumb: "./images/p2-l1/pen.jpg", beforeBlank: "(1) ", afterBlank: "", inputType: "text", answer: "one pen|1 pen", placeholder: "one pen", ariaLabel: "1 pen" },
        { num: 2, thumb: "./images/p2-l1/pen.jpg", beforeBlank: "(2) ", afterBlank: "", inputType: "text", answer: "two pens|2 pens", placeholder: "two ...", ariaLabel: "2 pens" },
        { num: 3, thumb: "./images/p2-l1/pencil.jpg", beforeBlank: "(1) ", afterBlank: "", inputType: "text", answer: "one pencil|1 pencil", placeholder: "one ...", ariaLabel: "1 pencil" },
        { num: 4, thumb: "./images/p1-l4/backpack.jpg", beforeBlank: "(1) ", afterBlank: "", inputType: "text", answer: "one bag|1 bag|one backpack|1 backpack", placeholder: "one ...", ariaLabel: "1 bag" },
        { num: 5, thumb: "./images/p1-l4/backpack.jpg", beforeBlank: "(2) ", afterBlank: "", inputType: "text", answer: "two bags|2 bags|two backpacks|2 backpacks", placeholder: "two ...", ariaLabel: "2 bags" },
        { num: 6, thumb: "./images/p1-l4/book.jpg", beforeBlank: "(2) ", afterBlank: "", inputType: "text", answer: "two books|2 books", placeholder: "two ...", ariaLabel: "2 books" }
      ],
      audioAfter: {
        id: "K8-02-06-04",
        title: "2.6.4 — Practice",
        file: "./audio/K8-02-06-04_Practice.mp3",
        noteEn: "Listen and check your answers.",
        noteTet: "Rona no verifika resposta."
      }
    }
  ]
};
