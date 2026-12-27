/* ==========================================================================
   Edukasaun Timor Student Book — Curriculum & Lesson Data
   Audio IDs and filenames follow the master Google Sheet ("Catalog" tab)
   ========================================================================== */

window.STUDENT_BOOK_DATA = {
  periods: [
    {
      period: 1,
      label: "Period 1",
      tetun: "Períodu 1",
      lessonCount: 30
    },
    {
      period: 2,
      label: "Period 2",
      tetun: "Períodu 2",
      lessonCount: 30
    },
    {
      period: 3,
      label: "Period 3",
      tetun: "Períodu 3",
      lessonCount: 30
    }
  ],

  /* Titles for known lessons (expandable as each lesson is converted) */
  lessonDirectory: {
    "1-1": { titleEn: "What’s your name?", titleTet: "Ó-nia naran saida?", pages: "2–3", file: "./lessons/p1/l01.js", ready: true },
    "1-2": { titleEn: "How do you spell that?", titleTet: "Oinsá soletra ida-ne’e?", pages: "4–5", file: "./lessons/p1/l02.js", ready: true },
    "1-3": { titleEn: "My Numbers", titleTet: "Ha’u-nia Númeru sira", pages: "6–7", file: "./lessons/p1/l03.js", ready: true },
    "1-4": { titleEn: "My Classroom: People and Things", titleTet: "Ha’u-nia Sala-aula: Ema no Sasán sira", pages: "8–9", file: "./lessons/p1/l04.js", ready: true },
    "1-5": { titleEn: "My Student Book", titleTet: "Ha’u-nia Livru ba Estudante", pages: "10–11", file: "./lessons/p1/l05.js", ready: true },
    "1-6": { titleEn: "My Notebook", titleTet: "Ha’u-nia Kadernu", pages: "12–13", file: "./lessons/p1/l06.js", ready: true },
    "1-7": { titleEn: "My Classroom: Actions", titleTet: "Ha’u-nia Sala-aula: Asaun sira", pages: "14–15", file: "./lessons/p1/l07.js", ready: true },
    "1-8": { titleEn: "I’m a good student!", titleTet: "Ha’u estudante di’ak!", pages: "16–17", file: "./lessons/p1/l08.js", ready: true },
    "1-9": { titleEn: "I’m a good language learner!", titleTet: "Ha’u aprende lian ho di’ak!", pages: "18–19", file: "./lessons/p1/l09.js", ready: true },
    "1-10-12": { titleEn: "Assessment 1: Our Classroom Contract", dropdownLabel: "L10–12 (A1): Our Classroom Contract", titleTet: "Avaliasaun 1: Ita-nia Kontratu Sala-aula nian", pages: "20–25", file: "./lessons/p1/a01.js", ready: true },
    "1-13": { titleEn: "Where are you from?", titleTet: "Ó hosi ne’ebé?", pages: "26–27", file: "./lessons/p1/l13.js", ready: true },
    "1-14": { titleEn: "Where is your friend from?", titleTet: "Ó-nia belun hosi ne’ebé?", pages: "28–29", file: "./lessons/p1/l14.js", ready: true },
    "1-15": { titleEn: "Where are you going?", titleTet: "Ó bá ne’ebé?", pages: "30–31", file: "./lessons/p1/l15.js", ready: true },
    "1-16": { titleEn: "“You” and “I” Make “We”!", titleTet: "“Ó” ho “Ha’u” Halo “Ami”!", pages: "32–33", file: "./lessons/p1/l16.js", ready: true },
    "1-17": { titleEn: "How old are you?", titleTet: "Ó tinan hira?", pages: "34–35", file: "./lessons/p1/l17.js", ready: true },
    "1-18": { titleEn: "She, He, It!", titleTet: "Nia (Feto, Mane, Sasán)!", pages: "36–37", file: "./lessons/p1/l18.js", ready: true },
    "1-19": { titleEn: "How are you feeling?", titleTet: "Ó sente oinsá?", pages: "38–39", file: "./lessons/p1/l19.js", ready: true },
    "1-20": { titleEn: "Command and Control", titleTet: "Komanda no Kontrola", pages: "40–41", file: "./lessons/p1/l20.js", ready: true },
    "1-21": { titleEn: "Where’s the Market?", titleTet: "Merkadu iha ne’ebé?", pages: "42–43", file: "./lessons/p1/l21.js", ready: true },
    "1-22-24": { titleEn: "Assessment 2: English in My Community", dropdownLabel: "L22–24 (A2): English in My Community", titleTet: "Avaliasaun 2: Inglés iha Ha’u-nia Komunidade", pages: "44–49", file: "./lessons/p1/a02.js", ready: true },
    "1-25": { titleEn: "Review 1: The New Student", titleTet: "Revizaun 1: Estudante Foun", pages: "50–51", file: "./lessons/p1/l25.js", ready: true },
    "1-26": { titleEn: "Review 2: Personal Information", titleTet: "Revizaun 2: Informasaun Pesoál", pages: "52–53", file: "./lessons/p1/l26.js", ready: true },
    "1-27": { titleEn: "Review 3: The Classroom and Numbers", titleTet: "Revizaun 3: Sala-aula no Númeru", pages: "54–55", file: "./lessons/p1/l27.js", ready: true },
    "1-28": { titleEn: "Review 4: Tom is Lost", titleTet: "Revizaun 4: Tom Lakon", pages: "56–57", file: "./lessons/p1/l28.js", ready: true },
    "1-29": { titleEn: "Review 5: Feelings", titleTet: "Revizaun 5: Sentimentu sira", pages: "58–59", file: "./lessons/p1/l29.js", ready: true },
    "1-30": { titleEn: "Review 6: Vocabulary Games and Reflection", titleTet: "Revizaun 6: Jogu Vokabuláriu ho Reflesaun", pages: "60–61", file: "./lessons/p1/l30.js", ready: true },
    "2-1": { titleEn: "What is it?", titleTet: "Saida mak ne’e?", pages: "64–65", ready: false },
    "2-2": { titleEn: "It's a pencil. It's an eraser.", titleTet: "Ne’e mak lapis ida. Ne’e mak apagadór ida.", pages: "66–67", ready: false }
  },

  /* Loaded lesson definitions live in window.STUDENT_BOOK_LESSONS */
  lessons: {},

  /* Back-of-the-book Resources */
  resourceList: [
    { id: "english-sounds", titleEn: "English Alphabet and Sounds", titleTet: "Alfabetu no Son Inglés", pages: "184–185", ready: true },
    { id: "audio-transcripts", titleEn: "Audio Transcripts", titleTet: "Testu Audio", pages: "186–198", ready: true },
    { id: "numbers", titleEn: "Numbers", titleTet: "Númeru sira", pages: "211", ready: true },
    { id: "word-list-en-tet", titleEn: "Word List: English → Tetun", titleTet: "Lista Liafuan: Inglés → Tetun", pages: "212–224", ready: true },
    { id: "word-list-tet-en", titleEn: "Word List: Tetun → English", titleTet: "Lista Liafuan: Tetun → Inglés", pages: "225–235", ready: true }
  ],

  resources: {
    "english-sounds": {
      id: "english-sounds",
      badge: "Alphabet & Sounds",
      pages: "184–185",
      titleEn: "English Alphabet and Sounds",
      titleTet: "Alfabetu no Son Inglés",
      introEn: "The “Color Vowel” system helps you say English words correctly!",
      introTet: "Sistema “Vogál Kór” ajuda atu pronunsia liafuan Inglés ho loloos!",
      chartAudio: null, // Optional: add an all-color-vowels audio object here later
      alphabetAudio: [
        {
          id: "K7-01-10-02a",
          title: "Alphabet",
          file: "./audio/K7-01-10-02a_Alphabet.mp3"
        },
        {
          id: "K7-01-10-02b",
          title: "Alphabet with color vowels",
          file: "./audio/K7-01-10-02b_Alphabet-with-color-vowels.mp3"
        }
      ],
      offlineAssets: [
        "./images/vowels/green-tea.png",
        "./images/vowels/purple-shirt.png",
        "./images/vowels/blue-moon.png",
        "./images/vowels/silver-pin.png",
        "./images/vowels/wooden-hook.png",
        "./images/vowels/gray-day.png",
        "./images/vowels/cup-of-mustard.png",
        "./images/vowels/rose-boat.png",
        "./images/vowels/red-pepper.png",
        "./images/vowels/orange-door.png",
        "./images/vowels/black-cat.png",
        "./images/vowels/olive-sock.png",
        "./images/vowels/auburn-dog.png",
        "./images/vowels/white-tie.png",
        "./images/vowels/brown-cow.png",
        "./images/vowels/turquoise-toy.png",
        "./audio/K7-01-10-02a_Alphabet.mp3",
        "./audio/K7-01-10-02b_Alphabet-with-color-vowels.mp3"
      ],
      chart: [
        { slug: "green-tea", label: "green tea", bg: "#6BA150", darkText: false, col: 1, row: "1 / 2" },
        { slug: "purple-shirt", label: "purple shirt", bg: "#893B83", darkText: false, col: 2, row: "1 / 2" },
        { slug: "blue-moon", label: "blue moon", bg: "#7C98C5", darkText: true, col: 3, row: "1 / 2" },

        { slug: "silver-pin", label: "silver pin", bg: "#D7D5D6", darkText: true, col: 1, row: "2 / 3" },
        { slug: "cup-of-mustard", label: "cup of mustard", bg: "#F3BE46", darkText: true, col: 2, row: "2 / 5", tall: true },
        { slug: "wooden-hook", label: "wooden hook", bg: "#B39E8F", darkText: true, col: 3, row: "2 / 3" },

        { slug: "gray-day", label: "gray day", bg: "#A29790", darkText: false, col: 1, row: "3 / 4" },
        { slug: "rose-boat", label: "rose boat", bg: "#DD6989", darkText: true, col: 3, row: "3 / 4" },

        { slug: "red-pepper", label: "red pepper", bg: "#CB402C", darkText: false, col: 1, row: "4 / 5" },
        { slug: "orange-door", label: "orange door", bg: "#E86234", darkText: true, col: 3, row: "4 / 5" },

        { slug: "black-cat", label: "black cat", bg: "#2D2924", darkText: false, col: 1, row: "5 / 6" },
        { slug: "olive-sock", label: "olive sock", bg: "#67612D", darkText: false, col: 2, row: "5 / 6" },
        { slug: "auburn-dog", label: "auburn dog", bg: "#8C3A27", darkText: false, col: 3, row: "5 / 6" },

        { slug: "white-tie", label: "white tie", bg: "#FFFFFF", darkText: true, col: 1, row: "6 / 7" },
        { slug: "brown-cow", label: "brown cow", bg: "#745646", darkText: false, col: 2, row: "6 / 7" },
        { slug: "turquoise-toy", label: "turquoise toy", bg: "#5A8B94", darkText: true, col: 3, row: "6 / 7" }
      ],
      alphabet: [
        { upper: "A", lower: "a", phrase: "gray day, A", slug: "gray-day" },
        { upper: "B", lower: "b", phrase: "green tea, B", slug: "green-tea" },
        { upper: "C", lower: "c", phrase: "green tea, C", slug: "green-tea" },
        { upper: "D", lower: "d", phrase: "green tea, D", slug: "green-tea" },
        { upper: "E", lower: "e", phrase: "green tea, E", slug: "green-tea" },
        { upper: "F", lower: "f", phrase: "red pepper, F", slug: "red-pepper" },
        { upper: "G", lower: "g", phrase: "green tea, G", slug: "green-tea" },
        { upper: "H", lower: "h", phrase: "gray day, H", slug: "gray-day" },
        { upper: "I", lower: "i", phrase: "white tie, I", slug: "white-tie" },
        { upper: "J", lower: "j", phrase: "gray day, J", slug: "gray-day" },
        { upper: "K", lower: "k", phrase: "gray day, K", slug: "gray-day" },
        { upper: "L", lower: "l", phrase: "red pepper, L", slug: "red-pepper" },
        { upper: "M", lower: "m", phrase: "red pepper, M", slug: "red-pepper" },
        { upper: "N", lower: "n", phrase: "red pepper, N", slug: "red-pepper" },
        { upper: "O", lower: "o", phrase: "rose boat, O", slug: "rose-boat" },
        { upper: "P", lower: "p", phrase: "green tea, P", slug: "green-tea" },
        { upper: "Q", lower: "q", phrase: "blue moon, Q", slug: "blue-moon" },
        { upper: "R", lower: "r", phrase: "olive sock, R", slug: "olive-sock" },
        { upper: "S", lower: "s", phrase: "red pepper, S", slug: "red-pepper" },
        { upper: "T", lower: "t", phrase: "green tea, T", slug: "green-tea" },
        { upper: "U", lower: "u", phrase: "blue moon, U", slug: "blue-moon" },
        { upper: "V", lower: "v", phrase: "green tea, V", slug: "green-tea" },
        { upper: "W", lower: "w", phrase: "cup of mustard, W", slug: "cup-of-mustard" },
        { upper: "X", lower: "x", phrase: "red pepper, X", slug: "red-pepper" },
        { upper: "Y", lower: "y", phrase: "white tie, Y", slug: "white-tie" },
        { upper: "Z", lower: "z", phrase: "green tea, Z", slug: "green-tea" }
      ]
    },
    "audio-transcripts": {
      id: "audio-transcripts",
      type: "transcripts",
      badge: "Audio Transcripts",
      pages: "186–198",
      titleEn: "Audio Transcripts",
      titleTet: "Testu Audio",
      offlineAssets: [
        "./lessons/audio-transcripts.js"
      ]
    },
    "numbers": {
      id: "numbers",
      type: "numbers",
      badge: "Numbers",
      pages: "211",
      titleEn: "Numbers",
      titleTet: "Númeru sira",
      audio: {
        id: "K8-01-03-01",
        title: "Numbers one to thirty",
        file: "./audio/K8-01-03-01_Vocabulary-Numbers-one-to-thirty.mp3"
      },
      offlineAssets: [
        "./images/vowels/green-tea.png",
        "./images/vowels/cup-of-mustard.png",
        "./images/vowels/blue-moon.png",
        "./images/vowels/orange-door.png",
        "./images/vowels/white-tie.png",
        "./images/vowels/silver-pin.png",
        "./images/vowels/red-pepper.png",
        "./images/vowels/gray-day.png",
        "./images/vowels/purple-shirt.png",
        "./images/vowels/brown-cow.png",
        "./audio/K8-01-03-01_Vocabulary-Numbers-one-to-thirty.mp3"
      ],
      col1: [
        { slug: "green-tea", num: "0", wordHtml: "z<strong>e</strong>ro" },
        { slug: "cup-of-mustard", num: "1", wordHtml: "<strong>o</strong>ne" },
        { slug: "blue-moon", num: "2", wordHtml: "tw<strong>o</strong>" },
        { slug: "green-tea", num: "3", wordHtml: "thr<strong>ee</strong>" },
        { slug: "orange-door", num: "4", wordHtml: "f<strong>ou</strong>r" },
        { slug: "white-tie", num: "5", wordHtml: "f<strong>i</strong>ve" },
        { slug: "silver-pin", num: "6", wordHtml: "s<strong>i</strong>x" },
        { slug: "red-pepper", num: "7", wordHtml: "s<strong>e</strong>ven" },
        { slug: "gray-day", num: "8", wordHtml: "<strong>ei</strong>ght" },
        { slug: "white-tie", num: "9", wordHtml: "n<strong>i</strong>ne" },
        { slug: "red-pepper", num: "10", wordHtml: "t<strong>e</strong>n" },
        { slug: "red-pepper", num: "11", wordHtml: "el<strong>e</strong>ven" },
        { slug: "red-pepper", num: "12", wordHtml: "tw<strong>e</strong>lve" },
        { slug: "green-tea", num: "", wordHtml: "t<strong>ee</strong>n", isSuffix: true },
        { slug: "purple-shirt", num: "13", wordHtml: "th<strong>ir</strong>teen" },
        { slug: "orange-door", num: "14", wordHtml: "f<strong>ou</strong>rteen" },
        { slug: "silver-pin", num: "15", wordHtml: "f<strong>i</strong>fteen" },
        { slug: "silver-pin", num: "16", wordHtml: "s<strong>i</strong>xteen" },
        { slug: "red-pepper", num: "17", wordHtml: "s<strong>e</strong>venteen" },
        { slug: "gray-day", num: "18", wordHtml: "<strong>ei</strong>ghteen" },
        { slug: "white-tie", num: "19", wordHtml: "n<strong>i</strong>neteen" }
      ],
      col2: [
        { slug: "green-tea", num: "", wordHtml: "-t<strong>y</strong>", isSuffix: true },
        { slug: "red-pepper", num: "20", wordHtml: "tw<strong>e</strong>nty" },
        { slug: null, num: "21", wordHtml: "twenty-one" },
        { slug: null, num: "22", wordHtml: "twenty-two" },
        { ellipsis: true },
        { slug: "purple-shirt", num: "30", wordHtml: "th<strong>ir</strong>ty" },
        { slug: "orange-door", num: "40", wordHtml: "f<strong>o</strong>rty" },
        { slug: "silver-pin", num: "50", wordHtml: "f<strong>i</strong>fty" },
        { slug: "silver-pin", num: "60", wordHtml: "s<strong>i</strong>xty" },
        { slug: "red-pepper", num: "70", wordHtml: "s<strong>e</strong>venty" },
        { slug: "gray-day", num: "80", wordHtml: "<strong>ei</strong>ghty" },
        { slug: "white-tie", num: "90", wordHtml: "n<strong>i</strong>nety" },
        { slug: "cup-of-mustard", num: "100", wordHtml: "one h<strong>u</strong>ndred" },
        { slug: null, num: "101", wordHtml: "one hundred one" },
        { slug: null, num: "102", wordHtml: "one hundred two" },
        { ellipsis: true },
        { slug: null, num: "200", wordHtml: "two hundred" },
        { slug: null, num: "300", wordHtml: "three hundred" },
        { slug: null, num: "400", wordHtml: "four hundred" },
        { slug: null, num: "500", wordHtml: "five hundred" },
        { slug: null, num: "600", wordHtml: "six hundred" },
        { slug: null, num: "700", wordHtml: "seven hundred" },
        { slug: null, num: "800", wordHtml: "eight hundred" },
        { slug: null, num: "900", wordHtml: "nine hundred" },
        { slug: "brown-cow", num: "1000", wordHtml: "one th<strong>ou</strong>sand" }
      ],
      operations: [
        { symbol: "+", slug: "cup-of-mustard", wordHtml: "pl<strong>u</strong>s" },
        { symbol: "−", slug: "white-tie", wordHtml: "m<strong>i</strong>nus" },
        { symbol: "×", slug: "white-tie", wordHtml: "t<strong>i</strong>mes" },
        { symbol: "/", slug: "white-tie", wordHtml: "div<strong>i</strong>ded by" },
        { symbol: "=", slug: "green-tea", wordHtml: "<strong>e</strong>quals" }
      ]
    },
    "word-list-en-tet": {
      id: "word-list-en-tet",
      type: "wordlist",
      dataKey: "WORD_LIST_EN_TET",
      badge: "Word List",
      pages: "212–224",
      titleEn: "Word List: English → Tetun",
      titleTet: "Lista Liafuan: Inglés → Tetun",
      searchPlaceholder: "Search an English word…",
      offlineAssets: []
    },
    "word-list-tet-en": {
      id: "word-list-tet-en",
      type: "wordlist",
      dataKey: "WORD_LIST_TET_EN",
      badge: "Lista Liafuan",
      pages: "225–235",
      titleEn: "Word List: Tetun → English",
      titleTet: "Lista Liafuan: Tetun → Inglés",
      searchPlaceholder: "Search a Tetun word…",
      offlineAssets: []
    }
  }
};
