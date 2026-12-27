window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["3-1"] = {
  period: 3,
  lesson: 1,
  code: "P3 L1",
  pages: "126–127",
  titleEn: "What’s the date today?",
  titleTet: "Ohin data hira?",
  offlineAssets: [
    "./lessons/p3/l01.js",
    "./images/vowels/black-cat.png",
    "./images/vowels/red-pepper.png",
    "./images/vowels/olive-sock.png",
    "./images/vowels/gray-day.png",
    "./images/vowels/blue-moon.png",
    "./images/vowels/white-tie.png",
    "./images/vowels/auburn-dog.png",
    "./images/vowels/rose-boat.png",
    "./images/vowels/cup-of-mustard.png",
    "./images/vowels/purple-shirt.png",
    "./audio/K8-03-01-01_Dialogue.mp3",
    "./audio/K8-03-01-02_Vocabulary.mp3",
    "./audio/K8-03-01-03_Vocabulary.mp3"
  ],
  sections: [
    {
      id: "3.1.1",
      type: "dialogue",
      labelEn: "3.1.1 Dialogue",
      icons: ["listen", "repeat"],
      instructionEn: "Listen and repeat.",
      instructionTet: "Rona no repete.",
      audio: {
        id: "K8-03-01-01",
        title: "3.1.1 — Dialogue: What’s the date today?",
        file: "./audio/K8-03-01-01_Dialogue.mp3"
      },
      cardTitleEn: "What’s the date today?",
      cardTitleTet: "Ohin data hira?",
      lines: [
        { speaker: "A", en: "What’s the date today?" },
        { speaker: "B", en: "It’s Monday, January 8." },
        { divider: true },
        { speaker: "B", en: "What’s the date today?" },
        { speaker: "A", en: "It’s Friday, May 19." }
      ]
    },
    {
      id: "3.1.1-cal",
      type: "custom-html",
      labelEn: "Calendar View",
      labelTet: "Kalendáriu",
      bodyHtml: `
        <div class="mini-calendars-row">
          <div class="mini-calendar" aria-label="January calendar with Monday January 8 circled">
            <div class="mini-calendar-head">JANUARY</div>
            <div class="mini-calendar-grid">
              <span class="mini-cal-dow">M</span><span class="mini-cal-dow">T</span><span class="mini-cal-dow">W</span><span class="mini-cal-dow">T</span><span class="mini-cal-dow">F</span><span class="mini-cal-dow">S</span><span class="mini-cal-dow">S</span>
              <span class="mini-cal-day">1</span><span class="mini-cal-day">2</span><span class="mini-cal-day">3</span><span class="mini-cal-day">4</span><span class="mini-cal-day">5</span><span class="mini-cal-day">6</span><span class="mini-cal-day">7</span>
              <span class="mini-cal-day is-circled">8</span><span class="mini-cal-day">9</span><span class="mini-cal-day">10</span><span class="mini-cal-day">11</span><span class="mini-cal-day">12</span><span class="mini-cal-day">13</span><span class="mini-cal-day">14</span>
              <span class="mini-cal-day">15</span><span class="mini-cal-day">16</span><span class="mini-cal-day">17</span><span class="mini-cal-day">18</span><span class="mini-cal-day">19</span><span class="mini-cal-day">20</span><span class="mini-cal-day">21</span>
              <span class="mini-cal-day">22</span><span class="mini-cal-day">23</span><span class="mini-cal-day">24</span><span class="mini-cal-day">25</span><span class="mini-cal-day">26</span><span class="mini-cal-day">27</span><span class="mini-cal-day">28</span>
              <span class="mini-cal-day">29</span><span class="mini-cal-day">30</span><span class="mini-cal-day">31</span>
            </div>
          </div>
          <div class="mini-calendar" aria-label="May calendar with Friday May 19 circled">
            <div class="mini-calendar-head">MAY</div>
            <div class="mini-calendar-grid">
              <span class="mini-cal-dow">M</span><span class="mini-cal-dow">T</span><span class="mini-cal-dow">W</span><span class="mini-cal-dow">T</span><span class="mini-cal-dow">F</span><span class="mini-cal-dow">S</span><span class="mini-cal-dow">S</span>
              <span class="mini-cal-day">1</span><span class="mini-cal-day">2</span><span class="mini-cal-day">3</span><span class="mini-cal-day">4</span><span class="mini-cal-day">5</span><span class="mini-cal-day">6</span><span class="mini-cal-day">7</span>
              <span class="mini-cal-day">8</span><span class="mini-cal-day">9</span><span class="mini-cal-day">10</span><span class="mini-cal-day">11</span><span class="mini-cal-day">12</span><span class="mini-cal-day">13</span><span class="mini-cal-day">14</span>
              <span class="mini-cal-day">15</span><span class="mini-cal-day">16</span><span class="mini-cal-day">17</span><span class="mini-cal-day">18</span><span class="mini-cal-day is-circled">19</span><span class="mini-cal-day">20</span><span class="mini-cal-day">21</span>
              <span class="mini-cal-day">22</span><span class="mini-cal-day">23</span><span class="mini-cal-day">24</span><span class="mini-cal-day">25</span><span class="mini-cal-day">26</span><span class="mini-cal-day">27</span><span class="mini-cal-day">28</span>
              <span class="mini-cal-day">29</span><span class="mini-cal-day">30</span><span class="mini-cal-day">31</span>
            </div>
          </div>
        </div>
      `
    },
    {
      id: "3.1.2",
      type: "vocab-list",
      labelEn: "3.1.2 Vocabulary",
      icons: ["listen", "repeat"],
      instructionEn: "Listen and repeat.",
      instructionTet: "Rona no repete.",
      audio: {
        id: "K8-03-01-02",
        title: "3.1.2 — Vocabulary: Months",
        file: "./audio/K8-03-01-02_Vocabulary.mp3"
      },
      cardTitleEn: "Months · Fulan sira",
      twoCol: true,
      items: [
        { vowels: ["black-cat"], en: "January", tet: "janeiru" },
        { vowels: ["red-pepper"], en: "February", tet: "fevereiru" },
        { vowels: ["olive-sock"], en: "March", tet: "marsu" },
        { vowels: ["gray-day"], en: "April", tet: "abríl" },
        { vowels: ["gray-day"], en: "May", tet: "maiu" },
        { vowels: ["blue-moon"], en: "June", tet: "juñu" },
        { vowels: ["white-tie"], en: "July", tet: "jullu" },
        { vowels: ["auburn-dog"], en: "August", tet: "agostu" },
        { vowels: ["red-pepper"], en: "September", tet: "setembru" },
        { vowels: ["rose-boat"], en: "October", tet: "outubru" },
        { vowels: ["red-pepper"], en: "November", tet: "novembru" },
        { vowels: ["red-pepper"], en: "December", tet: "dezembru" }
      ]
    },
    {
      id: "3.1.2b",
      type: "practice",
      labelEn: "3.1.2 Fill in the Months",
      icons: ["write"],
      instructionEn: "Fill in the blanks. (Months : Fulan sira)",
      instructionTet: "Enxe mamuk sira.",
      questions: [
        { beforeBlank: "", afterBlank: " : janeiru", inputType: "text", answer: "January", placeholder: "English", ariaLabel: "January" },
        { beforeBlank: "February : ", afterBlank: "", inputType: "text", answer: "fevereiru", placeholder: "Tetun", ariaLabel: "February" },
        { beforeBlank: "March : ", afterBlank: "", inputType: "text", answer: "marsu", placeholder: "Tetun", ariaLabel: "March" },
        { beforeBlank: "", afterBlank: " : abríl", inputType: "text", answer: "April", placeholder: "English", ariaLabel: "April" },
        { beforeBlank: "May : ", afterBlank: "", inputType: "text", answer: "maiu", placeholder: "Tetun", ariaLabel: "May" },
        { beforeBlank: "", afterBlank: " : juñu", inputType: "text", answer: "June", placeholder: "English", ariaLabel: "June" },
        { beforeBlank: "", afterBlank: " : jullu", inputType: "text", answer: "July", placeholder: "English", ariaLabel: "July" },
        { beforeBlank: "August : ", afterBlank: "", inputType: "text", answer: "agostu", placeholder: "Tetun", ariaLabel: "August" },
        { beforeBlank: "", afterBlank: " : setembru", inputType: "text", answer: "September", placeholder: "English", ariaLabel: "September" },
        { beforeBlank: "", afterBlank: " : outubru", inputType: "text", answer: "October", placeholder: "English", ariaLabel: "October" },
        { beforeBlank: "November : ", afterBlank: "", inputType: "text", answer: "novembru", placeholder: "Tetun", ariaLabel: "November" },
        { beforeBlank: "December : ", afterBlank: "", inputType: "text", answer: "dezembru", placeholder: "Tetun", ariaLabel: "December" }
      ]
    },
    {
      id: "3.1.3",
      type: "vocab-list",
      labelEn: "3.1.3 Vocabulary",
      icons: ["listen", "repeat"],
      instructionEn: "Listen and repeat.",
      instructionTet: "Rona no repete.",
      audio: {
        id: "K8-03-01-03",
        title: "3.1.3 — Vocabulary: Days",
        file: "./audio/K8-03-01-03_Vocabulary.mp3"
      },
      cardTitleEn: "Days · Loron sira",
      twoCol: true,
      items: [
        { vowels: ["cup-of-mustard"], en: "Monday", tet: "segunda" },
        { vowels: ["blue-moon"], en: "Tuesday", tet: "tersa" },
        { vowels: ["red-pepper"], en: "Wednesday", tet: "kuarta" },
        { vowels: ["purple-shirt"], en: "Thursday", tet: "kinta" },
        { vowels: ["white-tie"], en: "Friday", tet: "sesta" },
        { vowels: ["black-cat"], en: "Saturday", tet: "sábadu" },
        { vowels: ["cup-of-mustard"], en: "Sunday", tet: "domingu" }
      ]
    },
    {
      id: "3.1.3b",
      type: "practice",
      labelEn: "3.1.3 Fill in the Days",
      icons: ["write"],
      instructionEn: "Fill in the blanks. (Days : Loron sira)",
      instructionTet: "Enxe mamuk sira.",
      questions: [
        { beforeBlank: "", afterBlank: " : segunda", inputType: "text", answer: "Monday", placeholder: "English", ariaLabel: "Monday" },
        { beforeBlank: "Tuesday : ", afterBlank: "", inputType: "text", answer: "tersa", placeholder: "Tetun", ariaLabel: "Tuesday" },
        { beforeBlank: "Wednesday : ", afterBlank: "", inputType: "text", answer: "kuarta", placeholder: "Tetun", ariaLabel: "Wednesday" },
        { beforeBlank: "", afterBlank: " : kinta", inputType: "text", answer: "Thursday", placeholder: "English", ariaLabel: "Thursday" },
        { beforeBlank: "", afterBlank: " : sesta", inputType: "text", answer: "Friday", placeholder: "English", ariaLabel: "Friday" },
        { beforeBlank: "Saturday : ", afterBlank: "", inputType: "text", answer: "sábadu|sabadu", placeholder: "Tetun", ariaLabel: "Saturday" },
        { beforeBlank: "", afterBlank: " : domingu", inputType: "text", answer: "Sunday", placeholder: "English", ariaLabel: "Sunday" }
      ]
    },
    {
      id: "3.1.4",
      type: "your-turn",
      labelEn: "3.1.4 Your turn!",
      icons: ["speak"],
      instructionEn: "With a partner, point to a date on the calendar. Ask and answer the question.",
      instructionTet: "Ho kolega, hatudu ba data ida. Husu no hatán pergunta ne’e.",
      lines: [
        { speaker: "A", text: "What’s the date today?" },
        { speaker: "B", beforeBlank: "It’s ", afterBlank: ".", ariaLabel: "Today's date" }
      ],
      closingNoteEn: "Example: It’s Friday, May 19."
    }
  ]
};
