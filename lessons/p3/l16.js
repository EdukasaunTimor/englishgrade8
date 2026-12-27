window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["3-16"] = {
  period: 3,
  lesson: 16,
  code: "P3 L16",
  pages: "156–157",
  titleEn: "Hearing the Punctuation",
  titleTet: "Rona Pontuasaun sira",
  offlineAssets: [
    "./lessons/p3/l16.js",
    "./images/p3-l16/period.jpg",
    "./images/p3-l16/comma.jpg",
    "./images/p3-l16/question-mark.jpg",
    "./images/p3-l16/exclamation-mark.jpg",
    "./audio/K8-03-16-02_Listening.mp3"
  ],
  sections: [
    {
      id: "3.16.1",
      type: "custom-html",
      labelEn: "3.16.1 Listen and Do",
      icons: ["listen", "speak"],
      instructionEn: "Practice the “human punctuation” actions with your teacher. Then listen to the text and do the action when you “hear” the punctuation.",
      instructionTet: "Pratika asaun “pontuasaun umanu” ho ó-nia manorin. Rona testu no halo asaun bainhira “rona” pontuasaun.",
      bodyHtml: `
        <div class="vocab-card">
          <div class="vocab-grid vocab-grid--square">
            <div class="vocab-grid-item">
              <img src="./images/p3-l16/period.jpg" alt="Student clapping hands once for period" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en" style="font-size:1.4rem;"><strong>.</strong> period / full stop</span>
              <span>clap your hands once · stop</span>
              <span class="vocab-grid-tet">basa liman dala ida · para</span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p3-l16/comma.jpg" alt="Student raising hands a little for comma" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en" style="font-size:1.4rem;"><strong>,</strong> comma</span>
              <span>raise your hands a little · short pause</span>
              <span class="vocab-grid-tet">foti liman uitoan · para uitoan</span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p3-l16/question-mark.jpg" alt="Student shrugging shoulders for question mark" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en" style="font-size:1.4rem;"><strong>?</strong> question mark</span>
              <span>shrug your shoulders · rising pitch</span>
              <span class="vocab-grid-tet">foti kabaas · lian sa’e</span>
            </div>
            <div class="vocab-grid-item">
              <img src="./images/p3-l16/exclamation-mark.jpg" alt="Student raising hands high for exclamation mark" class="vocab-grid-img" loading="lazy">
              <span class="vocab-grid-en" style="font-size:1.4rem;"><strong>!</strong> exclamation mark</span>
              <span>raise your hands high · loud stop</span>
              <span class="vocab-grid-tet">foti liman aas · para ho lian boot</span>
            </div>
          </div>
        </div>
        <button type="button" class="reference-callout reference-callout--link" data-open-resource="audio-transcripts" data-transcript-code="3.16.1" style="margin:14px auto 0;">
          <div class="file-folder-badge" aria-hidden="true">
            <div class="file-folder-label">Transcript</div>
          </div>
          <div class="reference-text">
            <span class="reference-en">Read Audio Transcript 3.16.1 →</span>
            <span class="reference-tet">Lee Testu Audio 3.16.1</span>
          </div>
        </button>
      `
    },
    {
      id: "3.16.2",
      type: "custom-html",
      labelEn: "3.16.2 English sounds",
      icons: ["listen", "repeat"],
      instructionEn: "When we read English out loud, our voices can go up, go down, or stay the same. Listen and repeat.",
      instructionTet: "Bainhira ita lee Inglés ho lian, lian bele sa’e, tún, ka hela hanesan de’it.",
      bodyHtml: `
        <div class="lang-focus-card">
          <table class="lf-table">
            <tbody>
              <tr><td><strong>↗ go up</strong></td><td>What’s your name<strong>?</strong></td></tr>
              <tr><td><strong>↘ go down</strong></td><td>My name’s Maria<strong>.</strong></td></tr>
              <tr><td><strong>→ same</strong></td><td>I like fish<strong>,</strong> rice<strong>,</strong> and salad<strong>.</strong></td></tr>
              <tr><td><strong>🔊 loud</strong></td><td>Go<strong>!</strong></td></tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      id: "3.16.3",
      type: "practice",
      labelEn: "3.16.3 Listening",
      icons: ["listen", "write"],
      instructionEn: "Listen and write. Use correct punctuation.",
      instructionTet: "Rona no hakerek. Uza pontuasaun ne’ebé loos.",
      audio: {
        id: "K8-03-16-02",
        title: "3.16.3 — Listening",
        file: "./audio/K8-03-16-02_Listening.mp3"
      },
      questions: [
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "Are you from Dili?", placeholder: "Sentence 1", ariaLabel: "Sentence 1" },
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "No. I’m from Viqueque.|No. I'm from Viqueque.|No, I'm from Viqueque.|No, I’m from Viqueque.", placeholder: "Sentence 2", ariaLabel: "Sentence 2" },
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "Do you like studying?", placeholder: "Sentence 3", ariaLabel: "Sentence 3" },
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "Yes. I like studying English, Tetun, and Music.|Yes, I like studying English, Tetun, and Music.", placeholder: "Sentence 4", ariaLabel: "Sentence 4" },
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "Do you like rice, or do you like noodles?|Do you like rice or do you like noodles?", placeholder: "Sentence 5", ariaLabel: "Sentence 5" },
        { beforeBlank: "", afterBlank: "", inputType: "text", answer: "I like rice and noodles!|I like rice and noodles.", placeholder: "Sentence 6", ariaLabel: "Sentence 6" }
      ]
    },
    {
      id: "3.16.4",
      type: "custom-html",
      labelEn: "3.16.4 Your turn!",
      icons: ["speak", "listen"],
      instructionEn: "When we change punctuation, meaning changes, too! Work with a partner and switch roles.",
      instructionTet: "Bainhira muda pontuasaun, signifikadu mós muda! Serbisu ho kolega no troka malu.",
      bodyHtml: `
        <div class="question-bubble-banner" style="max-width:560px;margin-bottom:14px;">
          <span class="question-bubble-en">What’s the difference?<br>A: Let’s eat, Grandpa! 😋 &nbsp;·&nbsp; B: Let’s eat Grandpa! 😲</span>
        </div>
        <div class="dialogue-card" style="max-width:560px;margin:0 auto;">
          <ul class="dialogue-lines">
            <li class="dialogue-line">
              <div class="speaker-col"><span class="speaker-badge speaker-badge--a">A</span></div>
              <div class="line-text"><span class="line-en">“You are home.” / “You are home?”</span></div>
            </li>
            <li class="dialogue-line">
              <div class="speaker-col"><span class="speaker-badge speaker-badge--b">B</span></div>
              <div class="line-text"><span class="line-en">“It’s five o’clock.” / “It’s five o’clock!”</span></div>
            </li>
          </ul>
        </div>
      `
    }
  ]
};
