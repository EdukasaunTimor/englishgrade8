window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["3-18"] = {
  period: 3,
  lesson: 18,
  code: "P3 L18",
  pages: "160–161",
  titleEn: "The Visual Translator",
  titleTet: "Tradutór Vizuál",
  offlineAssets: [
    "./lessons/p3/l18.js",
    "./images/p3-l18/local-market.jpg",
    "./images/p3-l18/story-mountain.jpg"
  ],
  sections: [
    {
      id: "3.18.1",
      type: "your-turn",
      labelEn: "3.18.1 Speaking",
      icons: ["speak"],
      instructionEn: "Tell your partner what you see in English. Take turns!",
      instructionTet: "Hatete ba ó-nia kolega saida mak ó haree iha Inglés. Troka malu!",
      photo: {
        src: "./images/p3-l18/local-market.jpg",
        alt: "Vibrant local market scene in Timor-Leste with vegetables, fruit, tais, and shoppers."
      },
      lines: [
        { role: "Observe:", html: `I see a / an <input type="text" class="blank-input blank-input--inline" placeholder="thing in the market" aria-label="Thing observed">.` }
      ]
    },
    {
      id: "3.18.2",
      type: "vocab-table",
      tableType: "bilingual-phrases",
      labelEn: "3.18.2 Vocabulary",
      icons: ["write"],
      instructionEn: "Copy the definition and phrases. (interpret : guess about meaning / si’ik kona-ba signifikadu)",
      instructionTet: "Kopia definisaun no fraze sira.",
      cardTitleEn: "Phrases for Interpreting Images",
      cardTitleTet: "interpret : si’ik kona-ba signifikadu",
      rows: [
        { en: "In my opinion, the message is…", tet: "Tuir ha’u-nia opiniaun, mensajen mak…" },
        { en: "This image represents…", tet: "Imajen ida-ne’e reprezenta…" },
        { en: "The colors make me feel…", tet: "Kór sira-ne’e halo ha’u sente…" },
        { en: "I think…", tet: "Ha’u hanoin…" }
      ]
    },
    {
      id: "3.18.3",
      type: "custom-html",
      labelEn: "3.18.3 Your turn!",
      icons: ["speak", "write"],
      instructionEn: "Discuss one of the images with your partner. Write your ideas (use phrases from 3.18.2).",
      instructionTet: "Diskute imajen ida ho ó-nia kolega. Hakerek ó-nia ideia sira.",
      bodyHtml: `
        <figure class="photo-frame" style="max-width:620px;margin:0 auto 16px;">
          <img src="./images/p3-l18/story-mountain.jpg" alt="Story Mountain visual diagram illustration" loading="lazy">
        </figure>
        <div class="dialogue-card" style="max-width:580px;margin:0 auto;">
          <ul class="dialogue-lines">
            <li class="dialogue-line dialogue-line--named">
              <span class="speaker-role">📸 Observe:</span>
              <div class="line-text">“I see <input type="text" class="blank-input blank-input--inline" placeholder="..." aria-label="Observe">”</div>
            </li>
            <li class="dialogue-line dialogue-line--named">
              <span class="speaker-role">🧠 Interpret:</span>
              <div class="line-text">“I think <input type="text" class="blank-input blank-input--inline" placeholder="..." aria-label="Interpret">”</div>
            </li>
            <li class="dialogue-line dialogue-line--named">
              <span class="speaker-role">🤔 Wonder:</span>
              <div class="line-text">“I want to know <input type="text" class="blank-input blank-input--inline" placeholder="..." aria-label="Wonder">”</div>
            </li>
          </ul>
        </div>
      `
    }
  ]
};
