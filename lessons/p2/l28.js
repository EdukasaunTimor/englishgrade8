window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-28"] = {
  period: 2,
  lesson: 28,
  code: "P2 L28",
  pages: "118–119",
  titleEn: "Review 4: Survival Words",
  titleTet: "Revizaun 4: Liafuan Sobrevivénsia nian",
  offlineAssets: [
    "./lessons/p2/l28.js",
    "./images/p2-l28/panel-01.jpg",
    "./images/p2-l28/panel-02.jpg",
    "./images/p2-l28/panel-03.jpg",
    "./images/p2-l28/panel-04.jpg",
    "./images/p2-l28/panel-05.jpg",
    "./images/p2-l28/panel-06.jpg",
    "./images/p2-l28/panel-07.jpg"
  ],
  sections: [
    {
      id: "2.28.1",
      type: "custom-html",
      labelEn: "2.28.1 Reading",
      icons: ["read"],
      instructionEn: "Read the story. Use the Word List to learn new words.",
      instructionTet: "Lee istória ne’e. Uza Lista Liafuan atu aprende liafuan foun.",
      bodyHtml: `
        <div class="story-banner">Three Survivors, One Team</div>
        <div class="story-comic-grid">
          <figure class="story-panel">
            <img src="./images/p2-l28/panel-01.jpg" alt="Small plane crashing near a deserted tropical island" loading="lazy">
            <figcaption>A small plane crashes in the ocean.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l28/panel-02.jpg" alt="Beto, Lucia, and Cassiano swimming safely to the beach" loading="lazy">
            <figcaption>Three survivors—Beto, Lucia, and Cassiano—swim to a beach. They are safe, but they have nothing. They must work as one team to stay alive.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l28/panel-03.jpg" alt="Beto cutting long palm leaves with his sharp knife" loading="lazy">
            <figcaption>Beto is a creative chef. He says, “I have a big, sharp knife.” He cuts long palm leaves.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l28/panel-04.jpg" alt="Cassiano building a small shelter on the sand" loading="lazy">
            <figcaption>Cassiano is a strong construction worker. He says, “We need a shelter to stay dry.” He builds a small house on the sand.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l28/panel-05.jpg" alt="Lucia purifying brown stream water with a water filter" loading="lazy">
            <figcaption>Lucia is a smart nurse. She says, “I have a small water filter.” She purifies the brown water from a stream. Now, the water is clean.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l28/panel-06.jpg" alt="The three survivors finding red berries in the forest" loading="lazy">
            <figcaption>In the afternoon, they look for food in the green forest and find red berries.</figcaption>
          </figure>
          <figure class="story-panel story-panel--wide">
            <img src="./images/p2-l28/panel-07.jpg" alt="Beto, Lucia, and Cassiano celebrating together by their shelter" loading="lazy">
            <figcaption>Now, the survivors have a safe shelter, fresh food, and clean water. They are a great team!</figcaption>
          </figure>
        </div>
        <button type="button" class="reference-callout reference-callout--link" data-open-resource="word-list-en-tet" style="margin:16px auto 0;">
          <div class="file-folder-badge" aria-hidden="true">
            <div class="file-folder-label">Word List</div>
          </div>
          <div class="reference-text">
            <span class="reference-en">Open Word List to check new survival words →</span>
            <span class="reference-tet">Loke Lista Liafuan atu buka liafuan foun</span>
          </div>
        </button>
      `
    },
    {
      id: "2.28.2",
      type: "your-turn",
      labelEn: "2.28.2 Drawing",
      icons: ["draw", "write"],
      instructionEn: "Draw and label three things from the story in your notebook (e.g. airplane, knife, shelter, water filter, berries).",
      instructionTet: "Dezeña no hakerek naran ba sasán tolu hosi istória iha kadernu."
    },
    {
      id: "2.28.3",
      type: "practice",
      labelEn: "2.28.3 Practice",
      icons: ["write"],
      instructionEn: "Write the correct adjective with the noun.",
      instructionTet: "Hakerek adjetivu ne’ebé loos ho substantivu.",
      wordBank: ["great", "clean", "sharp", "strong", "small", "red"],
      questions: [
        { beforeBlank: "a ", afterBlank: " plane", inputType: "tap-chip", answer: "small", ariaLabel: "Q1" },
        { beforeBlank: "a ", afterBlank: " knife", inputType: "tap-chip", answer: "sharp", ariaLabel: "Q2" },
        { beforeBlank: "a ", afterBlank: " worker", inputType: "tap-chip", answer: "strong", ariaLabel: "Q3" },
        { beforeBlank: "", afterBlank: " water", inputType: "tap-chip", answer: "clean", ariaLabel: "Q4" },
        { beforeBlank: "", afterBlank: " berries", inputType: "tap-chip", answer: "red", ariaLabel: "Q5" },
        { beforeBlank: "a ", afterBlank: " team", inputType: "tap-chip", answer: "great", ariaLabel: "Q6" }
      ]
    }
  ]
};
