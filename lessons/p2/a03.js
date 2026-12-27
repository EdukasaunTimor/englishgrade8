window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-10-12"] = {
  period: 2,
  lesson: "10-12",
  type: "assessment",
  code: "P2 L10–12 · A3",
  pages: "82–87",
  titleEn: "Assessment 3: Our Survival List",
  titleTet: "Avaliasaun 3: Ita-nia Lista Sobrevivénsia",
  offlineAssets: [
    "./lessons/p2/a03.js",
    "./images/p2-a3/plane-crash.jpg",
    "./images/p2-a3/rope.jpg"
  ],
  activities: [
    {
      id: "A3-1",
      labelEn: "A3 Part 1",
      icons: ["read"],
      instructionEnHtml: "Read the text.",
      instructionTetHtml: "Lee testu ne’e.",
      bodyHtml: `
        <div class="reading-prose-card" style="margin-bottom:16px;">
          <p>Oh no! Your plane crashed<sup>1</sup> on a tropical island<sup>2</sup>. You are safe<sup>3</sup>, but you have nothing<sup>4</sup>. To stay alive<sup>5</sup>, you need to find or build<sup>6</sup> things. The problem? You must<sup>7</sup> communicate your needs<sup>8</sup> in English to your group to survive!</p>
        </div>
        <figure class="photo-frame" style="max-width:580px;margin:0 auto 16px;">
          <img src="./images/p2-a3/plane-crash.jpg" alt="Students stranded safely on a tropical island beach near a small crashed plane." loading="lazy">
        </figure>
        <div class="info-callout-box">
          <p style="margin:0 0 8px;"><strong>As a class, brainstorm<sup>9</sup> what you need to survive!</strong></p>
          <p style="margin:0 0 6px;"><strong>Q:</strong> What do we need to survive? &nbsp;&nbsp; <strong>A:</strong> I think we need…</p>
          <p style="margin:0;"><em>Ask your teacher to help translate!</em><br>
          <strong>Q:</strong> What is _______________ in English? &nbsp;OR&nbsp; <strong>Q:</strong> How do you say ___________ in English?</p>
        </div>
        <ul class="lesson-footnotes">
          <li><strong>1</strong> plane crashed : <em>aviaun monu</em></li>
          <li><strong>2</strong> tropical island : <em>illa tropikál</em></li>
          <li><strong>3</strong> safe : <em>seguru</em></li>
          <li><strong>4</strong> have nothing : <em>la iha buat ida</em></li>
          <li><strong>5</strong> stay alive : <em>moris</em></li>
          <li><strong>6</strong> build : <em>harii</em></li>
          <li><strong>7</strong> must : <em>tenke</em></li>
          <li><strong>8</strong> need : <em>presiza</em></li>
          <li><strong>9</strong> brainstorm : <em>hamanas kakutak</em></li>
        </ul>
      `
    },
    {
      id: "A3-2",
      labelEn: "A3 Part 2",
      icons: ["write", "speak", "draw"],
      instructionEnHtml: "Write three things you need and why.<sup>10</sup>",
      instructionTetHtml: "Hakerek sasán tolu ne’ebé ó presiza no tanbasá.",
      bodyHtml: `
        <div class="dialogue-card" style="max-width:600px;margin:0 auto 16px;">
          <ol class="practice-list" style="margin:0;">
            <li class="practice-item">We need <input type="text" class="blank-input blank-input--inline" placeholder="item 1" aria-label="Survival item 1"> because <input type="text" class="blank-input" placeholder="reason" aria-label="Reason 1">.</li>
            <li class="practice-item">We need <input type="text" class="blank-input blank-input--inline" placeholder="item 2" aria-label="Survival item 2"> because <input type="text" class="blank-input" placeholder="reason" aria-label="Reason 2">.</li>
            <li class="practice-item">We need <input type="text" class="blank-input blank-input--inline" placeholder="item 3" aria-label="Survival item 3"> because <input type="text" class="blank-input" placeholder="reason" aria-label="Reason 3">.</li>
          </ol>
        </div>
        <div class="info-callout-box">
          <p style="margin:0 0 8px;"><strong>Discuss in groups of 3.</strong> In English, share your ideas with your partners. As a group, choose<sup>11</sup> the 3 most important<sup>12</sup> things. One thing per person.<sup>13</sup></p>
          <p style="margin:0;"><strong>Draw the things on your poster.</strong> Write your sentence and your name: <em>“We need a / an … because … .”</em></p>
        </div>
        <figure style="max-width:220px;margin:14px auto 0;text-align:center;">
          <img src="./images/p2-a3/rope.jpg" alt="Coil of rope — example survival item" loading="lazy" style="border-radius:10px;margin:0 auto;">
        </figure>
        <ul class="lesson-footnotes">
          <li><strong>10</strong> why : <em>tansá</em> — because : <em>tanba</em></li>
          <li><strong>11</strong> choose : <em>hili</em></li>
          <li><strong>12</strong> most important : <em>importante liu</em></li>
          <li><strong>13</strong> one thing per person : <em>buat ida ba ema ida-idak</em></li>
        </ul>
      `
    },
    {
      id: "A3-3",
      labelEn: "A3 Part 3",
      icons: ["speak"],
      instructionEnHtml: "Present your poster to the class. Each student must talk about one item.",
      instructionTetHtml: "Aprezenta imi-nia poster ba klase. Estudante ida-idak tenke ko’alia kona-ba buat ida."
    }
  ],
  taskSheet: {
    en: {
      heading: "Assessment 3 Tasks (Lessons 10–12): Our Survival List",
      objectiveTitle: "Objective:",
      objective: "Students will collaborate to select essential survival items using new vocabulary. They will demonstrate individual writing skills by justifying their choices and oral skills by presenting their decisions.",
      situationTitle: "Situation (for the student):",
      situation: "The Crash: Your plane crashed on a tropical island. You are safe, but you have nothing. To stay alive, you need to find or build things. The problem? You must communicate your needs in English to your team to survive!",
      tasksTitle: "Tasks:",
      groups: [
        {
          title: "The Brainstorm (Class and Individual)",
          bullets: [
            "As a class, brainstorm “Survival Needs” vocabulary. Use the Word List in the back of the book or ask your teacher to help translate.",
            "In your notebook, define the most important words (e.g., <em>shelter : mahon</em>, <em>water filter : filtru bee</em>, <em>flint : fatuk-ahi</em>).",
            "Write about three things you think are important to survive (e.g., “We need … because … .”)."
          ]
        },
        {
          title: "The Team Meeting (Groups of 3)",
          bullets: [
            "Discuss your survival list in English.",
            "Choose the 3 most important things. One thing per person.",
            "Draw a poster and write your sentence under your thing."
          ]
        },
        {
          title: "The Survivor’s List",
          bullets: [
            "Present your group’s list to the class. Each person should talk about one item."
          ]
        }
      ]
    },
    tet: {
      heading: "Tarefa Avaliasaun 3 (Lisaun 10–12): Ita-nia Lista Sobrevivénsia",
      objectiveTitle: "Objetivu:",
      objective: "Estudante sira sei serbisu hamutuk hodi hili sasán importante ba sobrevivénsia (moris) hodi uza vokabuláriu foun. Estudante ida-idak sei hatudu kbiit hakerek liuhosi justifika buat ne’ebé hili, no kbiit ko’alia hodi aprezenta sira-nia desizaun.",
      situationTitle: "Situasaun (ba estudante sira):",
      situation: "Aviaun Monu: Ita-nia aviaun monu iha illa tropikál ida. Ita seguru, maibé ita la iha buat ida. Atu moris, ita presiza buka ka harii buat ruma. Problema mak: Ita tenke uza lian Inglés hodi komunika ho ita-nia ekipa atubele moris!",
      tasksTitle: "Knaar:",
      groups: [
        {
          title: "Hanoin hamutuk (Klase no Individuál)",
          bullets: [
            "Nu’udar klase ida, hamanas kakutak kona-ba vokabuláriu “Nesesidade ba Sobrevivénsia”. Uza Word List (Lista Liafuan) iha livru kotuk ka husu ba manorin atu tulun tradús.",
            "Iha kadernu, fó definisaun ba liafuan sira-ne’ebé importante liu (ezemplu, <em>mahon: shelter</em>, <em>filtru bee: water filter</em>, <em>fatuk-ahi: flint</em>).",
            "Hakerek iha Inglés kona-ba buat tolu ne’ebé ó hanoin importante atubele sobrevive. Ezemplu, “We need … because … .” (“Ita presiza … tanba … .”)."
          ]
        },
        {
          title: "Enkontru Grupu (Grupu na’in-3)",
          bullets: [
            "Diskute imi-nia lista sobrevivénsia nian iha lian Inglés.",
            "Hili buat 3 ne’ebé importante liu. Buat ida ba ema ida-idak.",
            "Dezeña poster (kartás) no hakerek imi-nia fraze iha sasán okos."
          ]
        },
        {
          title: "Lista Sobrevivente nian",
          bullets: [
            "Aprezenta imi-nia grupu nia lista ba klase. Ema ida-idak tenke ko’alia kona-ba buat ida."
          ]
        }
      ]
    }
  },
  rubric: {
    en: {
      heading: "Assessment 3 Rubric: Our Survival List",
      colHeader: "Competencies",
      rows: [
        {
          title: "Collaboration",
          question: "Did I help my group choose the items using English words?",
          s2: "Student listens to partners and uses English frames to agree or disagree.",
          s1: "Student works with the group but is mostly passive.",
          s0: "Student does not participate in the group discussion."
        },
        {
          title: "Critical Thinking",
          question: "Did I think about what we need first to stay alive?",
          s2: "Student can explain why an item is a priority (e.g., “Water is first, then fire”).",
          s1: "Student chooses items but cannot logically explain the priority.",
          s0: "Choice of items seems random or lacks survival logic."
        },
        {
          title: "Creative Thinking",
          question: "Did I help my group find a “new” way to use an item?",
          s2: "Student suggests clever or practical uses for items.",
          s1: "Student follows instructions but adds no original ideas.",
          s0: "Minimal effort shown in the “Survivor’s List.”"
        },
        {
          title: "Communication: Writing",
          question: "Did I write my 3 sentences clearly and check my spelling?",
          s2: "Writes 3 sentences with correct spelling of new vocab and basic grammar.",
          s1: "Writes 1–2 sentences; several spelling or grammar errors.",
          s0: "No writing produced or writing is illegible."
        },
        {
          title: "Communication: Speaking",
          question: "Did I use the “New Vocabulary” when I spoke to the class?",
          s2: "Speaks clearly using new words (e.g., forage, purify) during the presentation.",
          s1: "Presents the items but uses very simple words (e.g., water, fire).",
          s0: "Student does not speak during the group presentation."
        }
      ],
      scoringTitle: "Scoring",
      scoring: [
        { range: "9–10 points:", label: "Exceeds defined criteria" },
        { range: "6–8 points:", label: "Meets defined criteria" },
        { range: "3–5 points:", label: "Approaching defined criteria" },
        { range: "0–2 points:", label: "Not yet meeting defined criteria" }
      ]
    },
    tet: {
      heading: "Grella Avaliasaun 3: Ita-nia Lista Sobrevivénsia",
      colHeader: "Kompeténsia sira",
      rows: [
        {
          title: "Kolaborasaun",
          question: "Ajuda grupu hili sasán sira hodi uza liafuan Inglés ka lae?",
          s2: "Estudante rona parseiru no uza Inglés hodi konkorda ka la konkorda.",
          s1: "Estudante serbisu hamutuk maibé ko’alia barak liu iha Tetun.",
          s0: "Estudante la hola parte iha diskusaun grupu."
        },
        {
          title: "Hanoin Krítiku",
          question: "Hanoin kona-ba buat ne’ebé presiza tebes atu moris ka lae?",
          s2: "Estudante bele esplika tanbasá sasán ne’e importante (ezemplu: “Bee uluk, depois ahi”).",
          s1: "Estudante hili sasán maibé labele esplika razaun ho lójika.",
          s0: "Hili sasán naran-de’it ka la iha lójika sobrevivénsia."
        },
        {
          title: "Kriatividade",
          question: "Ajuda grupu buka dalan “foun” hodi uza sasán ruma ka lae?",
          s2: "Estudante fó hanoin foun oinsá uza sasán ka dezeña “Mapa Sobrevivénsia” ne’ebé moos.",
          s1: "Estudante tuir de’it instrusaun, la iha hanoin foun ruma.",
          s0: "Esforsu uitoan de’it iha “Lista Sobrevivente”."
        },
        {
          title: "Komunikasaun: Hakerek",
          question: "Hakerek fraze 3 ho moos no ortografia ne’ebé loos ka lae?",
          s2: "Hakerek fraze 3 ho vokabuláriu foun no gramátika ne’ebé loos.",
          s1: "Hakerek fraze 1–2; iha sala barak iha ortografia ka gramátika.",
          s0: "La hakerek buat ida ka manorin la bele lee."
        },
        {
          title: "Komunikasaun: Ko’alia",
          question: "Uza “Vokabuláriu Foun” bainhira ko’alia ba klase ka lae?",
          s2: "Ko’alia moos uza liafuan foun (ezemplu: forage, purify) durante aprezentasaun.",
          s1: "Aprezenta sasán maibé uza de’it liafuan simples (ezemplu: water, fire).",
          s0: "Estudante la ko’alia buat ida durante aprezentasaun."
        }
      ],
      scoringTitle: "Pontuasaun",
      scoring: [
        { range: "Pontu 9–10:", label: "Liu kritériu sira-ne’ebé define ona" },
        { range: "Pontu 6–8:", label: "Prenxe kritériu sira-ne’ebé define ona" },
        { range: "Pontu 3–5:", label: "Hakbesik ba kritériu sira-ne’ebé define ona" },
        { range: "Pontu 0–2:", label: "Seidauk kumpre kritériu sira-ne’ebé define ona" }
      ]
    }
  }
};
