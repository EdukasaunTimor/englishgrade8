window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["3-8"] = {
  period: 3,
  lesson: 8,
  code: "P3 L8",
  pages: "140–141",
  titleEn: "The Message Mapper",
  titleTet: "Mapeadór Mensajen nian",
  offlineAssets: [
    "./lessons/p3/l08.js",
    "./images/p3-l8/table-model.jpg",
    "./images/p3-l8/broken-table.jpg",
    "./images/p3-l8/perfect-day.jpg",
    "./images/p3-l8/singapore-rain.jpg",
    "./audio/K8-03-08-03_Practice.mp3",
    "./audio/K8-03-08-04_Practice.mp3"
  ],
  sections: [
    {
      id: "3.8.1",
      type: "your-turn",
      labelEn: "3.8.1 Writing",
      icons: ["write"],
      preNoteEn: "A main idea is like a title. It tells you what is important in one short phrase.",
      preNoteTet: "Ideia prinsipál mak hanesan títulu ida. Ne’e fó-hatene buat ne’ebé importante iha fraze badak ida.",
      instructionEn: "With a partner, write a 5-word “main idea” for the images: 🕔 🍚 🏠",
      instructionTet: "Ho kolega, hakerek “ideia prinsipál” ho liafuan 5 ba imajen: 🕔 🍚 🏠",
      lines: [
        { role: "Main idea:", html: `<input type="text" class="blank-input" placeholder="e.g. Eating dinner at home together" aria-label="Five-word main idea">` }
      ]
    },
    {
      id: "3.8.2",
      type: "custom-html",
      labelEn: "3.8.2 Vocabulary",
      icons: ["write", "draw"],
      instructionEn: "Copy the vocabulary and draw the table diagram.",
      instructionTet: "Kopia vokabuláriu no dezeña diagrama meza ne’e.",
      bodyHtml: `
        <div class="info-callout-box" style="margin-bottom:14px;">
          <p style="margin:0 0 6px;"><strong>main idea:</strong> what the whole text is about<br><em>ideia prinsipál: testu tomak ne’e kona-ba saida</em></p>
          <p style="margin:0;"><strong>details:</strong> information that supports the main idea<br><em>detalle: informasaun ne’ebé suporta ideia prinsipál</em></p>
        </div>
        <div class="story-comic-grid" style="max-width:600px;margin:0 auto;">
          <figure class="story-panel">
            <img src="./images/p3-l8/table-model.jpg" alt="Table diagram with Main Idea as the tabletop and Details as the four legs" loading="lazy">
            <figcaption><strong>main idea</strong> supported by <strong>details</strong></figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p3-l8/broken-table.jpg" alt="Table falling without its legs" loading="lazy">
            <figcaption>Without the legs, the table falls!<br><em>Se laiha ain, meza monu!</em></figcaption>
          </figure>
        </div>
      `
    },
    {
      id: "3.8.3",
      type: "practice",
      labelEn: "3.8.3 Practice",
      icons: ["read", "listen", "write"],
      instructionEn: "Read and listen to the text. What is the main idea? What are the details? Complete the table.",
      instructionTet: "Lee no rona testu ne’e. Saida mak ideia prinsipál no detalle sira?",
      audio: {
        id: "K8-03-08-03",
        title: "3.8.3 — Practice: My Perfect Day",
        file: "./audio/K8-03-08-03_Practice.mp3"
      },
      photo: {
        src: "./images/p3-l8/perfect-day.jpg",
        alt: "Students playing football in a sunny park and enjoying ice cream."
      },
      leadInEn: "“What is my perfect day? I go to the park. The sun is hot. I play football with Sam and eat ice cream. This is my perfect day!”",
      questions: [
        { beforeBlank: "Main idea: ", afterBlank: "", inputType: "text", answer: "My perfect day|What is my perfect day", placeholder: "Main idea", ariaLabel: "3.8.3 Main idea" },
        { beforeBlank: "Detail 1: ", afterBlank: "", inputType: "text", placeholder: "e.g. go to the park", ariaLabel: "3.8.3 Detail 1" },
        { beforeBlank: "Detail 2: ", afterBlank: "", inputType: "text", placeholder: "e.g. play football with Sam", ariaLabel: "3.8.3 Detail 2" },
        { beforeBlank: "Detail 3: ", afterBlank: "", inputType: "text", placeholder: "e.g. eat ice cream", ariaLabel: "3.8.3 Detail 3" }
      ]
    },
    {
      id: "3.8.4",
      type: "practice",
      labelEn: "3.8.4 Practice",
      icons: ["read", "listen", "write"],
      instructionEn: "Read and listen for the main idea and the details. Complete the table.",
      instructionTet: "Lee no rona atu buka ideia prinsipál no detalle sira.",
      audio: {
        id: "K8-03-08-04",
        title: "3.8.4 — Practice: Visiting Singapore",
        file: "./audio/K8-03-08-04_Practice.mp3"
      },
      photo: {
        src: "./images/p3-l8/singapore-rain.jpg",
        alt: "Student holding a yellow umbrella in rainy Singapore outside the ArtScience Museum."
      },
      leadInEn: "“Hi, everyone! I’m finally in Singapore! It’s very rainy today, and I’m using my new yellow umbrella. I visited the ArtScience Museum this morning and saw an interesting film. Later, I’m going to eat stir-fried noodles. I love this city!”",
      questions: [
        { beforeBlank: "Main idea: ", afterBlank: "", inputType: "text", answer: "Visiting Singapore|In Singapore|My trip to Singapore", placeholder: "Main idea", ariaLabel: "3.8.4 Main idea" },
        { beforeBlank: "Detail 1: ", afterBlank: "", inputType: "text", placeholder: "e.g. rainy day, new yellow umbrella", ariaLabel: "3.8.4 Detail 1" },
        { beforeBlank: "Detail 2: ", afterBlank: "", inputType: "text", placeholder: "e.g. visit ArtScience Museum", ariaLabel: "3.8.4 Detail 2" },
        { beforeBlank: "Detail 3: ", afterBlank: "", inputType: "text", placeholder: "e.g. eat stir-fried noodles", ariaLabel: "3.8.4 Detail 3" }
      ]
    }
  ]
};
