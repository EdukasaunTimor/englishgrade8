window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["3-17"] = {
  period: 3,
  lesson: 17,
  code: "P3 L17",
  pages: "158–159",
  titleEn: "English Around Us",
  titleTet: "Inglés Iha Ita-nia Sorin",
  offlineAssets: [
    "./lessons/p3/l17.js",
    "./images/p3-l17/sign-no-parking.jpg",
    "./images/p3-l17/sign-come-in.jpg",
    "./images/p3-l17/sign-caution.jpg"
  ],
  sections: [
    {
      id: "3.17.1",
      type: "custom-html",
      labelEn: "3.17.1 Read & Think",
      icons: ["read", "speak"],
      instructionEn: "English is all around us. We can see English words in many places in Timor-Leste — on roads, shops, clothes, and TV! Look at the two types of signs below. How are they different?",
      instructionTet: "Inglés haleu ita. Hateke ba sinál oin rua iha kraik. Lee tabela ne’e ho ó-nia kolega. Oinsá sira lahanesan?",
      bodyHtml: `
        <div class="lang-focus-card">
          <table class="lf-table">
            <thead>
              <tr>
                <th></th>
                <th>Type A: Official signs<br><small><em>(sinál ofisiál)</em></small></th>
                <th>Type B: Shop &amp; Personal signs<br><small><em>(sinál loja no pesoál)</em></small></th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Who makes it?</strong><br><em>Sé mak halo?</em></td>
                <td>The government, police, or airports<br><em>Governu, polísia, ka aeroportu</em></td>
                <td>Shop owners, cafes, hotels, or people<br><em>Na’in ba loja, kafé, otél, ka ema ruma</em></td>
              </tr>
              <tr>
                <td><strong>Why?</strong><br><em>Tanbasá?</em></td>
                <td>To give warnings, help with safety, and show directions<br><em>Hodi fó avizu, fó seguransa, no hatudu dalan</em></td>
                <td>To sell items, get customers, or look cool<br><em>Hodi fa’an sasán, dada kliente, ka haree furak</em></td>
              </tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      id: "3.17.2",
      type: "practice",
      labelEn: "3.17.2 Discuss & Write",
      icons: ["speak", "write"],
      instructionEn: "Look at these pictures. Discuss with a partner and identify whether each sign is Type A or Type B and where we see it.",
      instructionTet: "Haree ba imajen sira-ne’e. Diskute ho kolega no hakerek resposta badak.",
      wordBank: ["A", "B"],
      reusableChips: true,
      questions: [
        { num: 1, thumb: "./images/p3-l17/sign-no-parking.jpg", promptEn: "<strong>Sign 1: NO PARKING</strong> (on a street / <em>iha dalan</em>)", beforeBlank: "Type: ", afterBlank: "", inputType: "tap-chip", answer: "A", ariaLabel: "Sign 1 type" },
        { num: 2, thumb: "./images/p3-l17/sign-come-in.jpg", promptEn: "<strong>Sign 2: COME IN!</strong> (at a restaurant / <em>iha restaurante</em>)", beforeBlank: "Type: ", afterBlank: "", inputType: "tap-chip", answer: "B", ariaLabel: "Sign 2 type" },
        { num: 3, thumb: "./images/p3-l17/sign-caution.jpg", promptEn: "<strong>Sign 3: CAUTION! Slippery when wet</strong> (in a building / <em>iha edifísiu</em>)", beforeBlank: "Type: ", afterBlank: "", inputType: "tap-chip", answer: "A", ariaLabel: "Sign 3 type" }
      ]
    },
    {
      id: "3.17.3",
      type: "custom-html",
      labelEn: "3.17.3 Your turn!",
      icons: ["draw", "write"],
      instructionEn: "Design Your Own! Design a creative sign for your school. Draw it in your notebook.",
      instructionTet: "Dezeña sinál ruma ba ó-nia eskola. Dezeña iha kadernu.",
      bodyHtml: `
        <div class="game-steps-card">
          <h3 class="game-steps-heading">Think about · Hanoin kona-ba:</h3>
          <ul class="game-steps-list">
            <li>Is it an Official Sign or a Shop/Street Sign?<br><em>Ne’e Sinál Ofisiál ka Sinál Loja/Estrada?</em></li>
            <li>What is the name of your room or club?<br><em>Saida mak sala ka klube ne’e nia naran?</em></li>
            <li>Use a cool English word or phrase to make other students want to come inside!<br><em>Uza liafuan Inglés ida-ne’ebé furak hodi dada estudante seluk atu mai laran!</em></li>
          </ul>
        </div>
      `
    }
  ]
};
