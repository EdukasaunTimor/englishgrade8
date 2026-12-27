window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-6"] = {
  period: 1,
  lesson: 6,
  code: "P1 L6",
  pages: "12–13",
  titleEn: "My Notebook",
  titleTet: "Ha’u-nia Kadernu",
  offlineAssets: [
    "./lessons/p1/l06.js",
    "./images/p1-l6/mind-map-tree.png",
    "./images/p1-l6/notebook-mindmap.jpg",
    "./images/vowels/white-tie.png",
    "./images/vowels/black-cat.png",
    "./images/vowels/red-pepper.png",
    "./images/vowels/green-tea.png",
    "./images/vowels/auburn-dog.png"
  ],
  sections: [
    {
      id: "1.6.1",
      type: "practice",
      mode: "choice",
      labelEn: "1.6.1 Vocabulary",
      questionBanner: {
        en: "What is a mind map?",
        tet: "Saida mak “mapa kakutak”?"
      },
      icons: ["read", "write"],
      instructionEnHtml: "<strong>Read</strong> the exercise and choose an answer. <strong>Write</strong> your answer in your notebook.",
      instructionTetHtml: "<strong>Lee</strong> ezersísiu ne’e no hili resposta ida. Hafoin hakerek ó-nia resposta iha kadernu.",
      cardTitleEn: "A mind map is…",
      cardTitleTet: "Mapa kakutak mak…",
      questions: [
        {
          anyValid: true,
          options: [
            { letter: "a.", value: "a", en: "a spider web for ideas.", tet: "labadain-uma ba ideia sira." },
            { letter: "b.", value: "b", en: "a creative map of thoughts.", tet: "mapa kriativu kona-ba hanoin sira." },
            { letter: "c.", value: "c", en: "a tree that organizes information.", tet: "ai-hun ne’ebé organiza informasaun." },
            { letter: "d.", value: "d", en: "other:", tet: "seluk:", hasInput: true },
            { letter: "e.", value: "e", en: "all of the above.", tet: "hotu iha leten." }
          ]
        }
      ],
      illustration: {
        src: "./images/p1-l6/mind-map-tree.png",
        alt: "Tree-shaped mind map showing branches such as writing, note taking, ideation, management, and analysis."
      }
    },
    {
      id: "1.6.2",
      type: "your-turn",
      labelEn: "1.6.2 Your turn!",
      questionBanner: {
        en: "What do you write in your notebook?",
        tet: "Saida mak ó hakerek iha ó-nia kadernu?"
      },
      preNoteEn: "Work with a <strong>partner</strong>.",
      preNoteTet: "Serbisu iha <strong>pár</strong>.",
      icons: ["draw"],
      instructionEnHtml: "<strong>Draw</strong> a mind map. Look at Lesson 5 and add your own ideas!",
      instructionTetHtml: "<strong>Dezeña</strong> mapa kakutak. Haree iha Lisaun 5 no hatama imi-nia <strong>ideia!</strong>",
      mindMapImage: {
        src: "./images/p1-l6/notebook-mindmap.jpg",
        alt: "Mind map template with center box reading 'In my notebook, I write... / Iha kadernu, ha’u hakerek...' and six blank bubbles."
      },
      closingNoteEn: "<strong>Share</strong> your ideas with your teacher and other students.",
      closingNoteTet: "<strong>Fahe</strong> imi-nia ideia sira ho manorin no estudante sira seluk."
    },
    {
      id: "1.6.3",
      type: "vocab-list",
      labelEn: "1.6.3 Vocabulary",
      icons: ["write"],
      instructionEnHtml: "<strong>Always</strong> write new vocabulary in your notebook!",
      instructionTetHtml: "Hakerek <strong>nafatin</strong> vokabuláriu foun iha kadernu!",
      items: [
        { vowels: ["white-tie", "black-cat"], en: "mind map", tet: "mapa kakutak" },
        { vowels: ["red-pepper"], en: "share", tet: "fahe" },
        { vowels: ["green-tea"], en: "idea", tet: "ideia" },
        { vowels: ["auburn-dog"], en: "always", tet: "nafatin" }
      ]
    }
  ]
};
