window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["2-22-24"] = {
  period: 2,
  lesson: "22-24",
  type: "assessment",
  code: "P2 L22–24 · A4",
  pages: "106–111",
  titleEn: "Assessment 4: My Family Tree",
  titleTet: "Avaliasaun 4: Ha’u-nia Ai-hun Família",
  offlineAssets: [
    "./lessons/p2/a04.js",
    "./images/p2-a4/family-sketch.jpg",
    "./images/p2-a4/presenting-family-tree.jpg"
  ],
  activities: [
    {
      id: "A4-1",
      labelEn: "A4 Part 1",
      icons: ["speak", "write"],
      instructionEnHtml: "<strong>The Interview (Investigation)</strong> — At home, ask at least four family members: <em>How old are you? Where is your birthplace? What is your job?</em>",
      instructionTetHtml: "Iha uma, husu ba membru família pelumenus na’in-haat: <em>Ita-nia tinan hira? Ita-nia fatin-moris iha ne’ebé? Ita-nia serbisu saida?</em>",
      bodyHtml: `
        <div class="interview-table-scroll">
          <table class="interview-table">
            <thead>
              <tr><th>Information</th><th>Name</th><th>Age</th><th>Place</th><th>Job</th></tr>
            </thead>
            <tbody>
              <tr class="interview-q-row">
                <td><strong>Questions</strong></td>
                <td>What’s your name?</td>
                <td>How old are you?</td>
                <td>Where are you from?</td>
                <td>What’s your job?</td>
              </tr>
              <tr>
                <td><strong>1</strong></td>
                <td><input type="text" class="interview-cell-input" aria-label="Member 1 name"></td>
                <td><input type="text" class="interview-cell-input" aria-label="Member 1 age"></td>
                <td><input type="text" class="interview-cell-input" aria-label="Member 1 place"></td>
                <td><input type="text" class="interview-cell-input" aria-label="Member 1 job"></td>
              </tr>
              <tr>
                <td><strong>2</strong></td>
                <td><input type="text" class="interview-cell-input" aria-label="Member 2 name"></td>
                <td><input type="text" class="interview-cell-input" aria-label="Member 2 age"></td>
                <td><input type="text" class="interview-cell-input" aria-label="Member 2 place"></td>
                <td><input type="text" class="interview-cell-input" aria-label="Member 2 job"></td>
              </tr>
              <tr>
                <td><strong>3</strong></td>
                <td><input type="text" class="interview-cell-input" aria-label="Member 3 name"></td>
                <td><input type="text" class="interview-cell-input" aria-label="Member 3 age"></td>
                <td><input type="text" class="interview-cell-input" aria-label="Member 3 place"></td>
                <td><input type="text" class="interview-cell-input" aria-label="Member 3 job"></td>
              </tr>
              <tr>
                <td><strong>4</strong></td>
                <td><input type="text" class="interview-cell-input" aria-label="Member 4 name"></td>
                <td><input type="text" class="interview-cell-input" aria-label="Member 4 age"></td>
                <td><input type="text" class="interview-cell-input" aria-label="Member 4 place"></td>
                <td><input type="text" class="interview-cell-input" aria-label="Member 4 job"></td>
              </tr>
            </tbody>
          </table>
        </div>
      `
    },
    {
      id: "A4-2",
      labelEn: "A4 Part 2",
      icons: ["draw", "write"],
      instructionEnHtml: "<strong>The Design (Writing &amp; Creative Thinking)</strong> — In class, draw your family tree. For each person, include a drawing, their name, age, birthplace, and job. Then write a paragraph about your family using complete sentences and correct spelling and punctuation.",
      instructionTetHtml: "Iha sala-aula, dezeña imi-nia ai-hun família no hakerek parágrafu ida kona-ba imi-nia família.",
      bodyHtml: `
        <figure class="photo-frame" style="max-width:520px;margin:0 auto 16px;">
          <img src="./images/p2-a4/family-sketch.jpg" alt="Example blue-pen sketch of a Timorese family tree" loading="lazy">
        </figure>
        <div class="notebook-example-card">
          <div class="notebook-example-title">Example: My Family Tree</div>
          <p>This is my family. I am Maria. I’m thirteen years old, and I’m a student in Grade 8. My father is António. He’s 38 years old, and he’s a farmer. …</p>
        </div>
      `
    },
    {
      id: "A4-3",
      labelEn: "A4 Part 3",
      icons: ["speak"],
      instructionEnHtml: "<strong>The Gallery (Speaking)</strong> — Present your poster to the class. Point to each member and describe them clearly. When your teacher asks, “Who is this?”, talk about the family member.",
      instructionTetHtml: "Aprezenta imi-nia poster ba klase. Hatudu ba membru ida-idak no deskreve ida-idak ho momoos.",
      photo: {
        src: "./images/p2-a4/presenting-family-tree.jpg",
        alt: "Student presenting her family tree poster in front of the class."
      }
    }
  ],
  taskSheet: {
    en: {
      heading: "Assessment 4 Tasks (Lessons 22–24): My Family Tree",
      objectiveTitle: "Objective:",
      objective: "Students will demonstrate their ability to collect personal information in English, organize it into a visual family tree, and communicate those findings both in writing and through a spoken presentation.",
      situationTitle: "Situation (for the student):",
      situation: "You are a “Family Reporter.” Your mission is to research your family history. You will interview your relatives to discover their stories, then create a visual “Family Tree” poster to share with your class.",
      tasksTitle: "Tasks:",
      groups: [
        {
          title: "The Interview (Investigation)",
          bullets: [
            "At home, ask at least four family members: <em>How old are you? Where is your birthplace? What is your job?</em>",
            "Take notes in your notebook."
          ]
        },
        {
          title: "The Design (Writing & Creative Thinking)",
          bullets: [
            "In class, draw your family tree. For each person, include a drawing, their name, age, birthplace, and job.",
            "Write a paragraph about your family using complete sentences and correct spelling and punctuation."
          ]
        },
        {
          title: "The Gallery (Speaking)",
          bullets: [
            "Present your poster to the class. Point to each member and describe them clearly."
          ]
        }
      ]
    },
    tet: {
      heading: "Tarefa Avaliasaun 4 (Lisaun 22–24): Ha’u-nia Ai-hun Família",
      objectiveTitle: "Objetivu:",
      objective: "Estudante sira sei hatudu sira-nia kbiit atu halibur informasaun pesoál ho lian Inglés, organiza informasaun ne’e ba “ai-hun família” (family tree) ne’ebé vizuál, no komunika rezultadu sira-ne’e liuhosi hakerek no mós aprezentasaun orál.",
      situationTitle: "Situasaun (ba estudante sira):",
      situation: "Imi mak “Jornalista Família” ida. Imi-nia misaun mak atu halo peskiza kona-ba imi-nia família nia istória. Imi sei halo entrevista ba imi-nia membru família atu koñese sira-nia istória, depois kria poster (kartás) “Ai-hun Família” ida atu aprezenta ba klase.",
      tasksTitle: "Knaar:",
      groups: [
        {
          title: "Entrevista (Investigasaun)",
          bullets: [
            "Iha uma, husu ba membru família pelumenus na’in-haat: <em>How old are you? (Ita-nia tinan hira?)</em> · <em>Where is your birthplace? (Ita-nia fatin-moris iha ne’ebé?)</em> · <em>What is your job? (Ita-nia serbisu saida?)</em>",
            "Anota hatán sira iha kadernu."
          ]
        },
        {
          title: "Dezeñu (Hakerek & Kriatividade)",
          bullets: [
            "Iha sala-aula, dezeña imi-nia ai-hun família. Ba ema ida-idak, inklui dezeñu, sira-nia naran, tinan, fatin-moris, no serbisu.",
            "Hakerek parágrafu ida kona-ba imi-nia família hodi uza fraze ne’ebé kompletu, mós ortografia no pontuasaun ne’ebé loos."
          ]
        },
        {
          title: "Galeria (Ko’alia)",
          bullets: [
            "Aprezenta imi-nia poster (kartás) ba klase. Hatudu ba membru ida-idak no deskreve ida-idak ho momoos."
          ]
        }
      ]
    }
  },
  rubric: {
    en: {
      heading: "Assessment 4 Rubric: My Family Tree",
      colHeader: "Competencies",
      rows: [
        {
          title: "Investigation",
          question: "Did I ask my family members for their information?",
          s2: "Interviewed 4+ members with complete details (age, birthplace, job).",
          s1: "Interviewed 2–3 members; some details missing.",
          s0: "No evidence of interview or data collection."
        },
        {
          title: "Critical Thinking",
          question: "Is my family tree in the correct order?",
          s2: "Correctly organizes family levels (parents → children / siblings).",
          s1: "Family tree is mostly organized, but some connections are confusing.",
          s0: "No clear structure or family logic."
        },
        {
          title: "Creative Thinking",
          question: "Is my poster beautiful, neat, and easy to look at?",
          s2: "Poster is colorful, neat, and uses original drawings/photos to represent people.",
          s1: "Poster is organized but lacks color or creative effort.",
          s0: "Poster is messy or has no visual elements."
        },
        {
          title: "Communication: Writing",
          question: "Did I use the ’s correctly and write full sentences?",
          s2: "Uses “He’s/She’s,” “His/Her,” and “Possessive ’s” correctly with few errors.",
          s1: "Sentences are understandable but have several grammar or spelling mistakes.",
          s0: "Writing is very difficult to understand or missing."
        },
        {
          title: "Communication: Speaking",
          question: "Can I talk about my family without just reading my paper?",
          s2: "Speaks clearly and looks at the audience. Can answer “Who is this?”",
          s1: "Speaks quietly or reads directly from the poster without looking up.",
          s0: "Does not speak or cannot describe the people in the family tree."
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
      heading: "Grella Avaliasaun 4: Ha’u-nia Ai-hun Família",
      colHeader: "Kompeténsia sira",
      rows: [
        {
          title: "Investigasaun",
          question: "Husu membru família sira kona-ba sira-nia informasaun?",
          s2: "Entrevista membru família na’in-4 ba leten ho detalle kompletu (tinan, moris-fatin, serbisu).",
          s1: "Entrevista membru família na’in 2–3; falta detalle balu.",
          s0: "La iha evidénsia kona-ba entrevista ka halibur dadus."
        },
        {
          title: "Hanoin Krítiku",
          question: "Ai-hun família nian tuir orden ne’ebé loos?",
          s2: "Organiza loos nivel família nian (inan-aman → oan / maun-alin).",
          s1: "Ai-hun família organizadu uitoan, maibé ligasaun balu konfuzu.",
          s0: "La iha estrutura klaru ka lójika família nian."
        },
        {
          title: "Kriatividade",
          question: "Kartás furak, moos no fasil atu komprende?",
          s2: "Kartás kór oinoin, moos, no uza dezeñu/fotografia orijinál atu reprezenta ema.",
          s1: "Kartás organizadu maibé falta kór ka esforsu kriativu.",
          s0: "Kartás la moos ka la iha elementu vizuál."
        },
        {
          title: "Komunikasaun: Hakerek",
          question: "Uza apóstrofu (’s) ho loloos no hakerek fraze sira-ne’ebé kompletu?",
          s2: "Uza “He’s/She’s,” “His/Her,” no “Possessive ’s” ho loloos no erru uitoan de’it.",
          s1: "Fraze sira bele komprende maibé iha erru gramátika ka ortografia barak.",
          s0: "Hakerek susar tebes atu komprende ka la iha."
        },
        {
          title: "Komunikasaun: Ko’alia",
          question: "Bele ko’alia kona-ba família la’ós liuhosi lee de’it hosi kartás?",
          s2: "Ko’alia klaru no hateke ba audiénsia. Bele hatán pergunta “Who is this?” (Sé mak ne’e?)",
          s1: "Ko’alia neineik ka lee de’it hosi kartás (la hateke ba oin).",
          s0: "La ko’alia ka la bele esplika ema iha ai-hun família laran."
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
