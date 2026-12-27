window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["3-27"] = {
  period: 3,
  lesson: 27,
  code: "P3 L27",
  pages: "176–177",
  titleEn: "Review 3: Countries and Capitals",
  titleTet: "Revizaun 3: Nasaun no Kapitál sira",
  offlineAssets: [
    "./lessons/p3/l27.js",
    "./images/p3-l27/asean-map.jpg",
    "./images/p3-l27/asean-capitals.jpg"
  ],
  sections: [
    {
      id: "3.27.1",
      type: "practice",
      labelEn: "3.27.1 Practice",
      icons: ["write"],
      cardTitleEn: "Countries in Southeast Asia",
      instructionEn: "Look at the map of Southeast Asia. Match these 5 countries to their capital cities.",
      instructionTet: "Haree ba mapa Sudeste Aziátiku. Kombina nasaun 5 ne’e ho sira-nia kapitál.",
      photo: {
        src: "./images/p3-l27/asean-map.jpg",
        alt: "Map of Southeast Asia showing countries and their capital cities"
      },
      wordBank: ["Singapore", "Kuala Lumpur", "Bandar Seri Begawan", "Phnom Penh", "Naypyidaw"],
      questions: [
        { beforeBlank: "Brunei → ", afterBlank: "", inputType: "tap-chip", answer: "Bandar Seri Begawan", ariaLabel: "Capital of Brunei" },
        { beforeBlank: "Cambodia → ", afterBlank: "", inputType: "tap-chip", answer: "Phnom Penh", ariaLabel: "Capital of Cambodia" },
        { beforeBlank: "Malaysia → ", afterBlank: "", inputType: "tap-chip", answer: "Kuala Lumpur", ariaLabel: "Capital of Malaysia" },
        { beforeBlank: "Myanmar → ", afterBlank: "", inputType: "tap-chip", answer: "Naypyidaw", ariaLabel: "Capital of Myanmar" },
        { beforeBlank: "Singapore → ", afterBlank: "", inputType: "tap-chip", answer: "Singapore", ariaLabel: "Capital of Singapore" }
      ]
    },
    {
      id: "3.27.2",
      type: "practice",
      labelEn: "3.27.2 Vocabulary",
      icons: ["write"],
      cardTitleEn: "The Capital Challenge",
      leadInEn: "<strong>Ex.</strong> Jakarta is the capital of <u>Indonesia</u>. The people are <u>Indonesian</u>.",
      instructionEn: "Look at the map again. Write the country and the nationality.",
      instructionTet: "Haree fali ba mapa. Hakerek nasaun no nasionalidade.",
      questions: [
        {
          blanks: [
            { before: "Bangkok is the capital of ", inputType: "text", answer: "Thailand", placeholder: "country", short: true, ariaLabel: "Bangkok country" },
            { before: ". The people are ", inputType: "text", answer: "Thai", placeholder: "nationality", short: true, ariaLabel: "Bangkok nationality", after: "." }
          ]
        },
        {
          blanks: [
            { before: "Hanoi is the capital of ", inputType: "text", answer: "Vietnam", placeholder: "country", short: true, ariaLabel: "Hanoi country" },
            { before: ". The people are ", inputType: "text", answer: "Vietnamese", placeholder: "nationality", short: true, ariaLabel: "Hanoi nationality", after: "." }
          ]
        },
        {
          blanks: [
            { before: "Manila is the capital of the ", inputType: "text", answer: "Philippines", placeholder: "country", short: true, ariaLabel: "Manila country" },
            { before: ". The people are ", inputType: "text", answer: "Filipino", placeholder: "nationality", short: true, ariaLabel: "Manila nationality", after: "." }
          ]
        },
        {
          blanks: [
            { before: "Dili is the capital of ", inputType: "text", answer: "Timor-Leste|Timor Leste", placeholder: "country", short: true, ariaLabel: "Dili country" },
            { before: ". The people are ", inputType: "text", answer: "Timorese", placeholder: "nationality", short: true, ariaLabel: "Dili nationality", after: "." }
          ]
        },
        {
          blanks: [
            { before: "Vientiane is the capital of ", inputType: "text", answer: "Laos", placeholder: "country", short: true, ariaLabel: "Vientiane country" },
            { before: ". The people are ", inputType: "text", answer: "Lao", placeholder: "nationality", short: true, ariaLabel: "Vientiane nationality", after: "." }
          ]
        }
      ]
    },
    {
      id: "3.27.3",
      type: "game",
      labelEn: "3.27.3 Game",
      gameTitle: "Nationality Match",
      introEnHtml: "Listen for the capital city. Call out the nationality of the people who live there!",
      introTetHtml: "Rona kapitál nasaun nian. Bolu sai nasionalidade ema ne’ebé hela iha ne’ebá!",
      photo: {
        src: "./images/p3-l27/asean-capitals.jpg",
        alt: "Photo collage of capital cities of Southeast Asia: Naypyidaw, Vientiane, Bangkok, Phnom Penh, Hanoi, Kuala Lumpur, Singapore, Bandar Seri Begawan, Jakarta, Manila, and Dili."
      }
    }
  ]
};
