window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-21"] = {
  period: 2,
  lesson: 21,
  code: "P2 L21",
  pages: "104–105",
  titleEn: "Jobs",
  titleTet: "Serbisu sira",
  offlineAssets: [
    "./lessons/p2/l21.js",
    "./images/p2-l21/panel-01.jpg",
    "./images/p2-l21/panel-02.jpg",
    "./images/p2-l21/panel-03.jpg",
    "./images/p2-l21/panel-04.jpg",
    "./images/p2-l21/panel-05.jpg",
    "./images/p2-l21/panel-06.jpg",
    "./images/p2-l21/panel-07.jpg",
    "./images/p2-l21/panel-08.jpg",
    "./images/p2-l21/panel-09.jpg",
    "./audio/K8-02-21-01_Reading.mp3"
  ],
  sections: [
    {
      id: "2.21.1",
      type: "custom-html",
      labelEn: "2.21.1 Reading",
      icons: ["read", "listen"],
      instructionEn: "Read the story.",
      instructionTet: "Lee istória ne’e.",
      audio: {
        id: "K8-02-21-01",
        title: "2.21.1 — Reading: A Busy Day in Town",
        file: "./audio/K8-02-21-01_Reading.mp3"
      },
      bodyHtml: `
        <div class="story-banner">A Busy Day in Town</div>
        <div class="story-comic-grid">
          <figure class="story-panel story-panel--wide">
            <img src="./images/p2-l21/panel-01.jpg" alt="Sun rising over the mountains in a busy Timorese town" loading="lazy">
            <figcaption>Every morning, the sun rises over the mountains. The town is busy!</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l21/panel-02.jpg" alt="Lito the farmer growing corn and coffee in his field" loading="lazy">
            <figcaption>Lito is a <strong>farmer</strong>. He goes to his field to grow corn and coffee.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l21/panel-03.jpg" alt="Lucia the baker making fresh bread near the market" loading="lazy">
            <figcaption>Near the market, Lucia is a <strong>baker</strong>. She makes fresh bread for the families.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l21/panel-04.jpg" alt="Beto the shop assistant selling rice, soap, and pens" loading="lazy">
            <figcaption>Inside the small store, Beto is a <strong>shop assistant</strong>. He sells rice, soap, and pens.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l21/panel-05.jpg" alt="Filomena the teacher helping students learn English at school" loading="lazy">
            <figcaption>At the school, Filomena is a <strong>teacher</strong>. She helps the students learn English.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l21/panel-06.jpg" alt="Cassiano the cleaner making the school tidy" loading="lazy">
            <figcaption>Cassiano is a <strong>cleaner</strong>. He makes the school beautiful and tidy.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l21/panel-07.jpg" alt="Jacinta the nurse helping patients at the clinic" loading="lazy">
            <figcaption>Down the road, Jacinta is a <strong>nurse</strong>. She works at the clinic to help sick people.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l21/panel-08.jpg" alt="Mr. Paulo the construction worker building a wall near the bridge" loading="lazy">
            <figcaption>Near the new bridge, Mr. Paulo is a <strong>construction worker</strong>. He builds a strong wall.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l21/panel-09.jpg" alt="Officer Jose the police officer directing traffic safely" loading="lazy">
            <figcaption>Suddenly, a whistle blows! Officer Jose is a <strong>police officer</strong>. He helps the cars and keeps the town safe.</figcaption>
          </figure>
        </div>
        <p class="partner-note"><span class="partner-note-en">Everyone has a job. Everyone helps our community!</span></p>
      `
    },
    {
      id: "2.21.2",
      type: "practice",
      labelEn: "2.21.2 Practice",
      icons: ["write"],
      instructionEn: "Fill in the blanks.",
      instructionTet: "Enxe mamuk sira.",
      wordBank: ["teacher", "cleaner", "nurse", "farmer", "police officer", "shop assistant"],
      questions: [
        { beforeBlank: "I work in a school, and I help students. I am a ", afterBlank: ".", inputType: "tap-chip", answer: "teacher", ariaLabel: "Job 1" },
        { beforeBlank: "I also work in a school. I make it beautiful and tidy. I am a ", afterBlank: ".", inputType: "tap-chip", answer: "cleaner", ariaLabel: "Job 2" },
        { beforeBlank: "I work at the clinic and help people. I am a ", afterBlank: ".", inputType: "tap-chip", answer: "nurse", ariaLabel: "Job 3" },
        { beforeBlank: "I work outside. I grow corn and coffee. I am a ", afterBlank: ".", inputType: "tap-chip", answer: "farmer", ariaLabel: "Job 4" },
        { beforeBlank: "I wear a uniform and keep the town safe. I am a ", afterBlank: ".", inputType: "tap-chip", answer: "police officer", ariaLabel: "Job 5" },
        { beforeBlank: "I work inside. I sell rice, soap, and pens. I am a ", afterBlank: ".", inputType: "tap-chip", answer: "shop assistant", ariaLabel: "Job 6" }
      ]
    },
    {
      id: "2.21.3",
      type: "custom-html",
      labelEn: "2.21.3 Vocabulary",
      icons: ["write"],
      instructionEn: "Write a list of jobs in English and Tetun. Use the Word List for help. Write as many jobs as you can!",
      instructionTet: "Hakerek lista serbisu sira iha Inglés no Tetun. Uza Lista Liafuan atu ajuda ó.",
      bodyHtml: `
        <div class="notebook-example-card">
          <div class="notebook-example-title">Jobs : Serbisu sira</div>
          <p>farmer : toos-na’in</p>
          <p>baker : …</p>
        </div>
        <button type="button" class="reference-callout reference-callout--link" data-open-resource="word-list-en-tet" style="margin:16px auto 0;">
          <div class="file-folder-badge" aria-hidden="true">
            <div class="file-folder-label">Word List</div>
          </div>
          <div class="reference-text">
            <span class="reference-en">Use the “Word List / Lista Liafuan” to help you! →</span>
            <span class="reference-tet">Uza Lista Liafuan atu buka serbisu sira!</span>
          </div>
        </button>
      `
    }
  ]
};
