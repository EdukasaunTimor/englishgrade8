window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-9"] = {
  period: 2,
  lesson: 9,
  code: "P2 L9",
  pages: "80–81",
  titleEn: "What’s it for?",
  titleTet: "Ne’e hodi halo saida?",
  offlineAssets: [
    "./lessons/p2/l09.js",
    "./images/p2-l9/classroom-objects.jpg",
    "./images/p2-l9/mystery-gadget.jpg",
    "./images/p2-l9/fantastical-object.jpg"
  ],
  sections: [
    {
      id: "2.9.1",
      type: "your-turn",
      labelEn: "2.9.1 Your turn!",
      icons: ["speak"],
      instructionEn: "Practice with a partner. Point to an object and ask what it is.",
      instructionTet: "Pratika ho kolega. Hatudu ba sasán ida no husu saida mak ne’e.",
      photo: {
        src: "./images/p2-l9/classroom-objects.jpg",
        alt: "Classroom objects: pen, scissors, book, chair, and broom."
      },
      lines: [
        { role: "Q:", text: "What is it?" },
        { role: "A:", html: `It’s (a / an) <input type="text" class="blank-input blank-input--inline" placeholder="object" aria-label="Object name">.` }
      ]
    },
    {
      id: "2.9.2",
      type: "custom-html",
      labelEn: "2.9.2 Language focus",
      icons: ["write", "speak"],
      instructionEn: "Copy the table. Then practice with a partner. Point to an object above and ask about its use.",
      instructionTet: "Kopia tabela ne’e. Tuirmai pratika ho kolega. Hatudu ba sasán iha leten no husu nia uzu.",
      bodyHtml: `
        <div class="lang-focus-card" style="margin-bottom:16px;">
          <h3 class="lang-focus-heading">Questions about use</h3>
          <p class="lang-focus-sub">Pergunta kona-ba uzu</p>
          <table class="lf-table">
            <tbody>
              <tr>
                <td><strong>What’s it for?</strong><br><em>Ne’e hodi halo saida?</em></td>
                <td><strong>It’s for (verb + ing).</strong><br><em>Ne’e hodi … .</em></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="info-callout-box" style="text-align:center;">
          <p style="margin:0 0 8px;">Use these verbs: <strong>writing · reading · sitting · cutting · cleaning</strong></p>
          <p style="margin:0;"><strong>Q:</strong> What’s it for? &nbsp;&nbsp; <strong>A:</strong> It’s for reading.</p>
        </div>
        <ul class="lesson-footnotes">
          <li><strong>1</strong> above : <em>iha leten</em></li>
        </ul>
      `
    },
    {
      id: "2.9.3",
      type: "custom-html",
      labelEn: "2.9.3 Your turn!",
      icons: ["speak"],
      instructionEn: "Discuss with your partner, then share your thoughts with the class.",
      instructionTet: "Diskute ho ó-nia kolega, tuirmai fahe ó-nia hanoin ho klase.",
      bodyHtml: `
        <div class="question-bubble-banner" style="max-width:520px;">
          <span class="question-bubble-en">Q: What’s it for? &nbsp;·&nbsp; A: I think it’s for _______.</span>
          <span class="question-bubble-tet">think : hanoin</span>
        </div>
        <div class="story-comic-grid" style="margin-top:14px;">
          <figure class="story-panel">
            <img src="./images/p2-l9/mystery-gadget.jpg" alt="Old-fashioned mechanical apple peeler gadget" loading="lazy">
            <figcaption><strong>Object 1</strong> — What do you think it’s for?</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l9/fantastical-object.jpg" alt="Imaginative fantastical invention object" loading="lazy">
            <figcaption><strong>Object 2</strong> — What do you think it’s for?</figcaption>
          </figure>
        </div>
        <button type="button" class="reference-callout reference-callout--link" data-open-resource="word-list-en-tet" style="margin:18px auto 0;">
          <div class="file-folder-badge" aria-hidden="true">
            <div class="file-folder-label">Word List</div>
          </div>
          <div class="reference-text">
            <span class="reference-en">Use the “Word List / Lista Liafuan” to help you! →</span>
            <span class="reference-tet">Uza Lista Liafuan atu ajuda ó!</span>
          </div>
        </button>
      `
    }
  ]
};
