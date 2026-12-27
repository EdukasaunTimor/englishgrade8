window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-22-24"] = {
  period: 1,
  lesson: "22-24",
  type: "assessment",
  code: "P1 L22–24 · A2",
  pages: "44–49",
  titleEn: "Assessment 2: English in My Community",
  titleTet: "Avaliasaun 2: Inglés iha Ha’u-nia Komunidade",
  offlineAssets: [
    "./lessons/p1/a02.js",
    "./images/p1-a2/notebook-cover.jpg",
    "./images/p1-a2/survey-clipboard.png",
    "./audio/K8-01-21-04_Dialogue.mp3"
  ],
  activities: [
    {
      id: "A2.1",
      labelEn: "A2.1 English around us",
      icons: ["speak"],
      instructionEnHtml: "Raise your hand and answer!",
      instructionTetHtml: "Foti liman no hatán!",
      bodyHtml: `
        <div class="split-grid" style="align-items:center;">
          <div class="question-bubble-banner" style="margin:0 auto;">
            <span class="question-bubble-en">Who can <strong>find</strong> three English words in the classroom right now?</span>
            <span class="question-bubble-tet">Sé mak bele <strong>hetan</strong> liafuan Inglés tolu iha sala-aula agora?</span>
          </div>
          <figure style="max-width:210px;margin:0 auto;text-align:center;">
            <img src="./images/p1-a2/notebook-cover.jpg" alt="Yellow and blue notebook with the English words NOTE BOOK, NAME, CLASS, SCHOOL." loading="lazy" style="border-radius:12px;box-shadow:var(--shadow-card);margin:0 auto;">
          </figure>
        </div>
      `
    },
    {
      id: "A2.2",
      labelEn: "A2.2 Survey tool",
      icons: ["write", "read"],
      instructionEnHtml: "Read the text. Then copy the “Three Questions” in your notebook.",
      instructionTetHtml: "Lee testu ne’e. Tuirmai kopia “Pergunta Tolu” iha kadernu.",
      bodyHtml: `
        <div class="survey-tool-card">
          <div class="survey-tool-intro">
            <p><strong>Congratulations!</strong> <em>Parabéns!</em></p>
            <p>For your next assessment, you will be a <strong>“Language Detective”</strong>!<br><em>Ba imi-nia avaliasaun tuirmai, imi sei sai “Detetive Lian”!</em></p>
            <p>Your job is to learn how people use English in your community.<br><em>Imi-nia knaar mak buka-hatene oinsá ema uza Inglés iha imi-nia komunidade.</em></p>
            <p>Here are <strong>“Three Questions”</strong> to help you:<br><em>Ne’e mak “Pergunta Tolu” atu tulun imi:</em></p>
          </div>
          <table class="survey-table">
            <tbody>
              <tr>
                <td rowspan="2" class="survey-q-cell"><strong>1. Do you use English in your daily life?</strong><em>Ita-Boot uza lian Inglés iha moris loron-loron?</em></td>
                <td class="survey-opt-cell">Yes</td>
                <td class="survey-tally-cell"></td>
              </tr>
              <tr>
                <td class="survey-opt-cell">No</td>
                <td class="survey-tally-cell"></td>
              </tr>
              <tr>
                <td rowspan="4" class="survey-q-cell"><strong>2. Where do you see English most?</strong><em>Iha ne’ebé mak Ita-Boot haree Inglés barak liu?</em></td>
                <td class="survey-opt-cell">Internet</td>
                <td class="survey-tally-cell"></td>
              </tr>
              <tr>
                <td class="survey-opt-cell">Shops</td>
                <td class="survey-tally-cell"></td>
              </tr>
              <tr>
                <td class="survey-opt-cell">Work/School</td>
                <td class="survey-tally-cell"></td>
              </tr>
              <tr>
                <td class="survey-opt-cell">Other</td>
                <td class="survey-tally-cell"></td>
              </tr>
              <tr>
                <td rowspan="3" class="survey-q-cell"><strong>3. Do you think English is important for our country?</strong><em>Tuir Ita-Boot nia hanoin, Inglés importante ba ita-nia rai ka lae?</em></td>
                <td class="survey-opt-cell">Yes</td>
                <td class="survey-tally-cell"></td>
              </tr>
              <tr>
                <td class="survey-opt-cell">No</td>
                <td class="survey-tally-cell"></td>
              </tr>
              <tr>
                <td class="survey-opt-cell">Maybe</td>
                <td class="survey-tally-cell"></td>
              </tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      id: "A2.3",
      labelEn: "A2.3 Dialogue",
      icons: ["listen", "write"],
      instructionEnHtml: "Listen and copy the dialogue.",
      instructionTetHtml: "Rona no kopia diálogu ne’e.",
      audio: {
        id: "K8-01-21-04",
        title: "A2.3 — Dialogue: English for surveys",
        file: "./audio/K8-01-21-04_Dialogue.mp3"
      },
      bodyHtml: `
        <div class="split-grid" style="align-items:center;">
          <div class="dialogue-card">
            <div class="dialogue-card-header">
              <h3 class="dialogue-card-title">English for surveys</h3>
              <p class="dialogue-card-sub">Inglés ba survei sira</p>
            </div>
            <ul class="dialogue-lines">
              <li class="dialogue-line">
                <div class="speaker-col"><span class="speaker-badge speaker-badge--a" aria-label="Person A">A</span></div>
                <div class="line-text"><span class="line-en">Excuse me, I’m a student. Can I ask you<sup>1</sup> three questions for my English project?</span></div>
              </li>
              <li class="dialogue-line">
                <div class="speaker-col"><span class="speaker-badge speaker-badge--b" aria-label="Person B">B</span></div>
                <div class="line-text"><span class="line-en">Sure!</span></div>
              </li>
              <li class="dialogue-line">
                <div class="speaker-col"><span class="speaker-badge speaker-badge--a" aria-label="Person A">A</span></div>
                <div class="line-text"><span class="line-en"><em>[Asks the “Three Questions”.]</em></span></div>
              </li>
              <li class="dialogue-line">
                <div class="speaker-col"><span class="speaker-badge speaker-badge--a" aria-label="Person A">A</span></div>
                <div class="line-text"><span class="line-en">Thank you for your time!<sup>2</sup> Have a nice day.</span></div>
              </li>
            </ul>
            <ul class="dialogue-footnotes">
              <li><strong>1</strong> Can I ask you…? : <em>Ha’u bele husu…?</em></li>
              <li><strong>2</strong> Thank you for your time. : <em>Obrigadu ba Ita-nia tempu.</em></li>
            </ul>
          </div>
          <figure style="max-width:200px;margin:0 auto;text-align:center;">
            <img src="./images/p1-a2/survey-clipboard.png" alt="Survey clipboard with checkmarks" loading="lazy" style="margin:0 auto;">
          </figure>
        </div>
      `
    },
    {
      id: "A2.4",
      labelEn: "A2.4 Practice",
      leadLines: [
        { enHtml: "Work with a partner.", tetHtml: "Serbisu ho kolega." },
        { enHtml: "Student <strong>A</strong> is the “Detective”. Student <strong>B</strong> is a local person.", tetHtml: "Estudante A sai “Detetive”. Estudante B sai ema lokál." }
      ],
      subTasks: [
        {
          icon: "speak",
          enHtml: "Use the survey dialogue. Ask the “Three Questions”.",
          tetHtml: "Uza diálogu survei nian. Husu “Pergunta Tolu”."
        },
        {
          icon: "write",
          enHtml: "Make a <strong>tally</strong> for each answer.",
          tetHtml: "<strong>Hatadak</strong> (tau marka) resposta ida-idak."
        }
      ],
      bodyHtml: `
        <div class="survey-example-wrap">
          <div class="survey-example-badge">EXAMPLE · EZEMPLU</div>
          <table class="survey-table survey-table--example">
            <tbody>
              <tr>
                <td rowspan="2" class="survey-q-cell"><strong>1. Do you use English in your daily life?</strong><em>Ita-Boot uza lian Inglés iha moris loron-loron?</em></td>
                <td class="survey-opt-cell">Yes</td>
                <td class="survey-tally-cell survey-tally-marks">|||</td>
              </tr>
              <tr>
                <td class="survey-opt-cell">No</td>
                <td class="survey-tally-cell survey-tally-marks">||</td>
              </tr>
              <tr>
                <td rowspan="4" class="survey-q-cell"><strong>2. Where do you see English most?</strong><em>Iha ne’ebé mak Ita-Boot haree Inglés barak liu?</em></td>
                <td class="survey-opt-cell">Internet</td>
                <td class="survey-tally-cell survey-tally-marks">|||</td>
              </tr>
              <tr>
                <td class="survey-opt-cell">Shops</td>
                <td class="survey-tally-cell survey-tally-marks">||||</td>
              </tr>
              <tr>
                <td class="survey-opt-cell">Work/School</td>
                <td class="survey-tally-cell survey-tally-marks">|||</td>
              </tr>
              <tr>
                <td class="survey-opt-cell">Other</td>
                <td class="survey-tally-cell survey-tally-marks"></td>
              </tr>
              <tr>
                <td rowspan="3" class="survey-q-cell"><strong>3. Do you think English is important for our country?</strong><em>Tuir Ita-Boot nia hanoin, Inglés importante ba ita-nia rai ka lae?</em></td>
                <td class="survey-opt-cell">Yes</td>
                <td class="survey-tally-cell survey-tally-marks"><span class="tally-five">||||</span></td>
              </tr>
              <tr>
                <td class="survey-opt-cell">No</td>
                <td class="survey-tally-cell survey-tally-marks"></td>
              </tr>
              <tr>
                <td class="survey-opt-cell">Maybe</td>
                <td class="survey-tally-cell survey-tally-marks"></td>
              </tr>
            </tbody>
          </table>
        </div>
      `
    }
  ],
  taskSheet: {
    en: {
      heading: "Assessment 2 Tasks (Lessons 22–24): Presentation: English in My Community",
      objectiveTitle: "Objective:",
      objective: "To practice conducting a field survey in English as a “Language Detective”. This involves preparing survey questions, using polite etiquette to interview community members, recording data, and summarizing the findings to present to the class.",
      situationTitle: "Situation:",
      situation: "Students act as “Community Detectives” to investigate how English is used in their daily environment. After practicing the methodology inside the classroom, they must go out into their community (or home) to collect real data and report back on their findings.",
      tasksTitle: "Tasks:",
      groups: [
        {
          title: "Phase 1: In-Class Preparation",
          bullets: [
            "<strong>Copy</strong> the “Three Questions” and the survey dialogue into notebooks.",
            "<strong>Practice</strong> asking the questions and <strong>making a tally</strong> of the answers with a partner."
          ]
        },
        {
          title: "Phase 2: Field Work (Homework)",
          bullets: [
            "<strong>Conduct the survey:</strong> Outside of class, use the “Three Questions” to interview at least 5 people in the community. This can include family members, neighbors, or friends.",
            "<strong>Record data:</strong> Use the tally method learned in class to record the answers in the notebook."
          ]
        },
        {
          title: "Phase 3: Reporting Results",
          bullets: [
            "<strong>Write a summary:</strong> Prepare a simple summary of the survey results in the notebook using the following sentence structures:<br>• “I asked the 3 questions to 5 people.”<br>• “Here is what they said…”",
            "<strong>Present results:</strong> Read the survey results aloud to the class."
          ]
        }
      ]
    },
    tet: {
      heading: "Tarefa Avaliasaun 2 (Lisaun 22–24): Aprezentasaun: Inglés iha Ha’u-nia Komunidade",
      objectiveTitle: "Objetivu:",
      objective: "Atu pratika hala’o survei iha komunidade nu’udar “Detetive Lian”. Ida-ne’e envolve prepara pergunta survei nian, uza hahalok respeitozu hodi intervista ema komunidade nian, rejista dadus, no halo rezumu kona-ba rezultadu atu aprezenta ba klase.",
      situationTitle: "Situasaun:",
      situation: "Estudante sira atua nu’udar “Detetive Komunidade” atu investiga oinsá ema uza Inglés iha sira-nia ambiente loron-loron. Hafoin pratika metodolojia iha sala laran, sira tenke sai ba sira-nia komunidade (ka uma) atu halibur dadus loloos no relata fali sira-nia rezultadu.",
      tasksTitle: "Knaar:",
      groups: [
        {
          title: "Faze 1: Preparasaun iha Klase",
          bullets: [
            "<strong>Kopia</strong> “Pergunta Tolu” no diálogu survei nian ba kadernu.",
            "<strong>Pratika husu pergunta</strong> no <strong>hatadak (tau marka) resposta</strong> ho kolega."
          ]
        },
        {
          title: "Faze 2: Serbisu iha Komunidade (TPC)",
          bullets: [
            "<strong>Hala’o survei:</strong> Iha li’ur, uza “Pergunta Tolu” hodi intervista ema pelumenus na’in-5 iha komunidade. Ne’e bele inklui família, viziñu, ka kolega sira.",
            "<strong>Rejista dadus:</strong> Sura tadak sira ho métodu ne’ebé aprende ona hodi rejista hatán sira iha kadernu."
          ]
        },
        {
          title: "Faze 3: Relata Rezultadu",
          bullets: [
            "<strong>Hakerek rezumu:</strong> Prepara rezumu simples ida kona-ba rezultadu survei iha kadernu uza estrutura fraze tuirmai:<br>• “I asked the 3 questions to 5 people.” (Ha’u husu pergunta tolu ba ema na’in-5.)<br>• “Here is what they said…” (Ne’e mak saida mak sira hatete…)",
            "<strong>Aprezenta rezultadu:</strong> Lee rezultadu survei ho lian maka’as ba klase."
          ]
        }
      ]
    }
  },
  rubric: {
    en: {
      heading: "Assessment 2 Rubric (Lessons 22–24): Presentation: English in My Community",
      colHeader: "Competencies",
      rows: [
        {
          title: "Collaboration",
          question: "Did I work with a partner to prepare?",
          s2: "Worked with a partner and used polite phrases (“Excuse me”, “Thank you”).",
          s1: "Worked with a partner but did not use polite phrases.",
          s0: "Refused to work with a partner."
        },
        {
          title: "Investigation",
          question: "Did I conduct my survey with at least 5 people in my community?",
          s2: "Completed the survey with 5 or more people.",
          s1: "Completed the survey with less than 5 people.",
          s0: "Did not conduct the survey."
        },
        {
          title: "Critical Thinking",
          question: "Did I count the tallies correctly to make my summary?",
          s2: "Correctly counted the tallies and created an accurate summary (e.g., “2 people said Yes”).",
          s1: "Collected the data but struggled to summarize it into sentences (e.g., the numbers don’t match).",
          s0: "Did not record data or could not summarize the findings at all."
        },
        {
          title: "Communication: Speaking",
          question: "Did I speak loudly when I read my results to the class?",
          s2: "Presented survey results to the class clearly and loudly.",
          s1: "Read the results to the class but was quiet or difficult to understand.",
          s0: "Did not present the results to the class."
        },
        {
          title: "Communication: Writing",
          question: "Did I use correct spelling and punctuation?",
          s2: "Copied the “3 Questions” and wrote the summary sentences with correct spelling and punctuation.",
          s1: "Made some spelling mistakes in the summary or forgot question marks, but the meaning is clear.",
          s0: "Writing is illegible or the summary sentences are not formed correctly."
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
      heading: "Grella Avaliasaun 2 (Lisaun 22–24): Aprezentasaun: Inglés iha Ha’u-nia Komunidade",
      colHeader: "Kompeténsia sira",
      rows: [
        {
          title: "Kolaborasaun",
          question: "Serbisu hamutuk ho kolega hodi prepara?",
          s2: "Serbisu hamutuk ho kolega no uza fraze respeitu nian (“Excuse me”, “Thank you”).",
          s1: "Serbisu hamutuk ho kolega maibé la uza fraze respeitu nian.",
          s0: "Lakohi serbisu hamutuk ho kolega."
        },
        {
          title: "Investigasaun",
          question: "Hala’o survei ho ema pelumenus na’in-5 iha komunidade?",
          s2: "Kompleta survei ho ema na’in-5 ka liu.",
          s1: "Kompleta survei ho ema menus husi na’in-5.",
          s0: "La hala’o survei."
        },
        {
          title: "Hanoin Krítiku",
          question: "Sura tadak ho loloos atu halo rezumu?",
          s2: "Sura riska (tallies) ho loloos no kria rezumu ne’ebé presizu (ez: “2 people said Yes”).",
          s1: "Halibur dadus maibé susar atu rezumu ba fraze (ez: númeru la hanesan / kontradis).",
          s0: "La rejista dadus ka labele rezumu rezultadu."
        },
        {
          title: "Komunikasaun: Ko’alia",
          question: "Ko’alia ho lian maka’as bainhira lee rezultadu ba klase?",
          s2: "Aprezenta rezultadu survei ba klase ho klaru no lian maka’as.",
          s1: "Lee rezultadu ba klase maibé lian neineik ka susar atu komprende.",
          s0: "La aprezenta rezultadu ba klase."
        },
        {
          title: "Komunikasaun: Hakerek",
          question: "Uza ortografia no pontuasaun loloos?",
          s2: "Kopia “Pergunta 3” no hakerek fraze rezumu ho ortografia no pontuasaun loloos.",
          s1: "Halo sala ortografia balu iha rezumu ka haluha pontu interrogasaun, maibé signifikadu klaru.",
          s0: "Eskrita susar atu lee ka fraze rezumu la forma ho loloos."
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
