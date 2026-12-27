window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-19"] = {
  period: 1,
  lesson: 19,
  code: "P1 L19",
  pages: "38–39",
  titleEn: "How are you feeling?",
  titleTet: "Ó sente oinsá?",
  offlineAssets: [
    "./lessons/p1/l19.js",
    "./images/p1-l19/happy.jpg",
    "./images/p1-l19/angry.jpg",
    "./images/p1-l19/hot.jpg",
    "./images/p1-l19/sick.jpg",
    "./images/p1-l19/cold.jpg",
    "./images/p1-l19/shy.jpg",
    "./images/p1-l19/tired.jpg",
    "./images/p1-l19/hungry.jpg",
    "./images/p1-l19/sad.jpg",
    "./images/p1-l19/charades.jpg",
    "./audio/K8-01-19-02_Practice.mp3"
  ],
  sections: [
    {
      id: "1.19.1",
      type: "your-turn",
      labelEn: "1.19.1 Mind map",
      icons: ["draw"],
      instructionEnHtml: "Draw a mind map. Write all the <strong>feelings</strong> that you know in Tetun! <strong>Then</strong> write English if you know it.",
      instructionTetHtml: "Dezeña mapa kakutak. Hakerek <strong>sentimentu</strong> hotu ne’ebé hatene iha Tetun! <strong>Tuirmai</strong> hakerek Inglés se hatene.",
      mindMapStarter: {
        center: "feelings : sentimentu sira",
        branch: "→ kontente → happy"
      },
      closingNoteEn: "Work as a class. Create one <strong>big</strong> mind map on the chalkboard.",
      closingNoteTet: "Serbisu nu’udar klase. Kria mapa kakutak <strong>boot</strong> ida iha kuadru."
    },
    {
      id: "1.19.2",
      type: "practice",
      labelEn: "1.19.2 Practice",
      icons: ["write"],
      instructionEn: "Match the feelings with the pictures.",
      instructionTet: "Hapár sentimentu sira ho imajen.",
      cardTitleEn: "Feelings",
      cardTitleTet: "Sentimentu sira",
      wordBank: ["happy", "sad", "angry", "sick", "hot", "cold", "hungry", "shy", "tired"],
      wordBankHintEn: "Tap a feeling to match each picture:",
      wordBankHintTet: "Buti sentimentu ida atu hapár ho imajen:",
      questions: [
        { num: 1, thumb: "./images/p1-l19/happy.jpg", thumbFeeling: true, inputType: "tap-chip", answer: "happy", ariaLabel: "Feeling 1" },
        { num: 2, thumb: "./images/p1-l19/angry.jpg", thumbFeeling: true, inputType: "tap-chip", answer: "angry", ariaLabel: "Feeling 2" },
        { num: 3, thumb: "./images/p1-l19/hot.jpg", thumbFeeling: true, inputType: "tap-chip", answer: "hot", ariaLabel: "Feeling 3" },
        { num: 4, thumb: "./images/p1-l19/sick.jpg", thumbFeeling: true, inputType: "tap-chip", answer: "sick", ariaLabel: "Feeling 4" },
        { num: 5, thumb: "./images/p1-l19/cold.jpg", thumbFeeling: true, inputType: "tap-chip", answer: "cold", ariaLabel: "Feeling 5" },
        { num: 6, thumb: "./images/p1-l19/shy.jpg", thumbFeeling: true, inputType: "tap-chip", answer: "shy", ariaLabel: "Feeling 6" },
        { num: 7, thumb: "./images/p1-l19/tired.jpg", thumbFeeling: true, inputType: "tap-chip", answer: "tired", ariaLabel: "Feeling 7" },
        { num: 8, thumb: "./images/p1-l19/hungry.jpg", thumbFeeling: true, inputType: "tap-chip", answer: "hungry", ariaLabel: "Feeling 8" },
        { num: 9, thumb: "./images/p1-l19/sad.jpg", thumbFeeling: true, inputType: "tap-chip", answer: "sad", ariaLabel: "Feeling 9" }
      ],
      audioAfter: {
        id: "K8-01-19-02",
        title: "1.19.2 — Practice",
        file: "./audio/K8-01-19-02_Practice.mp3",
        noteEn: "Listen and repeat to check your answers.",
        noteTet: "Rona no repete hodi verifika resposta."
      }
    },
    {
      id: "1.19.3",
      type: "game",
      labelEn: "1.19.3 Game",
      gameTitle: "Charades",
      gameTitleTet: "Jogu si’ik",
      photoFirst: true,
      photo: {
        src: "./images/p1-l19/charades.jpg",
        alt: "A student acting out a feeling in front of the class while classmates raise their hands to guess."
      },
      steps: [
        { enHtml: "The teacher gives a <strong>word</strong> to one student.", tetHtml: "Manorin fó <strong>liafuan</strong> ida ba estudante ida." },
        { enHtml: "Do not speak, just use your <strong>body</strong>.", tetHtml: "Labele ko’alia, uza de’it ó-nia <strong>isin-lolon</strong>." },
        { enHtml: "Raise your hand to <strong>guess</strong> the word.", tetHtml: "Foti liman atu <strong>si’ik</strong> liafuan ne’e." }
      ]
    },
    {
      id: "1.19.4",
      type: "your-turn",
      labelEn: "1.19.4 Writing",
      icons: ["write"],
      instructionEnHtml: "<strong>Write</strong> 3 sentences about your feelings. Follow this <strong>pattern</strong>:",
      instructionTetHtml: "<strong>Hakerek</strong> fraze 3 kona-ba ó-nia sentimentu sira. Halo tuir <strong>padraun</strong> ida-ne’e:",
      promptLines: [
        {
          enHtml: "When I feel <input type=\"text\" class=\"blank-input blank-input--inline\" placeholder=\"feeling\" aria-label=\"Feeling\">, I <input type=\"text\" class=\"blank-input\" style=\"width:140px;\" placeholder=\"action\" aria-label=\"Action\">.",
          tetHtml: "Bainhira ha’u sente (sentimentu), ha’u (halo asaun)."
        }
      ],
      promiseChips: [
        "eat",
        "drink water",
        "go to sleep",
        "rest",
        "listen to music",
        "talk to a friend"
      ],
      closingNoteEn: "eat : <em>han</em> · drink water : <em>hemu bee</em> · go to sleep : <em>bá toba</em> · rest : <em>deskansa</em> · listen to music : <em>rona múzika</em> · talk to a friend : <em>ko’alia ho belun</em>"
    }
  ]
};
