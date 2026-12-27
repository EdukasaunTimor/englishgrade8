window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["3-13"] = {
  period: 3,
  lesson: 13,
  code: "P3 L13",
  pages: "148–149",
  titleEn: "The Heart of the Story",
  titleTet: "Istória nia Fuan",
  offlineAssets: [
    "./lessons/p3/l13.js",
    "./images/p3-l13/onion.png",
    "./images/p3-l13/character-house.jpg",
    "./images/p2-l17/zelia-carlos-dog.jpg",
    "./images/vowels/olive-sock.png",
    "./images/vowels/green-tea.png",
    "./images/vowels/black-cat.png"
  ],
  sections: [
    {
      id: "3.13.1",
      type: "custom-html",
      labelEn: "3.13.1 Speaking",
      icons: ["speak", "write"],
      instructionEn: "Look at the onion. It has an outside and an inside. Copy the definitions in your notebook, then discuss the picture with a partner.",
      instructionTet: "Haree ba liis bombai. Ida-ne’e iha parte li’ur no laran. Kopia definisaun iha kadernu, tuirmai diskute ho kolega.",
      bodyHtml: `
        <div class="split-grid" style="align-items:center;margin-bottom:16px;">
          <figure style="margin:0;text-align:center;">
            <img src="./images/p3-l13/onion.png" alt="Cross-section of an onion showing outside (topic) and inside (theme)" loading="lazy" style="max-width:260px;margin:0 auto;">
            <figcaption style="margin-top:6px;font-size:0.9rem;">Outside: <strong>topic</strong> (the object or action) · Inside: <strong>theme</strong> (the message)</figcaption>
          </figure>
          <div class="info-callout-box" style="margin:0;">
            <p style="margin:0 0 8px;">
              <img src="./images/vowels/olive-sock.png" class="vowel-dot-img" alt="" style="vertical-align:middle;margin-right:6px;">
              <strong>topic:</strong> the object<sup>1</sup> or action of a picture or story
            </p>
            <p style="margin:0;">
              <img src="./images/vowels/green-tea.png" class="vowel-dot-img" alt="" style="vertical-align:middle;margin-right:6px;">
              <strong>theme:</strong> the message<sup>2</sup> of a picture or story
            </p>
          </div>
        </div>
        <div class="split-grid" style="align-items:center;">
          <figure class="photo-frame">
            <img src="./images/p2-l17/zelia-carlos-dog.jpg" alt="Donna and Marco with their dog Rex" loading="lazy">
          </figure>
          <div class="reading-prose-card">
            <p><em>“This is Rex! He’s Donna and Marco’s dog. He protects them, and they love him very much.”</em></p>
            <p><strong>Q:</strong> What is the topic (object) of the picture?<br><strong>A:</strong> The topic of the picture is …</p>
            <p style="margin-bottom:0;"><strong>Q:</strong> What is the theme (message)?<br><strong>A:</strong> The theme is …</p>
          </div>
        </div>
        <ul class="lesson-footnotes">
          <li><strong>1</strong> object : <em>sujeitu</em></li>
          <li><strong>2</strong> message : <em>mensajen, lia-menon</em></li>
        </ul>
      `
    },
    {
      id: "3.13.2",
      type: "custom-html",
      labelEn: "3.13.2 Vocabulary",
      icons: ["write", "draw"],
      instructionEn: "The Character House — Copy the definition and the diagram.",
      instructionTet: "Uma Personajen nian — Kopia definisaun no diagrama ne’e.",
      bodyHtml: `
        <div class="info-callout-box" style="text-align:center;margin-bottom:14px;">
          <img src="./images/vowels/black-cat.png" class="vowel-dot-img" alt="" style="vertical-align:middle;margin-right:6px;">
          <strong>character:</strong> a person in a story
        </div>
        <div class="split-grid" style="align-items:center;">
          <figure class="photo-frame">
            <img src="./images/p3-l13/character-house.jpg" alt="The Character House model: actions, traits, and motivation" loading="lazy">
          </figure>
          <div class="reading-prose-card">
            <p>To discuss characters, we look at three layers of a person in a story:</p>
            <p><strong>actions:</strong> what the character does (ex., “He shares his bread.”)</p>
            <p><strong>traits:</strong> adjectives to describe the character (ex., “generous”, “brave”)</p>
            <p style="margin-bottom:0;"><strong>motivation:</strong> the reason for the action (ex., “He wants to help his friend.”)</p>
          </div>
        </div>
      `
    },
    {
      id: "3.13.3",
      type: "practice",
      labelEn: "3.13.3 Practice",
      icons: ["write"],
      instructionEn: "Match the positive word with its negative opposite.",
      instructionTet: "Kombina liafuan pozitivu ho nia kontráriu negativu.",
      wordBank: ["rude", "mean", "selfish", "messy", "lazy"],
      questions: [
        { beforeBlank: "hardworking ↔ ", afterBlank: "", inputType: "tap-chip", answer: "lazy", ariaLabel: "Opposite of hardworking" },
        { beforeBlank: "polite ↔ ", afterBlank: "", inputType: "tap-chip", answer: "rude", ariaLabel: "Opposite of polite" },
        { beforeBlank: "generous ↔ ", afterBlank: "", inputType: "tap-chip", answer: "selfish", ariaLabel: "Opposite of generous" },
        { beforeBlank: "kind ↔ ", afterBlank: "", inputType: "tap-chip", answer: "mean", ariaLabel: "Opposite of kind" },
        { beforeBlank: "neat ↔ ", afterBlank: "", inputType: "tap-chip", answer: "messy", ariaLabel: "Opposite of neat" }
      ]
    },
    {
      id: "3.13.4",
      type: "your-turn",
      labelEn: "3.13.4 Your turn!",
      icons: ["speak"],
      cardTitleEn: "My character traits",
      instructionEn: "Tell your partner about yourself!",
      instructionTet: "Konta ba ó-nia kolega kona-ba ó-nia an!",
      lines: [
        { role: "Good days:", html: `On good days, I am <input type="text" class="blank-input blank-input--inline" placeholder="trait 1" aria-label="Good trait 1">, <input type="text" class="blank-input blank-input--inline" placeholder="trait 2" aria-label="Good trait 2">, and <input type="text" class="blank-input blank-input--inline" placeholder="trait 3" aria-label="Good trait 3">.` },
        { role: "Bad days:", html: `On bad days, I am <input type="text" class="blank-input blank-input--inline" placeholder="trait 1" aria-label="Bad trait 1">, <input type="text" class="blank-input blank-input--inline" placeholder="trait 2" aria-label="Bad trait 2">, and <input type="text" class="blank-input blank-input--inline" placeholder="trait 3" aria-label="Bad trait 3">.` }
      ]
    }
  ]
};
