window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-13"] = {
  period: 2,
  lesson: 13,
  code: "P2 L13",
  pages: "88–89",
  titleEn: "What time is it?",
  titleTet: "Tuku hira?",
  offlineAssets: [
    "./lessons/p2/l13.js",
    "./images/p2-l13/telling-time.jpg",
    "./images/p2-l13/clock-0800.jpg",
    "./images/p2-l13/clock-0215.jpg",
    "./images/p2-l13/clock-1230.jpg",
    "./images/p2-l13/sunrise.jpg",
    "./images/p2-l13/sunset.jpg",
    "./audio/K8-02-13-02_Dialogue.mp3",
    "./audio/K8-02-13-04_Listening.mp3"
  ],
  sections: [
    {
      id: "2.13.1",
      type: "custom-html",
      labelEn: "2.13.1 Your turn!",
      icons: ["speak"],
      instructionEn: "Practice with a partner. Take turns saying the numbers in each series:",
      instructionTet: "Pratika ho kolega. Troka malu dehan númeru iha série ida-idak:",
      bodyHtml: `
        <div class="dialogue-card" style="max-width:520px;margin:0 auto;text-align:center;">
          <p style="margin:6px 0;font-size:1.08rem;font-weight:700;">1, 2, 3, …, 12</p>
          <p style="margin:6px 0;font-size:1.08rem;font-weight:700;">5, 10, 15, …, 55</p>
          <p style="margin:6px 0;font-size:1.08rem;font-weight:700;">15, <u>&nbsp;30&nbsp;</u>, <u>&nbsp;45&nbsp;</u>, 60</p>
        </div>
      `
    },
    {
      id: "2.13.2",
      type: "dialogue",
      labelEn: "2.13.2 Dialogue",
      icons: ["read", "listen", "write"],
      instructionEn: "Read and listen. Then copy in your notebook.",
      instructionTet: "Lee no rona. Tuirmai kopia iha kadernu.",
      audio: {
        id: "K8-02-13-02",
        title: "2.13.2 — Dialogue: What time is it?",
        file: "./audio/K8-02-13-02_Dialogue.mp3"
      },
      cardTitleEn: "What time is it?",
      cardTitleTet: "Tuku hira?",
      lines: [
        { speaker: "A", enHtml: "Hi, Abrão! Can you tell me the time?<sup>1</sup>" },
        { speaker: "B", enHtml: "Hi, Tomás. Sorry, what did you say?<sup>2</sup>" },
        { speaker: "A", en: "Uh, what time is it?" },
        { speaker: "B", en: "It’s 13:30." },
        { speaker: "A", en: "Sorry, 13:30?" },
        { speaker: "B", en: "That’s 1:30." },
        { speaker: "A", enHtml: "Is that 1:30 A.M. or P.M.?<sup>3</sup>" },
        { speaker: "B", en: "1:30 P.M., of course! It’s the afternoon." },
        { speaker: "A", enHtml: "Oh, right. Thank you!<sup>4</sup>" },
        { speaker: "B", enHtml: "You’re welcome!<sup>5</sup>" }
      ],
      footnotes: [
        "<strong>1</strong> <em>Bele fó-hatene tuku hira ona?</em>",
        "<strong>2</strong> <em>Ó/Ita dehan saida?</em>",
        "<strong>3</strong> <em>A.M. : iha dadeer, P.M. : iha loraik</em>",
        "<strong>4</strong> <em>Obrigadu/a</em>",
        "<strong>5</strong> <em>Nada</em>"
      ],
      photo: {
        src: "./images/p2-l13/telling-time.jpg",
        alt: "Tomás and Abrão checking the time together."
      }
    },
    {
      id: "2.13.3",
      type: "custom-html",
      labelEn: "2.13.3 Vocabulary",
      icons: ["read"],
      instructionEn: "Read the text.",
      instructionTet: "Lee testu ne’e.",
      bodyHtml: `
        <div class="reading-prose-card" style="margin-bottom:14px;">
          <h3 style="margin:0 0 8px;color:var(--brand-navy);">Digital Time · 1:00pm</h3>
          <p>To tell the time, say: <strong>“It is…”</strong> or <strong>“It’s…”</strong><br>Read the numbers as you see them from left to right.</p>
          <ul style="margin:8px 0 12px;padding-left:20px;">
            <li><strong>1:00</strong> → It’s one o’clock.</li>
            <li><strong>1:10</strong> → It’s one ten.</li>
            <li><strong>1:30</strong> → It’s one thirty.</li>
            <li><strong>1:45</strong> → It’s one forty-five.</li>
          </ul>
          <p>When the middle number is a zero, we say <strong>“oh”</strong> (like the letter O):</p>
          <ul style="margin:6px 0 0;padding-left:20px;">
            <li><strong>2:05</strong> → It is two-oh-five.</li>
            <li><strong>7:08</strong> → It is seven-oh-eight.</li>
          </ul>
        </div>
        <div class="story-comic-grid" style="max-width:560px;margin:0 auto;">
          <figure class="story-panel">
            <img src="./images/p2-l13/sunrise.jpg" alt="Sunrise over mountains for a.m. morning" loading="lazy">
            <figcaption><strong>a.m.</strong> = morning</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p2-l13/sunset.jpg" alt="Sunset over water for p.m. afternoon and night" loading="lazy">
            <figcaption><strong>p.m.</strong> = afternoon and night</figcaption>
          </figure>
        </div>
      `
    },
    {
      id: "2.13.4",
      type: "practice",
      labelEn: "2.13.4 Listening",
      icons: ["listen", "write"],
      instructionEn: "Listen and write the times.",
      instructionTet: "Rona no hakerek oras sira.",
      audio: {
        id: "K8-02-13-04",
        title: "2.13.4 — Listening",
        file: "./audio/K8-02-13-04_Listening.mp3"
      },
      questions: [
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "9:00|9 o'clock|nine o'clock|09:00", placeholder: "e.g. 9:00", ariaLabel: "Time 1" },
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "11:30|eleven thirty", placeholder: "e.g. 11:30", ariaLabel: "Time 2" },
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "2:00|2 o'clock|two o'clock|02:00", placeholder: "e.g. 2:00", ariaLabel: "Time 3" },
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "4:30|four thirty|04:30", placeholder: "e.g. 4:30", ariaLabel: "Time 4" },
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "7 p.m.|7:00 p.m.|7pm|7:00pm|7 pm", placeholder: "e.g. 7 p.m.", ariaLabel: "Time 5" },
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "10:30 a.m.|10:30am|10:30 am", placeholder: "e.g. 10:30 a.m.", ariaLabel: "Time 6" }
      ]
    },
    {
      id: "2.13.5",
      type: "custom-html",
      labelEn: "2.13.5 Your turn!",
      icons: ["speak"],
      instructionEn: "Practice with a partner.",
      instructionTet: "Pratika ho kolega.",
      bodyHtml: `
        <div class="question-bubble-banner" style="max-width:460px;">
          <span class="question-bubble-en">A: What time is it? &nbsp;·&nbsp; B: It’s _______.</span>
        </div>
        <div class="clock-strip">
          <div class="clock-chip">8:00</div>
          <div class="clock-chip">10:15</div>
          <div class="clock-chip">12:30</div>
          <div class="clock-chip">9:45am</div>
          <div class="clock-chip">1:00pm</div>
          <div class="clock-chip">6:45</div>
        </div>
      `
    }
  ]
};
