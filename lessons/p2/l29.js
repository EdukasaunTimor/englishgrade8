window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-29"] = {
  period: 2,
  lesson: 29,
  code: "P2 L29",
  pages: "120–121",
  titleEn: "Review 5: Family and Possession",
  titleTet: "Revizaun 5: Família no Posesaun",
  offlineAssets: [
    "./lessons/p2/l29.js",
    "./images/p2-l29/family-field.jpg",
    "./images/vowels/white-tie.png",
    "./images/vowels/orange-door.png",
    "./images/vowels/olive-sock.png",
    "./images/vowels/red-pepper.png",
    "./images/vowels/purple-shirt.png",
    "./images/vowels/silver-pin.png"
  ],
  sections: [
    {
      id: "2.29.1",
      type: "custom-html",
      labelEn: "2.29.1 Drawing",
      icons: ["read", "draw"],
      instructionEn: "Read Audio Transcript 2.18.1 about Marco’s family. Draw Marco’s family tree. Include the names and relationships: mother, father, brother, and sister.",
      instructionTet: "Lee Testu Audio 2.18.1 kona-ba Marco nia família. Dezeña Marco nia ai-hun família.",
      bodyHtml: `
        <figure class="photo-frame" style="max-width:540px;margin:0 auto 14px;">
          <img src="./images/p2-l29/family-field.jpg" alt="Timorese family collecting vegetables together in a field" loading="lazy">
        </figure>
        <button type="button" class="reference-callout reference-callout--link" data-open-resource="audio-transcripts" data-transcript-code="2.18.1" style="margin:0 auto 16px;">
          <div class="file-folder-badge" aria-hidden="true">
            <div class="file-folder-label">Transcript</div>
          </div>
          <div class="reference-text">
            <span class="reference-en">Open Audio Transcript 2.18.1 (Marco’s family) →</span>
            <span class="reference-tet">Loke Testu Audio 2.18.1</span>
          </div>
        </button>
        <div class="family-tree-card">
          <div class="family-tree-level">
            <div class="family-node"><strong>Maria</strong><span>mother</span></div>
            <div class="family-node"><strong>Pedro</strong><span>father</span></div>
          </div>
          <div class="family-tree-connector">↓</div>
          <div class="family-tree-level">
            <div class="family-node"><strong>Marco</strong><span>(speaker)</span></div>
            <div class="family-node"><strong>Carlos</strong><span>brother</span></div>
            <div class="family-node"><strong>Ana</strong><span>sister</span></div>
          </div>
        </div>
      `
    },
    {
      id: "2.29.2",
      type: "custom-html",
      labelEn: "2.29.2 Practice",
      icons: ["read", "speak"],
      instructionEn: "Whose is it? (whose? : sé nian?) Review the table and answer your teacher’s question.",
      instructionTet: "Ne’e sé nian? Halo revizaun ba tabela no hatán ó-nia manorin nia pergunta.",
      bodyHtml: `
        <div class="lang-focus-card" style="margin-bottom:14px;">
          <table class="lf-table">
            <thead>
              <tr><th>Subject</th><th>Possessive adjective</th><th>Examples</th></tr>
            </thead>
            <tbody>
              <tr><td>I</td><td><img src="./images/vowels/white-tie.png" class="vowel-dot-img" alt="" style="vertical-align:middle;margin-right:6px;"><strong>my</strong></td><td>my name</td></tr>
              <tr><td>you</td><td><img src="./images/vowels/orange-door.png" class="vowel-dot-img" alt="" style="vertical-align:middle;margin-right:6px;"><strong>your</strong></td><td>your name</td></tr>
              <tr><td>we</td><td><img src="./images/vowels/olive-sock.png" class="vowel-dot-img" alt="" style="vertical-align:middle;margin-right:6px;"><strong>our</strong></td><td>our names</td></tr>
              <tr><td>they</td><td><img src="./images/vowels/red-pepper.png" class="vowel-dot-img" alt="" style="vertical-align:middle;margin-right:6px;"><strong>their</strong></td><td>their names</td></tr>
              <tr><td>she</td><td><img src="./images/vowels/purple-shirt.png" class="vowel-dot-img" alt="" style="vertical-align:middle;margin-right:6px;"><strong>her</strong></td><td>her name</td></tr>
              <tr><td>he</td><td><img src="./images/vowels/silver-pin.png" class="vowel-dot-img" alt="" style="vertical-align:middle;margin-right:6px;"><strong>his</strong></td><td>his name</td></tr>
              <tr><td>it</td><td><img src="./images/vowels/silver-pin.png" class="vowel-dot-img" alt="" style="vertical-align:middle;margin-right:6px;"><strong>its</strong></td><td>its name</td></tr>
              <tr><td>Ana</td><td><strong>Ana’s</strong></td><td>Ana’s pen</td></tr>
              <tr><td>Mario</td><td><strong>Mario’s</strong></td><td>Mario’s pen</td></tr>
            </tbody>
          </table>
        </div>
        <div class="info-callout-box" style="text-align:center;">
          <strong>Q:</strong> Is this Ana’s book?<br>
          <strong>A:</strong> Yes, it is her book. <em>- or -</em> No, it is Mario’s book.
        </div>
      `
    },
    {
      id: "2.29.3",
      type: "your-turn",
      labelEn: "2.29.3 Writing",
      icons: ["write"],
      instructionEn: "Write 5 sentences about other students. Use this structure: (Name)’s (thing) is (adjective).",
      instructionTet: "Hakerek fraze 5 kona-ba estudante seluk.",
      lines: [
        { role: "1.", text: "Mario’s book is yellow." },
        { role: "2.", text: "Ana’s pen is blue." },
        { role: "3.", html: `<input type="text" class="blank-input" placeholder="(Name)’s (thing) is (adjective)." aria-label="Sentence 3">` },
        { role: "4.", html: `<input type="text" class="blank-input" placeholder="(Name)’s (thing) is (adjective)." aria-label="Sentence 4">` },
        { role: "5.", html: `<input type="text" class="blank-input" placeholder="(Name)’s (thing) is (adjective)." aria-label="Sentence 5">` }
      ]
    }
  ]
};
