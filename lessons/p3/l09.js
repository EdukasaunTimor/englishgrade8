window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["3-9"] = {
  period: 3,
  lesson: 9,
  code: "P3 L9",
  pages: "142–143",
  titleEn: "The Healthy Language Lab",
  titleTet: "Laboratóriu Lian Saudavel",
  offlineAssets: [
    "./lessons/p3/l09.js",
    "./images/p3-l9/brain-link.jpg",
    "./images/p3-l9/mind-map-colorful.jpg",
    "./images/p3-l9/healthy-plate.jpg"
  ],
  sections: [
    {
      id: "3.9.1",
      type: "custom-html",
      labelEn: "3.9.1 Speaking",
      icons: ["speak"],
      instructionEn: "Discuss the questions with your teacher and other students.",
      instructionTet: "Diskute pergunta sira ho manorin no estudante seluk.",
      bodyHtml: `
        <div class="split-grid" style="align-items:center;">
          <div class="reading-prose-card">
            <h3 style="margin:0 0 8px;color:var(--brand-navy);">🧠 The Brain Link</h3>
            <p><strong>What are you studying in Science or Health class this week?</strong><br><em>Saida mak imi estuda iha aula Siénsia ka Saúde iha semana ida-ne’e?</em></p>
            <p><strong>Why is English important for science and health?</strong><br><em>Tanbasá mak Inglés importante ba siénsia no saúde?</em></p>
            <p style="margin-bottom:0;"><strong>Today, you’re not just a student. You’re a nutritionist!<sup>1</sup></strong></p>
          </div>
          <figure class="photo-frame">
            <img src="./images/p3-l9/brain-link.jpg" alt="Brain linked with a colorful mind map" loading="lazy">
          </figure>
        </div>
        <ul class="lesson-footnotes">
          <li><strong>1</strong> nutrition / nutritionist : <em>nutrisaun / nutrisionista</em></li>
        </ul>
      `
    },
    {
      id: "3.9.2",
      type: "custom-html",
      labelEn: "3.9.2 Vocabulary",
      icons: ["read"],
      instructionEn: "Read about what different kinds of food give us.",
      instructionTet: "Lee kona-ba saida mak ai-han oioin fó mai ita.",
      bodyHtml: `
        <div class="story-comic-grid" style="max-width:680px;margin:0 auto 16px;">
          <div class="info-callout-box" style="margin:0;"><strong>Grains</strong> (bread, rice, pasta)<br>“Energy for the body.”</div>
          <div class="info-callout-box" style="margin:0;"><strong>Vegetables &amp; Fruits</strong><br>“Vitamins and minerals.”</div>
          <div class="info-callout-box" style="margin:0;"><strong>Protein</strong> (meat, beans) &amp; <strong>Dairy</strong><br>“Strong muscles and bones.”</div>
          <div class="info-callout-box" style="margin:0;"><strong>Fats &amp; Sugars</strong><br>“Eat only a little!”</div>
        </div>
        <figure class="photo-frame" style="max-width:460px;margin:0 auto;">
          <img src="./images/p3-l9/healthy-plate.jpg" alt="Healthy Eating Plate diagram showing balanced food groups" loading="lazy">
        </figure>
      `
    },
    {
      id: "3.9.3",
      type: "custom-html",
      labelEn: "3.9.3 Practice",
      icons: ["draw", "write"],
      instructionEn: "Draw the Healthy Plate diagram in your notebook. Sort each food into the correct food group. Use your Word List to help.",
      instructionTet: "Dezeña diagrama iha kadernu no tau ai-han ida-idak iha seksaun ne’ebé loos.",
      bodyHtml: `
        <div class="sort-exercise">
          <div class="sort-prompt"><strong>Tap a food, then tap its food group:</strong></div>
          <div class="sort-bank">
            <button type="button" class="word-chip sort-chip" data-word="rice" data-cat="grains">rice</button>
            <button type="button" class="word-chip sort-chip" data-word="chicken" data-cat="protein">chicken</button>
            <button type="button" class="word-chip sort-chip" data-word="spinach" data-cat="vegetables">spinach</button>
            <button type="button" class="word-chip sort-chip" data-word="mango" data-cat="fruit">mango</button>
            <button type="button" class="word-chip sort-chip" data-word="avocado" data-cat="fruit|vegetables">avocado</button>
            <button type="button" class="word-chip sort-chip" data-word="oil" data-cat="fats">oil</button>
            <button type="button" class="word-chip sort-chip" data-word="carrot" data-cat="vegetables">carrot</button>
            <button type="button" class="word-chip sort-chip" data-word="bread" data-cat="grains">bread</button>
            <button type="button" class="word-chip sort-chip" data-word="eggs" data-cat="protein">eggs</button>
            <button type="button" class="word-chip sort-chip" data-word="cabbage" data-cat="vegetables">cabbage</button>
            <button type="button" class="word-chip sort-chip" data-word="red beans" data-cat="protein|vegetables">red beans</button>
            <button type="button" class="word-chip sort-chip" data-word="fish" data-cat="protein">fish</button>
            <button type="button" class="word-chip sort-chip" data-word="cake" data-cat="fats">cake</button>
            <button type="button" class="word-chip sort-chip" data-word="milk" data-cat="protein">milk</button>
          </div>
          <div class="sort-buckets sort-buckets--3">
            <div class="sort-bucket sort-bucket--amber" data-bucket="grains" tabindex="0" role="button"><h4 class="sort-bucket-title">Grains</h4><ul class="sort-bucket-list"></ul></div>
            <div class="sort-bucket sort-bucket--green" data-bucket="vegetables" tabindex="0" role="button"><h4 class="sort-bucket-title">Vegetables</h4><ul class="sort-bucket-list"></ul></div>
            <div class="sort-bucket sort-bucket--rose" data-bucket="fruit" tabindex="0" role="button"><h4 class="sort-bucket-title">Fruit</h4><ul class="sort-bucket-list"></ul></div>
            <div class="sort-bucket sort-bucket--neutral" data-bucket="protein" tabindex="0" role="button"><h4 class="sort-bucket-title">Protein &amp; Dairy</h4><ul class="sort-bucket-list"></ul></div>
            <div class="sort-bucket sort-bucket--purple" data-bucket="fats" tabindex="0" role="button"><h4 class="sort-bucket-title">Fats &amp; Sugars</h4><ul class="sort-bucket-list"></ul></div>
          </div>
          <div class="practice-actions">
            <button type="button" class="practice-check-btn sort-check-btn">Check</button>
            <button type="button" class="practice-reset-btn sort-reset-btn">Reset</button>
            <p class="practice-feedback sort-feedback" role="status" aria-live="polite"></p>
          </div>
        </div>
        <button type="button" class="reference-callout reference-callout--link" data-open-resource="word-list-en-tet" style="margin:16px auto 0;">
          <div class="file-folder-badge" aria-hidden="true">
            <div class="file-folder-label">Word List</div>
          </div>
          <div class="reference-text">
            <span class="reference-en">Open Word List for food translations →</span>
            <span class="reference-tet">Loke Lista Liafuan ba ai-han sira</span>
          </div>
        </button>
      `
    },
    {
      id: "3.9.4",
      type: "your-turn",
      labelEn: "3.9.4 Writing",
      icons: ["write"],
      instructionEn: "Why are different foods important? Write three sentences.",
      instructionTet: "Tanbasá mak ai-han oioin importante? Hakerek fraze tolu.",
      lines: [
        { role: "1.", html: `Grains are important because they <input type="text" class="blank-input" placeholder="give us energy" aria-label="Sentence 1">.` },
        { role: "2.", html: `<input type="text" class="blank-input" placeholder="Vegetables and fruits are important because..." aria-label="Sentence 2">` },
        { role: "3.", html: `<input type="text" class="blank-input" placeholder="Protein and dairy are important because..." aria-label="Sentence 3">` }
      ]
    }
  ]
};
