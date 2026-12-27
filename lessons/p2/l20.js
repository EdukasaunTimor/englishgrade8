window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-20"] = {
  period: 2,
  lesson: 20,
  code: "P2 L20",
  pages: "102–103",
  titleEn: "My Body",
  titleTet: "Ha’u-nia Isin-lolon",
  offlineAssets: [
    "./lessons/p2/l20.js",
    "./images/p2-l20/body-parts.jpg",
    "./images/p2-l20/tall-short.jpg",
    "./images/p2-l20/long-short-hair.jpg",
    "./images/p2-l20/dark-light-hair.jpg",
    "./images/p2-l20/old-young.jpg",
    "./images/p2-l20/fast-slow.jpg",
    "./images/p2-l20/touch-noses.jpg",
    "./images/vowels/red-pepper.png",
    "./images/vowels/green-tea.png",
    "./images/vowels/olive-sock.png",
    "./images/vowels/black-cat.png",
    "./images/vowels/white-tie.png",
    "./images/vowels/rose-boat.png",
    "./images/vowels/brown-cow.png",
    "./images/vowels/wooden-hook.png",
    "./images/vowels/orange-door.png",
    "./images/vowels/auburn-dog.png",
    "./images/vowels/cup-of-mustard.png",
    "./audio/K8-02-20-01_Vocabulary.mp3",
    "./audio/K8-02-20-03_Vocabulary.mp3"
  ],
  sections: [
    {
      id: "2.20.1",
      type: "custom-html",
      labelEn: "2.20.1 Vocabulary",
      icons: ["listen", "repeat", "draw"],
      instructionEn: "Listen and repeat. Draw the picture.",
      instructionTet: "Rona no repete. Dezeña imajen ne’e.",
      audio: {
        id: "K8-02-20-01",
        title: "2.20.1 — Vocabulary: Body parts",
        file: "./audio/K8-02-20-01_Vocabulary.mp3"
      },
      bodyHtml: `
        <div class="vocab-card">
          <h3 class="vocab-card-title">Body parts<sup>1</sup></h3>
          <div class="split-grid" style="align-items:center;">
            <figure style="margin:0;text-align:center;">
              <img src="./images/p2-l20/body-parts.jpg" alt="Labeled stick figure showing body parts" loading="lazy" style="max-width:280px;margin:0 auto;border-radius:10px;">
            </figure>
            <div class="vocab-list-grid vocab-list-grid--2col">
              <div class="vocab-list-row"><img src="./images/vowels/red-pepper.png" class="vowel-dot-img" alt=""><strong>head</strong></div>
              <div class="vocab-list-row"><img src="./images/vowels/white-tie.png" class="vowel-dot-img" alt=""><strong>eye</strong></div>
              <div class="vocab-list-row"><img src="./images/vowels/red-pepper.png" class="vowel-dot-img" alt=""><strong>hair</strong></div>
              <div class="vocab-list-row"><img src="./images/vowels/rose-boat.png" class="vowel-dot-img" alt=""><strong>nose</strong></div>
              <div class="vocab-list-row"><img src="./images/vowels/green-tea.png" class="vowel-dot-img" alt=""><strong>ear</strong></div>
              <div class="vocab-list-row"><img src="./images/vowels/brown-cow.png" class="vowel-dot-img" alt=""><strong>mouth</strong></div>
              <div class="vocab-list-row"><img src="./images/vowels/olive-sock.png" class="vowel-dot-img" alt=""><strong>arm</strong></div>
              <div class="vocab-list-row"><img src="./images/vowels/red-pepper.png" class="vowel-dot-img" alt=""><strong>neck</strong></div>
              <div class="vocab-list-row"><img src="./images/vowels/black-cat.png" class="vowel-dot-img" alt=""><strong>hand</strong></div>
              <div class="vocab-list-row"><img src="./images/vowels/red-pepper.png" class="vowel-dot-img" alt=""><strong>leg</strong></div>
              <div class="vocab-list-row"><img src="./images/vowels/green-tea.png" class="vowel-dot-img" alt=""><strong>finger</strong></div>
              <div class="vocab-list-row"><img src="./images/vowels/wooden-hook.png" class="vowel-dot-img" alt=""><strong>foot</strong></div>
            </div>
          </div>
          <ul class="lesson-footnotes">
            <li><strong>1</strong> body : <em>isin-lolon</em></li>
          </ul>
        </div>
      `
    },
    {
      id: "2.20.2",
      type: "game",
      labelEn: "2.20.2 Game",
      gameTitle: "Teacher Says",
      introEnHtml: "Play “Teacher Says”. <strong>Teacher says, “Touch your nose!”</strong>",
      introTetHtml: "Halimar “Teacher Says”. Manorin dehan, “Kona ó-nia inus!”",
      photo: {
        src: "./images/p2-l20/touch-noses.jpg",
        alt: "Students playing Teacher Says and touching their noses."
      }
    },
    {
      id: "2.20.3",
      type: "vocab-grid",
      labelEn: "2.20.3 Vocabulary",
      icons: ["listen", "repeat", "draw"],
      instructionEn: "Listen and repeat. Draw and label the pictures.",
      instructionTet: "Rona no repete. Dezeña no hakerek naran ba imajen sira.",
      audio: {
        id: "K8-02-20-03",
        title: "2.20.3 — Vocabulary: Describe people",
        file: "./audio/K8-02-20-03_Vocabulary.mp3"
      },
      cardTitleEn: "Describe people",
      cardTitleTet: "describe : deskreve",
      imageStyle: "square",
      items: [
        { img: "./images/p2-l20/tall-short.jpg", vowels: ["orange-door", "auburn-dog"], enHtml: "<strong>short / tall</strong><br>He’s short. He’s tall." },
        { img: "./images/p2-l20/long-short-hair.jpg", vowels: ["auburn-dog", "orange-door"], enHtml: "<strong>long / short</strong><br>She has long hair. He has short hair." },
        { img: "./images/p2-l20/dark-light-hair.jpg", vowels: ["white-tie", "olive-sock"], enHtml: "<strong>light / dark</strong><br>He has light hair. She has dark hair." },
        { img: "./images/p2-l20/old-young.jpg", vowels: ["rose-boat", "cup-of-mustard"], enHtml: "<strong>old / young</strong><br>She’s old. He’s young." },
        { img: "./images/p2-l20/fast-slow.jpg", vowels: ["black-cat", "rose-boat"], enHtml: "<strong>fast / slow</strong><br>She’s fast. He’s slow." }
      ]
    },
    {
      id: "2.20.4",
      type: "your-turn",
      labelEn: "2.20.4 Writing",
      icons: ["write"],
      instructionEn: "Write 3 sentences to describe you!",
      instructionTet: "Hakerek fraze 3 atu deskreve ó-nia an!",
      lines: [
        { role: "1.", html: `I’m <input type="text" class="blank-input" placeholder="e.g. young and tall" aria-label="Sentence 1">.` },
        { role: "2.", html: `I have <input type="text" class="blank-input" placeholder="e.g. short dark hair" aria-label="Sentence 2">.` },
        { role: "3.", html: `I <input type="text" class="blank-input" placeholder="your sentence" aria-label="Sentence 3">.` }
      ]
    }
  ]
};
