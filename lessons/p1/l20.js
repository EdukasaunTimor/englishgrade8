window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-20"] = {
  period: 1,
  lesson: 20,
  code: "P1 L20",
  pages: "40–41",
  titleEn: "Command and Control",
  titleTet: "Komanda no Kontrola",
  offlineAssets: [
    "./lessons/p1/l20.js",
    "./images/p1-l20/signpost.jpg",
    "./images/p1-l20/listen-draw.jpg",
    "./images/p1-l20/remote-control.jpg",
    "./images/vowels/purple-shirt.png",
    "./images/vowels/red-pepper.png",
    "./images/vowels/white-tie.png",
    "./images/vowels/auburn-dog.png",
    "./images/vowels/green-tea.png",
    "./images/vowels/olive-sock.png",
    "./images/vowels/silver-pin.png",
    "./images/vowels/cup-of-mustard.png",
    "./audio/K8-01-20-01_Vocabulary.mp3",
    "./audio/K8-01-20-02_Vocabulary.mp3",
    "./audio/K8-01-20-03_Listening.mp3"
  ],
  sections: [
    {
      id: "1.20.1",
      type: "custom-html",
      labelEn: "1.20.1 Vocabulary",
      icons: ["listen", "repeat", "write"],
      instructionEn: "Listen and repeat. Then write in your notebook.",
      instructionTet: "Rona no repete. Tuirmai hakerek iha kadernu.",
      audio: {
        id: "K8-01-20-01",
        title: "1.20.1 — Vocabulary",
        file: "./audio/K8-01-20-01_Vocabulary.mp3"
      },
      bodyHtml: `
        <div class="split-grid split-grid--photo-first">
          <div class="vocab-card">
            <h3 class="vocab-card-title">Signpost (<strong>Sequence</strong>) Words</h3>
            <p class="vocab-card-sub">Liafuan Sinál (Sekuénsia)</p>
            <table class="phrase-table">
              <thead><tr><th>Step</th><th>English</th><th>Tetun</th></tr></thead>
              <tbody>
                <tr><td>1</td><td><span class="vowel-dot-row"><img src="./images/vowels/purple-shirt.png" class="vowel-dot-img" alt=""> First,</span></td><td class="phrase-tet">Dahuluk,</td></tr>
                <tr><td>2 or 3</td><td><span class="vowel-dot-row"><img src="./images/vowels/red-pepper.png" class="vowel-dot-img" alt=""> Then,</span></td><td class="phrase-tet">Tuirmai,</td></tr>
                <tr><td>2 or 3</td><td><span class="vowel-dot-row"><img src="./images/vowels/red-pepper.png" class="vowel-dot-img" alt=""> Next,</span></td><td class="phrase-tet">Hafoin,</td></tr>
                <tr><td>4</td><td><span class="vowel-dot-row"><img src="./images/vowels/white-tie.png" class="vowel-dot-img" alt=""> Finally,</span></td><td class="phrase-tet">Ikusliu,</td></tr>
              </tbody>
            </table>
          </div>
          <figure class="photo-frame">
            <img src="./images/p1-l20/signpost.jpg" alt="Wooden signpost reading First, Then, Next, Finally." loading="lazy">
          </figure>
        </div>
        <p class="practice-lead" style="margin-top:14px;">
          Observe that “then” and “next” have similar meanings, just like Tetun.
          <span class="practice-lead-tet">Nota katak “then” no “next” iha signifikadu hanesan, hanesan mós iha Tetun.</span>
        </p>
      `
    },
    {
      id: "1.20.2",
      type: "custom-html",
      labelEn: "1.20.2 Vocabulary",
      icons: ["listen", "repeat", "draw"],
      instructionEn: "Listen and repeat. Then draw in your notebook.",
      instructionTet: "Rona no repete. Tuirmai dezeña iha kadernu.",
      audio: {
        id: "K8-01-20-02",
        title: "1.20.2 — Vocabulary",
        file: "./audio/K8-01-20-02_Vocabulary.mp3"
      },
      bodyHtml: `
        <div class="vocab-card" style="max-width:600px;">
          <h3 class="vocab-card-title"><strong>Shapes</strong> and sizes</h3>
          <p class="vocab-card-sub">Forma no medida</p>

          <div class="shapes-row">
            <div class="shape-item">
              <svg width="56" height="56" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="24" fill="#9B4D8C"/></svg>
              <span class="shape-label-row"><img src="./images/vowels/purple-shirt.png" class="vowel-dot-img" alt="">circle</span>
            </div>
            <div class="shape-item">
              <svg width="56" height="56" viewBox="0 0 60 60" aria-hidden="true"><rect x="7" y="7" width="46" height="46" fill="#B83227"/></svg>
              <span class="shape-label-row"><img src="./images/vowels/red-pepper.png" class="vowel-dot-img" alt="">square</span>
            </div>
            <div class="shape-item">
              <svg width="56" height="56" viewBox="0 0 60 60" aria-hidden="true"><polygon points="30,6 55,52 5,52" fill="#216E8C"/></svg>
              <span class="shape-label-row"><img src="./images/vowels/white-tie.png" class="vowel-dot-img" alt="">triangle</span>
            </div>
          </div>

          <div class="shapes-row">
            <div class="shape-item">
              <svg width="56" height="56" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="34" r="7" fill="#182230"/></svg>
              <span class="shape-label-row"><img src="./images/vowels/auburn-dog.png" class="vowel-dot-img" alt="">small</span>
            </div>
            <div class="shape-item">
              <svg width="56" height="56" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="32" r="14" fill="#182230"/></svg>
              <span class="shape-label-row"><img src="./images/vowels/green-tea.png" class="vowel-dot-img" alt="">medium</span>
            </div>
            <div class="shape-item">
              <svg width="56" height="56" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="22" fill="#182230"/></svg>
              <span class="shape-label-row"><img src="./images/vowels/olive-sock.png" class="vowel-dot-img" alt="">big</span>
            </div>
          </div>

          <div class="shapes-row">
            <div class="shape-item">
              <svg width="56" height="56" viewBox="0 0 60 60" aria-hidden="true"><rect x="10" y="10" width="40" height="40" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/><circle cx="30" cy="30" r="8" fill="#182230"/></svg>
              <span class="shape-label-row"><img src="./images/vowels/silver-pin.png" class="vowel-dot-img" alt="">in</span>
            </div>
            <div class="shape-item">
              <svg width="56" height="56" viewBox="0 0 60 60" aria-hidden="true"><rect x="10" y="16" width="40" height="36" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/><circle cx="30" cy="11" r="8" fill="#182230"/></svg>
              <span class="shape-label-row"><img src="./images/vowels/olive-sock.png" class="vowel-dot-img" alt="">on</span>
            </div>
            <div class="shape-item">
              <svg width="56" height="56" viewBox="0 0 60 60" aria-hidden="true"><rect x="10" y="6" width="40" height="36" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2"/><circle cx="30" cy="49" r="8" fill="#182230"/></svg>
              <span class="shape-label-row"><img src="./images/vowels/cup-of-mustard.png" class="vowel-dot-img" alt="">under</span>
            </div>
          </div>
        </div>
      `
    },
    {
      id: "1.20.3",
      type: "custom-html",
      labelEn: "1.20.3 Listening",
      icons: ["draw"],
      instructionEnHtml: "Listen and <strong>draw</strong> what you hear.",
      instructionTetHtml: "Rona no <strong>dezeña</strong> saida mak ó rona.",
      audio: {
        id: "K8-01-20-03",
        title: "1.20.3 — Listening",
        file: "./audio/K8-01-20-03_Listening.mp3"
      },
      bodyHtml: `
        <figure class="photo-frame" style="max-width:460px;margin:0 auto;">
          <img src="./images/p1-l20/listen-draw.jpg" alt="Hand drawing with a pencil in a notebook." loading="lazy">
        </figure>
      `
    },
    {
      id: "1.20.4",
      type: "game",
      labelEn: "1.20.4 Game",
      gameTitle: "Remote Control",
      photoFirst: true,
      photo: {
        src: "./images/p1-l20/remote-control.jpg",
        alt: "Two students playing Remote Control, one acting out a command with a ruler."
      },
      steps: [
        { enHtml: "Work with a partner. Student <strong>A</strong> is the “Controller”. Student <strong>B</strong> is the “Actor”.", tetHtml: "Estudante A sai “Kontroladór”. Estudante B sai “Atór”." },
        { enHtml: "The Controller gives a 3-step instruction using classroom objects.", tetHtml: "Kontroladór fó instrusaun ho pasu 3 hodi uza sasán klase." }
      ],
      exampleHtml: `
        <div class="split-grid" style="max-width:640px;margin:16px auto 0;">
          <div class="dialogue-card">
            <div style="text-align:center;margin-bottom:10px;"><span class="speaker-badge speaker-badge--a">A</span></div>
            <p style="margin:0 0 12px;text-align:center;">First, pick up your ruler.<br>Then, put it on your head.<br>Finally, say, “It is a ruler!”</p>
            <div style="text-align:center;margin-bottom:6px;"><span class="speaker-badge speaker-badge--b">B</span></div>
            <p style="margin:0;text-align:center;">[Does the actions.]<br><em style="color:var(--text-tetun);">[Halo asaun sira.]</em></p>
          </div>
          <div class="vocab-card" style="width:100%;">
            <h3 class="vocab-card-title">Useful words:</h3>
            <p class="vocab-card-sub">Liafuan util:</p>
            <div class="vocab-list-grid">
              <div class="vocab-list-row"><img src="./images/vowels/silver-pin.png" class="vowel-dot-img" alt=""><span><strong>pick up</strong> : <em>foti</em></span></div>
              <div class="vocab-list-row"><img src="./images/vowels/cup-of-mustard.png" class="vowel-dot-img" alt=""><span><strong>put</strong> : <em>tau</em></span></div>
            </div>
          </div>
        </div>
      `
    }
  ]
};
