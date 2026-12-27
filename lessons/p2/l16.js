window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-16"] = {
  period: 2,
  lesson: 16,
  code: "P2 L16",
  pages: "94–95",
  titleEn: "My Name, Your Name",
  titleTet: "Ha’u-nia Naran, Ó-nia Naran",
  offlineAssets: [
    "./lessons/p2/l16.js",
    "./images/p2-l16/panel-01.jpg",
    "./images/p2-l16/panel-02.jpg",
    "./images/p2-l16/panel-03.jpg",
    "./images/p2-l16/panel-04.jpg",
    "./images/p2-l16/panel-05.jpg",
    "./images/vowels/white-tie.png",
    "./images/vowels/orange-door.png",
    "./images/vowels/olive-sock.png",
    "./images/vowels/red-pepper.png",
    "./audio/K8-02-16-01_Reading.mp3",
    "./audio/K8-02-16-02_Language-Focus.mp3"
  ],
  sections: [
    {
      id: "2.16.1",
      type: "custom-html",
      labelEn: "2.16.1 Reading",
      icons: ["read", "listen"],
      instructionEn: "Read and listen.",
      instructionTet: "Lee no rona.",
      audio: {
        id: "K8-02-16-01",
        title: "2.16.1 — Reading: Ana and Her Friends at School",
        file: "./audio/K8-02-16-01_Reading.mp3"
      },
      bodyHtml: `
        <div class="story-banner">Ana and Her Friends at School</div>
        <div class="story-comic-grid">
          <figure class="story-panel">
            <img src="./images/p2-l16/panel-01.jpg" alt="Ana smiling and introducing herself" loading="lazy">
            <figcaption>Hello, <strong>my</strong> name is Ana. I’m a student from Suai. I’m in grade 8.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l16/panel-02.jpg" alt="Ana walking to school with Carlos and Zelia" loading="lazy">
            <figcaption>I walk to school in the morning with <strong>my</strong> friends. <strong>Their</strong> names are Carlos and Zelia.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l16/panel-03.jpg" alt="Students outside their school" loading="lazy">
            <figcaption>This is <strong>our</strong> school…</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l16/panel-04.jpg" alt="Classroom with many desks and chairs" loading="lazy">
            <figcaption>…and this is <strong>our</strong> classroom! There are many<sup>1</sup> desks and chairs.</figcaption>
          </figure>
          <figure class="story-panel story-panel--wide">
            <img src="./images/p2-l16/panel-05.jpg" alt="Ana and her friend at their desk asking What's your name?" loading="lazy">
            <figcaption>This is <strong>my</strong> desk. I share it with a friend.<br><em>“What’s <strong>your</strong> name? Where are you from?”</em></figcaption>
          </figure>
        </div>
        <ul class="lesson-footnotes">
          <li><strong>1</strong> many : <em>barak</em> — There are many : <em>Iha barak</em></li>
        </ul>
      `
    },
    {
      id: "2.16.2",
      type: "language-focus",
      labelEn: "2.16.2 Language focus",
      icons: ["listen", "repeat"],
      instructionEn: "Listen and repeat.",
      instructionTet: "Rona no repete.",
      audio: {
        id: "K8-02-16-02",
        title: "2.16.2 — Language Focus",
        file: "./audio/K8-02-16-02_Language-Focus.mp3"
      },
      pronounCards: [
        { word: "my", slug: "white-tie", caption: "my name" },
        { word: "your", slug: "orange-door", caption: "your name" },
        { word: "our", slug: "olive-sock", caption: "our school" },
        { word: "their", slug: "red-pepper", caption: "their names" }
      ]
    },
    {
      id: "2.16.2b",
      type: "practice",
      labelEn: "2.16.2 Possessive adjectives",
      icons: ["write"],
      instructionEn: "Complete the table in your notebook.",
      instructionTet: "Kompleta tabela ne’e iha kadernu.",
      wordBank: ["ha’u-nia", "your", "our", "sira-nia"],
      questions: [
        { beforeBlank: "my → ", afterBlank: "", inputType: "tap-chip", answer: "ha’u-nia", ariaLabel: "my in Tetun" },
        { beforeBlank: "", afterBlank: " → ó-nia / imi-nia / Ita-Boot nia / Ita-Boot sira nia", inputType: "tap-chip", answer: "your", ariaLabel: "your in English" },
        { beforeBlank: "", afterBlank: " → ita-nia / ami-nia", inputType: "tap-chip", answer: "our", ariaLabel: "our in English" },
        { beforeBlank: "their → ", afterBlank: "", inputType: "tap-chip", answer: "sira-nia", ariaLabel: "their in Tetun" }
      ]
    }
  ]
};
