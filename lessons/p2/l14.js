window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-14"] = {
  period: 2,
  lesson: 14,
  code: "P2 L14",
  pages: "90–91",
  titleEn: "My Daily Routine",
  titleTet: "Ha’u-nia Rotina Loron-loron",
  offlineAssets: [
    "./lessons/p2/l14.js",
    "./images/p2-l14/panel-01.jpg",
    "./images/p2-l14/panel-02.jpg",
    "./images/p2-l14/panel-03.jpg",
    "./images/p2-l14/panel-04.jpg",
    "./images/p2-l14/panel-05.jpg",
    "./images/p2-l14/panel-06.jpg",
    "./images/p2-l14/panel-07.jpg",
    "./images/p2-l14/panel-08.jpg",
    "./images/p2-l14/panel-09.jpg",
    "./images/p2-l14/panel-10.jpg",
    "./images/p2-l14/panel-11.jpg",
    "./images/p2-l14/panel-12.jpg",
    "./images/p2-l14/i-eat.jpg",
    "./images/vowels/red-pepper.png",
    "./images/vowels/orange-door.png",
    "./images/vowels/gray-day.png",
    "./images/vowels/white-tie.png",
    "./images/vowels/black-cat.png",
    "./audio/K8-02-14-01_Reading.mp3",
    "./audio/K8-02-14-02_Vocabulary.mp3",
    "./audio/K8-02-14-03_Listen-and-Repeat.mp3"
  ],
  sections: [
    {
      id: "2.14.1",
      type: "custom-html",
      labelEn: "2.14.1 Reading",
      icons: ["read", "listen"],
      instructionEn: "Read and listen.",
      instructionTet: "Lee no rona.",
      audio: {
        id: "K8-02-14-01",
        title: "2.14.1 — Reading: My Day",
        file: "./audio/K8-02-14-01_Reading.mp3"
      },
      bodyHtml: `
        <div class="story-banner">My Day</div>
        <div class="story-comic-grid">
          <figure class="story-panel">
            <img src="./images/p2-l14/panel-01.jpg" alt="Abrão introducing himself from Viqueque" loading="lazy">
            <figcaption>Hello, I’m Abrão. I’m from Viqueque.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l14/panel-02.jpg" alt="Abrão waking up at 6 o'clock" loading="lazy">
            <figcaption>Every morning I wake up at 6 o’clock.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l14/panel-03.jpg" alt="Abrão cleaning his room" loading="lazy">
            <figcaption>First, I clean my room…</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l14/panel-04.jpg" alt="Abrão brushing his teeth" loading="lazy">
            <figcaption>…and then I brush my teeth.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l14/panel-05.jpg" alt="Abrão feeding the animals" loading="lazy">
            <figcaption>Next, I feed the animals.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l14/panel-06.jpg" alt="Abrão eating breakfast at 7 a.m." loading="lazy">
            <figcaption>Then, I eat breakfast at 7 a.m.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l14/panel-07.jpg" alt="Abrão walking to school at 7:30" loading="lazy">
            <figcaption>At 7:30 I walk to school.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l14/panel-08.jpg" alt="Students starting class at 8 a.m." loading="lazy">
            <figcaption>At 8 a.m. we start class.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l14/panel-09.jpg" alt="Students walking home at 12 o'clock" loading="lazy">
            <figcaption>At 12 o’clock we go home.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l14/panel-10.jpg" alt="Eating lunch at 1 p.m." loading="lazy">
            <figcaption>I eat lunch at 1 p.m.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l14/panel-11.jpg" alt="Eating dinner at 8 p.m." loading="lazy">
            <figcaption>…and dinner at 8 p.m.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l14/panel-12.jpg" alt="Going to sleep at 10 p.m." loading="lazy">
            <figcaption>Finally, every night I go to sleep at 10 p.m.</figcaption>
          </figure>
        </div>
      `
    },
    {
      id: "2.14.2",
      type: "vocab-list",
      labelEn: "2.14.2 Vocabulary",
      icons: ["listen", "repeat", "write"],
      instructionEn: "Listen and repeat. Then copy in your notebook.",
      instructionTet: "Rona no repete. Tuirmai kopia iha kadernu.",
      audio: {
        id: "K8-02-14-02",
        title: "2.14.2 — Vocabulary",
        file: "./audio/K8-02-14-02_Vocabulary.mp3"
      },
      items: [
        { vowels: ["red-pepper"], en: "every", tet: "ida-idak" },
        { vowels: ["orange-door"], en: "every morning", tet: "dadeer-dadeer" },
        { vowels: ["gray-day"], en: "every day", tet: "loron-loron" },
        { vowels: ["white-tie"], en: "every night", tet: "kalan-kalan" },
        { vowels: ["black-cat"], en: "at 6 o’clock", tet: "tuku 6" }
      ]
    },
    {
      id: "2.14.3",
      type: "vocab-grid",
      labelEn: "2.14.3 Vocabulary",
      icons: ["listen", "repeat"],
      instructionEn: "Listen and repeat. Don’t copy!",
      instructionTet: "Rona no repete. Keta kopia!",
      audio: {
        id: "K8-02-14-03",
        title: "2.14.3 — Vocabulary: Everyday activities",
        file: "./audio/K8-02-14-03_Listen-and-Repeat.mp3"
      },
      cardTitleEn: "Everyday activities",
      cardTitleTet: "Atividade loron-loron",
      imageStyle: "square",
      items: [
        { img: "./images/p2-l14/panel-02.jpg", enPlain: "wake up" },
        { img: "./images/p2-l14/panel-03.jpg", enPlain: "clean my room" },
        { img: "./images/p2-l14/panel-04.jpg", enPlain: "brush my teeth" },
        { img: "./images/p2-l14/panel-05.jpg", enPlain: "feed the animals" },
        { img: "./images/p2-l14/panel-07.jpg", enPlain: "walk to school" },
        { img: "./images/p2-l14/panel-08.jpg", enPlain: "start class" },
        { img: "./images/p2-l14/panel-09.jpg", enPlain: "go home" },
        { img: "./images/p2-l14/i-eat.jpg", enPlain: "eat" },
        { img: "./images/p2-l14/panel-06.jpg", enPlain: "breakfast" },
        { img: "./images/p2-l14/panel-10.jpg", enPlain: "lunch" },
        { img: "./images/p2-l14/panel-11.jpg", enPlain: "dinner" },
        { img: "./images/p2-l14/panel-12.jpg", enPlain: "go to sleep" }
      ]
    },
    {
      id: "2.14.3b",
      type: "practice",
      labelEn: "2.14.3 Translate the words",
      icons: ["write"],
      instructionEn: "Translate the words.",
      instructionTet: "Tradús liafuan sira.",
      questions: [
        { beforeBlank: "wake up : ", afterBlank: "", inputType: "text", answer: "hadeer", placeholder: "Tetun", ariaLabel: "1. wake up" },
        { beforeBlank: "", afterBlank: " : hamoos ha’u-nia kuartu", inputType: "text", answer: "clean my room", placeholder: "English", ariaLabel: "2. clean my room" },
        { beforeBlank: "brush my teeth : ", afterBlank: "", inputType: "text", answer: "kose nehan|kose ha’u-nia nehan|kose ha'u-nia nehan|kose (ha’u-nia) nehan", placeholder: "Tetun", ariaLabel: "3. brush my teeth" },
        { beforeBlank: "", afterBlank: " : fó-han animál", inputType: "text", answer: "feed the animals", placeholder: "English", ariaLabel: "4. feed the animals" },
        { beforeBlank: "walk to school : ", afterBlank: "", inputType: "text", answer: "la’o ba eskola|la'o ba eskola|lao ba eskola", placeholder: "Tetun", ariaLabel: "5. walk to school" },
        { beforeBlank: "", afterBlank: " : hahú aula", inputType: "text", answer: "start class", placeholder: "English", ariaLabel: "6. start class" },
        { beforeBlank: "", afterBlank: " : fila ba uma", inputType: "text", answer: "go home", placeholder: "English", ariaLabel: "7. go home" },
        { beforeBlank: "eat : ", afterBlank: "", inputType: "text", answer: "han", placeholder: "Tetun", ariaLabel: "8. eat" },
        { beforeBlank: "", afterBlank: " : matabixu", inputType: "text", answer: "breakfast", placeholder: "English", ariaLabel: "9. breakfast" },
        { beforeBlank: "lunch : ", afterBlank: "", inputType: "text", answer: "han-meiudia|han meiudia", placeholder: "Tetun", ariaLabel: "10. lunch" },
        { beforeBlank: "dinner : ", afterBlank: "", inputType: "text", answer: "han-kalan|han kalan", placeholder: "Tetun", ariaLabel: "11. dinner" },
        { beforeBlank: "", afterBlank: " : bá toba", inputType: "text", answer: "go to sleep", placeholder: "English", ariaLabel: "12. go to sleep" }
      ]
    },
    {
      id: "2.14.4",
      type: "your-turn",
      labelEn: "2.14.4 Your turn!",
      icons: ["speak"],
      instructionEn: "Practice with a partner.",
      instructionTet: "Pratika ho kolega.",
      lines: [
        { speaker: "A", beforeBlank: "What time do you ", afterBlank: "?", ariaLabel: "Action" },
        { speaker: "B", html: `I <input type="text" class="blank-input blank-input--inline" placeholder="wake up" aria-label="Action"> at <input type="text" class="blank-input blank-input--inline" placeholder="6 a.m." aria-label="Time">.` }
      ]
    }
  ]
};
