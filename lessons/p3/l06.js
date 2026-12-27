window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["3-6"] = {
  period: 3,
  lesson: 6,
  code: "P3 L6",
  pages: "136–137",
  titleEn: "The Sound of Silence and Buzzing",
  titleTet: "Son Nonook no Nakdedar",
  offlineAssets: [
    "./lessons/p3/l06.js",
    "./audio/K8-03-06-01_Vocabulary.mp3",
    "./audio/K8-03-06-02_Practice.mp3"
  ],
  sections: [
    {
      id: "3.6.1",
      type: "custom-html",
      labelEn: "3.6.1 English sounds",
      icons: ["listen", "repeat", "write"],
      instructionEn: "Place two fingers on your throat. Listen and repeat. Then copy the Sound Table to your notebook.",
      instructionTet: "Tau liman-fuan rua iha kakorok. Rona no repete. Tuirmai kopia tabela iha kadernu.",
      audio: {
        id: "K8-03-06-01",
        title: "3.6.1 — English Sounds",
        file: "./audio/K8-03-06-01_Vocabulary.mp3"
      },
      bodyHtml: `
        <div class="story-comic-grid" style="max-width:600px;margin:0 auto 16px;">
          <div class="info-callout-box" style="margin:0;text-align:center;">
            <div style="font-size:2.2rem;" aria-hidden="true">🐍</div>
            <strong>a snake — SSSSsssss</strong><br>
            Make a long /s/ sound.<br>
            Does your throat vibrate? <em>Kakorok nakdedar ka lae?</em><br>
            <strong>No, unvoiced / quiet</strong><br><em>(Lae, la nakdedar / nonook)</em>
          </div>
          <div class="info-callout-box" style="margin:0;text-align:center;">
            <div style="font-size:2.2rem;" aria-hidden="true">🐝</div>
            <strong>a bee — ZZZZZzzzzz</strong><br>
            Make a long /z/ sound.<br>
            Does your throat vibrate? <em>Kakorok nakdedar ka lae?</em><br>
            <strong>Yes, voiced</strong><br><em>(Sin, nakdedar)</em>
          </div>
        </div>
        <div class="lang-focus-card">
          <h3 class="lang-focus-heading">The Sound Table</h3>
          <div class="interview-table-scroll">
            <table class="lf-table">
              <thead>
                <tr>
                  <th></th>
                  <th>unvoiced<br><small>(quiet)</small></th>
                  <th>voiced<br><small>(vibrate)</small></th>
                  <th>unvoiced<br><small>(quiet)</small></th>
                  <th>voiced<br><small>(vibrate)</small></th>
                  <th>unvoiced<br><small>(quiet)</small></th>
                  <th>voiced<br><small>(vibrate)</small></th>
                </tr>
              </thead>
              <tbody>
                <tr><td><strong>Sounds</strong></td><td><strong>S</strong></td><td><strong>Z</strong></td><td><strong>SH</strong></td><td><strong>ZH</strong></td><td><strong>CH</strong></td><td><strong>J</strong></td></tr>
                <tr><td><strong>Examples</strong></td><td>snake</td><td>zebra</td><td>shop</td><td>vision</td><td>chips</td><td>jam</td></tr>
                <tr><td><strong>Common spellings</strong></td><td>s, ss, c</td><td>z, s</td><td>sh, ti, ci</td><td>s, g</td><td>ch, tch</td><td>j, g, dge</td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `
    },
    {
      id: "3.6.2",
      type: "custom-html",
      labelEn: "3.6.2 Practice",
      icons: ["listen", "write"],
      instructionEn: "Sound Sorting — Copy the table. Then listen and sort each word into the correct column.",
      instructionTet: "Kopia tabela. Tuirmai rona no tau liafuan ida-idak iha koluna ne’ebé loos.",
      audio: {
        id: "K8-03-06-02",
        title: "3.6.2 — Practice: Sound Sorting",
        file: "./audio/K8-03-06-02_Practice.mp3"
      },
      bodyHtml: `
        <div class="sort-exercise">
          <div class="sort-prompt"><strong>Tap a word, then tap its sound column (S, Z, SH, ZH, CH, J):</strong></div>
          <div class="sort-bank">
            <button type="button" class="word-chip sort-chip" data-word="sun" data-cat="S">sun</button>
            <button type="button" class="word-chip sort-chip" data-word="chair" data-cat="CH">chair</button>
            <button type="button" class="word-chip sort-chip" data-word="zebra" data-cat="Z">zebra</button>
            <button type="button" class="word-chip sort-chip" data-word="shop" data-cat="SH">shop</button>
            <button type="button" class="word-chip sort-chip" data-word="buzz" data-cat="Z">buzz</button>
            <button type="button" class="word-chip sort-chip" data-word="vision" data-cat="ZH">vision</button>
            <button type="button" class="word-chip sort-chip" data-word="fish" data-cat="SH">fish</button>
            <button type="button" class="word-chip sort-chip" data-word="treasure" data-cat="ZH">treasure</button>
            <button type="button" class="word-chip sort-chip" data-word="beach" data-cat="CH">beach</button>
            <button type="button" class="word-chip sort-chip" data-word="jam" data-cat="J">jam</button>
            <button type="button" class="word-chip sort-chip" data-word="bus" data-cat="S">bus</button>
            <button type="button" class="word-chip sort-chip" data-word="bridge" data-cat="J">bridge</button>
          </div>
          <div class="sort-buckets sort-buckets--6">
            <div class="sort-bucket sort-bucket--neutral" data-bucket="S" tabindex="0" role="button"><h4 class="sort-bucket-title">S</h4><ul class="sort-bucket-list"></ul></div>
            <div class="sort-bucket sort-bucket--green" data-bucket="Z" tabindex="0" role="button"><h4 class="sort-bucket-title">Z</h4><ul class="sort-bucket-list"></ul></div>
            <div class="sort-bucket sort-bucket--amber" data-bucket="SH" tabindex="0" role="button"><h4 class="sort-bucket-title">SH</h4><ul class="sort-bucket-list"></ul></div>
            <div class="sort-bucket sort-bucket--purple" data-bucket="ZH" tabindex="0" role="button"><h4 class="sort-bucket-title">ZH</h4><ul class="sort-bucket-list"></ul></div>
            <div class="sort-bucket sort-bucket--rose" data-bucket="CH" tabindex="0" role="button"><h4 class="sort-bucket-title">CH</h4><ul class="sort-bucket-list"></ul></div>
            <div class="sort-bucket sort-bucket--verbs" data-bucket="J" tabindex="0" role="button"><h4 class="sort-bucket-title">J</h4><ul class="sort-bucket-list"></ul></div>
          </div>
          <div class="practice-actions">
            <button type="button" class="practice-check-btn sort-check-btn">Check</button>
            <button type="button" class="practice-reset-btn sort-reset-btn">Reset</button>
            <p class="practice-feedback sort-feedback" role="status" aria-live="polite"></p>
          </div>
        </div>
      `
    },
    {
      id: "3.6.3",
      type: "custom-html",
      labelEn: "3.6.3 Listening",
      icons: ["listen"],
      instructionEn: "Listen to the words. Point to the left or right for the sound you hear.",
      instructionTet: "Rona ba liafuan sira. Hatudu ba karuk ka loos ba son ne’ebé rona.",
      bodyHtml: `
        <div class="info-callout-box" style="text-align:center;">
          <p style="margin:0 0 10px;">For example, if you hear <strong>S</strong> (“sip”), point left. If you hear <strong>Z</strong> (“zip”), point right.<br>
          <em>Ezemplu, se rona S (“sip”) hatudu ba karuk. Se rona Z (“zip”) hatudu ba loos.</em></p>
          <table class="lf-table" style="max-width:420px;margin:0 auto;">
            <thead>
              <tr><th>⬅ Point left (unvoiced)</th><th>Point right (voiced) ➡</th></tr>
            </thead>
            <tbody>
              <tr><td><strong>S</strong></td><td><strong>Z</strong></td></tr>
              <tr><td><strong>SH</strong></td><td><strong>ZH</strong></td></tr>
              <tr><td><strong>CH</strong></td><td><strong>J</strong></td></tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      id: "3.6.4",
      type: "your-turn",
      labelEn: "3.6.4 Your turn!",
      icons: ["speak", "write"],
      instructionEn: "Close your books! Work with a partner. Take turns!",
      instructionTet: "Taka imi-nia livru! Serbisu ho kolega. Troka malu!",
      lines: [
        { speaker: "A", html: "Whisper<sup>1</sup> a word from the Sound Sorting list in 3.6.2." },
        { speaker: "B", html: "Spell<sup>2</sup> the word correctly in your notebook." }
      ],
      closingNoteEn: "1 whisper : bisibisi · 2 spell : soletra"
    }
  ]
};
