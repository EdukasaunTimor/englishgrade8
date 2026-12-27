window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-28"] = {
  period: 1,
  lesson: 28,
  code: "P1 L28",
  pages: "56–57",
  titleEn: "Review 4: Tom is Lost",
  titleTet: "Revizaun 4: Tom Lakon",
  offlineAssets: [
    "./lessons/p1/l28.js",
    "./images/p1-l28/dir-turn-left.png",
    "./images/p1-l28/dir-go-straight.png",
    "./images/p1-l28/dir-turn-right.png",
    "./images/p1-l28/panel-1.jpg",
    "./images/p1-l28/panel-2.jpg",
    "./images/p1-l28/panel-3.jpg",
    "./images/p1-l28/panel-4.jpg",
    "./images/p1-l28/panel-5.jpg",
    "./images/p1-l28/panel-6.jpg",
    "./images/p1-l28/panel-7.jpg",
    "./audio/K8-01-28-02_Reading.mp3"
  ],
  sections: [
    {
      id: "1.28.1",
      type: "practice",
      labelEn: "1.28.1 Vocabulary",
      icons: ["write"],
      instructionEn: "Match the words with the pictures.",
      instructionTet: "Liga liafuan sira ho imajen.",
      wordBankHintEn: "Tap a phrase to match each direction picture:",
      wordBankHintTet: "Buti fraze ida atu liga ho imajen diresaun:",
      wordBank: ["turn right", "turn left", "go straight"],
      questions: [
        { num: 1, thumb: "./images/p1-l28/dir-turn-left.png", beforeBlank: "", inputType: "tap-chip", answer: "turn left", tapPlaceholder: "tap a phrase", ariaLabel: "Direction 1" },
        { num: 2, thumb: "./images/p1-l28/dir-go-straight.png", beforeBlank: "", inputType: "tap-chip", answer: "go straight", tapPlaceholder: "tap a phrase", ariaLabel: "Direction 2" },
        { num: 3, thumb: "./images/p1-l28/dir-turn-right.png", beforeBlank: "", inputType: "tap-chip", answer: "turn right", tapPlaceholder: "tap a phrase", ariaLabel: "Direction 3" }
      ]
    },
    {
      id: "1.28.2",
      type: "custom-html",
      labelEn: "1.28.2 Reading",
      icons: ["read", "listen"],
      instructionEn: "Read and listen to the story.",
      instructionTet: "Lee no rona istória ne’e.",
      audio: {
        id: "K8-01-28-02",
        title: "1.28.2 — Reading: Tom is Lost",
        file: "./audio/K8-01-28-02_Reading.mp3"
      },
      bodyHtml: `
        <div class="story-banner">Tom is Lost</div>
        <div class="story-comic-grid">
          <figure class="story-panel">
            <img src="./images/p1-l28/panel-1.jpg" alt="Tom walking along a sunny road looking thirsty and tired." loading="lazy">
            <figcaption>It is a hot afternoon. Tom is walking.<br>He is thirsty and tired.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p1-l28/panel-2.jpg" alt="Tom looking lost near a street sign while searching for his mother." loading="lazy">
            <figcaption>He wants to find his mother.<br>She is at the market.</figcaption>
          </figure>
          <figure class="story-panel story-panel--wide">
            <img src="./images/p1-l28/panel-3.jpg" alt="Tom asks a Timorese man in a tais for the way to the market." loading="lazy">
            <figcaption>Tom asks a man, “Excuse me. Can you tell me the way to the market?”<br>The man says, “Sure! Listen carefully.”</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p1-l28/panel-4.jpg" alt="The man points down the road past the school." loading="lazy">
            <figcaption>The man points down the road and says, “First, go straight.<br>Next, turn left at the school.”</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p1-l28/panel-5.jpg" alt="A road leading past a church." loading="lazy">
            <figcaption>“Then, walk past the church.<br>Finally, turn right.”</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p1-l28/panel-6.jpg" alt="Tom arrives at a busy outdoor market." loading="lazy">
            <figcaption>Tom follows the directions.<br>He sees the market!</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p1-l28/panel-7.jpg" alt="Tom hugs his mother happily at the market." loading="lazy">
            <figcaption>Tom finds his mom.<br>He is very happy!</figcaption>
          </figure>
        </div>
      `
    },
    {
      id: "1.28.3",
      type: "custom-html",
      labelEn: "1.28.3 Map it!",
      icons: ["read", "draw"],
      instructionEn: "Read the story again. Then draw a map in your notebook.",
      instructionTet: "Lee fali istória. Tuirmai dezeña mapa ida iha kadernu.",
      bodyHtml: `
        <div class="notebook-prompt" style="max-width:560px;margin:0 auto;">
          <div class="instruction-text" style="text-align:center;width:100%;">
            <span class="instruction-en">Draw the school, the church, and the market.<br>Draw arrows<sup>1</sup> to show Tom’s path.<sup>2</sup></span>
          </div>
        </div>
      `
    },
    {
      id: "1.28.4",
      type: "practice",
      labelEn: "1.28.4 Practice",
      icons: ["write"],
      instructionEnHtml: "Write the order of Tom’s journey<sup>3</sup> (1, 2, 3, 4).",
      instructionTetHtml: "Hakerek orden ba Tom nia viajen (1, 2, 3, 4).",
      wordBankHintEn: "Tap a number (1–4) for each step in order:",
      wordBankHintTet: "Buti númeru (1–4) ba pasu ida-idak tuir orden:",
      wordBank: ["1", "2", "3", "4"],
      questions: [
        { beforeBlank: "", afterBlank: " Turn left.", inputType: "tap-chip", answer: "2", tapPlaceholder: "#", ariaLabel: "Order for Turn left" },
        { beforeBlank: "", afterBlank: " Go straight.", inputType: "tap-chip", answer: "1", tapPlaceholder: "#", ariaLabel: "Order for Go straight" },
        { beforeBlank: "", afterBlank: " Turn right.", inputType: "tap-chip", answer: "4", tapPlaceholder: "#", ariaLabel: "Order for Turn right" },
        { beforeBlank: "", afterBlank: " Walk past the church.", inputType: "tap-chip", answer: "3", tapPlaceholder: "#", ariaLabel: "Order for Walk past the church" }
      ],
      leadInEn: "<strong>1</strong> arrow ← ↑ ↓ → : <em>rama-oan</em> · <strong>2</strong> path : <em>dalan</em> · <strong>3</strong> journey : <em>viajen</em>"
    }
  ]
};
