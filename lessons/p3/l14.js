window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["3-14"] = {
  period: 3,
  lesson: 14,
  code: "P3 L14",
  pages: "150–153",
  titleEn: "Story: Sister Ant and Brother Grasshopper",
  titleTet: "Istória: Mana Nehek no Maun Gafañotu",
  offlineAssets: [
    "./lessons/p3/l14.js",
    "./images/p3-l14/panel-01.jpg",
    "./images/p3-l14/panel-02.jpg",
    "./images/p3-l14/panel-03.jpg",
    "./images/p3-l14/panel-04.jpg",
    "./images/p3-l14/panel-05.jpg",
    "./images/p3-l14/panel-06.jpg",
    "./images/p3-l14/panel-07.jpg",
    "./images/p3-l14/panel-08.jpg",
    "./audio/K8-03-14-01_Reading.mp3"
  ],
  sections: [
    {
      id: "3.14.1",
      type: "custom-html",
      labelEn: "3.14.1 Reading",
      icons: ["read", "listen"],
      instructionEn: "Look at the pictures. What do you see? Read and listen to the story.",
      instructionTet: "Haree ba imajen sira. Saida mak ó haree? Lee no rona istória ne’e.",
      audio: {
        id: "K8-03-14-01",
        title: "3.14.1 — Reading: Sister Ant and Brother Grasshopper",
        file: "./audio/K8-03-14-01_Reading.mp3"
      },
      bodyHtml: `
        <div class="story-banner">Sister Ant and Brother Grasshopper</div>
        <div class="story-comic-grid">
          <figure class="story-panel">
            <img src="./images/p3-l14/panel-01.jpg" alt="Sister Ant carrying a big piece of corn in the hot sun" loading="lazy">
            <figcaption>One day, in the hot sun, Sister Ant is working very hard. She is carrying a big piece of corn on her back. She walks slowly to her house.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p3-l14/panel-02.jpg" alt="Brother Grasshopper playing his guitar under a banana tree" loading="lazy">
            <figcaption>Brother Grasshopper is sitting under a banana tree. He is playing his guitar and singing. He looks at Sister Ant and laughs.</figcaption>
          </figure>
          <figure class="story-panel story-panel--wide">
            <img src="./images/p3-l14/panel-03.jpg" alt="Brother Grasshopper and Sister Ant talking in the dry season" loading="lazy">
            <figcaption>“Why are you working so hard?” asks the grasshopper. “The sun is shining! Come and sing with me.” “No,” says the ant. “I am collecting food for the wet season. You should work, too.” The grasshopper laughs again. “The rain is far away. I want to relax.”</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p3-l14/panel-04.jpg" alt="Heavy rain and wind during the wet season" loading="lazy">
            <figcaption>Soon, the weather changes, and the wet season arrives. It rains every day, and the wind is strong.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p3-l14/panel-05.jpg" alt="Brother Grasshopper shivering, cold and hungry in the rain" loading="lazy">
            <figcaption>Brother Grasshopper is very cold and hungry. He has no corn. He has no rice.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p3-l14/panel-06.jpg" alt="Brother Grasshopper knocking on Sister Ant's closed door" loading="lazy">
            <figcaption>He goes to Sister Ant’s house and knocks on the door. “Please, Sister Ant,” he says. “Give me some food. I am hungry.”</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p3-l14/panel-07.jpg" alt="Sister Ant opening her warm door" loading="lazy">
            <figcaption>Sister Ant opens the door. She is warm and has plenty of corn. She looks at the grasshopper. “I worked hard in the dry season,” she says. “You only played your guitar.”</figcaption>
          </figure>
          <figure class="story-panel story-panel--wide">
            <img src="./images/p3-l14/panel-08.jpg" alt="Sister Ant generously sharing her corn with Brother Grasshopper inside her home" loading="lazy">
            <figcaption>But Sister Ant is kind and generous. She gives some corn to the grasshopper. “Thank you,” says the grasshopper. “Next year, I will not be lazy. I will be hardworking like you.”</figcaption>
          </figure>
        </div>
      `
    },
    {
      id: "3.14.2",
      type: "custom-html",
      labelEn: "3.14.2 Vocabulary",
      icons: ["write"],
      instructionEn: "Write new words from the story. Use the Word List to help.",
      instructionTet: "Hakerek liafuan foun hosi istória. Uza Lista Liafuan atu ajuda ó.",
      bodyHtml: `
        <div class="notebook-example-card">
          <div class="notebook-example-title">New words from “Sister Ant and Brother Grasshopper”</div>
          <p>ant : nehek</p>
          <p>grasshopper : gafañotu</p>
        </div>
        <button type="button" class="reference-callout reference-callout--link" data-open-resource="word-list-en-tet" style="margin:14px auto 0;">
          <div class="file-folder-badge" aria-hidden="true">
            <div class="file-folder-label">Word List</div>
          </div>
          <div class="reference-text">
            <span class="reference-en">Open Word List: English → Tetun →</span>
            <span class="reference-tet">Loke Lista Liafuan</span>
          </div>
        </button>
      `
    },
    {
      id: "3.14.3-1",
      type: "practice",
      labelEn: "3.14.3 Practice — Part I",
      icons: ["read", "write"],
      cardTitleEn: "Character Traits",
      instructionEn: "Who is it? Tap “Sister Ant” or “Brother Grasshopper”.",
      instructionTet: "Sé mak ne’e? Hili “Sister Ant” ka “Brother Grasshopper”.",
      wordBank: ["Sister Ant", "Brother Grasshopper"],
      reusableChips: true,
      questions: [
        { beforeBlank: "", afterBlank: " is hardworking.", inputType: "tap-chip", answer: "Sister Ant", ariaLabel: "Trait 1" },
        { beforeBlank: "", afterBlank: " is lazy.", inputType: "tap-chip", answer: "Brother Grasshopper", ariaLabel: "Trait 2" },
        { beforeBlank: "", afterBlank: " is generous.", inputType: "tap-chip", answer: "Sister Ant", ariaLabel: "Trait 3" },
        { beforeBlank: "", afterBlank: " is hungry.", inputType: "tap-chip", answer: "Brother Grasshopper", ariaLabel: "Trait 4" },
        { beforeBlank: "", afterBlank: " is smart.", inputType: "tap-chip", answer: "Sister Ant", ariaLabel: "Trait 5" }
      ]
    },
    {
      id: "3.14.3-2",
      type: "practice",
      mode: "choice",
      labelEn: "3.14.3 Practice — Part II",
      icons: ["write"],
      cardTitleEn: "Topic and Theme",
      instructionEn: "Choose the correct answer.",
      instructionTet: "Hili resposta ne’ebé loos.",
      questions: [
        {
          prompt: "1. What is the TOPIC of this story?",
          answer: "B",
          options: [
            { letter: "A.", value: "A", en: "How to play the guitar." },
            { letter: "B.", value: "B", en: "An ant and a grasshopper preparing for the rain." }
          ]
        },
        {
          prompt: "2. What is the THEME of this story?",
          answer: "A",
          options: [
            { letter: "A.", value: "A", en: "Always prepare for the future." },
            { letter: "B.", value: "B", en: "Corn is delicious." }
          ]
        }
      ]
    },
    {
      id: "3.14.3-3",
      type: "practice",
      labelEn: "3.14.3 Practice — Part III",
      icons: ["write"],
      instructionEn: "Match the word to its definition.",
      instructionTet: "Kombina liafuan ho nia definisaun.",
      wordBank: [
        "to move something from one place to another",
        "the time of year when it rains a lot",
        "not willing to work or use energy",
        "to gather things together"
      ],
      questions: [
        { beforeBlank: "wet season → ", afterBlank: "", inputType: "tap-chip", answer: "the time of year when it rains a lot", ariaLabel: "wet season" },
        { beforeBlank: "collect → ", afterBlank: "", inputType: "tap-chip", answer: "to gather things together", ariaLabel: "collect" },
        { beforeBlank: "carry → ", afterBlank: "", inputType: "tap-chip", answer: "to move something from one place to another", ariaLabel: "carry" },
        { beforeBlank: "lazy → ", afterBlank: "", inputType: "tap-chip", answer: "not willing to work or use energy", ariaLabel: "lazy" }
      ]
    }
  ]
};
