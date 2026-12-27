window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-10-12"] = {
  period: 1,
  lesson: "10-12",
  type: "assessment",
  code: "P1 L10–12 · A1",
  pages: "20–25",
  titleEn: "Assessment 1: Our Classroom Contract",
  titleTet: "Avaliasaun 1: Ita-nia Kontratu Sala-aula nian",
  offlineAssets: [
    "./lessons/p1/a01.js",
    "./images/p1-a1/poster-draft.jpg",
    "./images/p1-a1/chalkboard-vote.jpg",
    "./images/p1-a1/cardboard-contract.jpg"
  ],
  activities: [
    {
      id: "A1.1",
      labelEn: "A1.1 Discuss",
      labelTet: "Diskute",
      icons: ["speak"],
      instructionEnHtml: "<strong>Discuss</strong> this question with your teacher.",
      instructionTetHtml: "<strong>Diskute</strong> pergunta ida-ne’e ho imi-nia manorin.",
      questionBubbles: [
        {
          enHtml: "What is a classroom <strong>contract</strong>?",
          tetHtml: "Saida mak <strong>kontratu</strong> sala-aula nian?"
        }
      ]
    },
    {
      id: "A1.2",
      labelEn: "A1.2 Draft",
      labelTet: "Hakerek ezbosu",
      icons: ["speak"],
      instructionEnHtml: "Look at the ideas in Lessons 8 and 9, then discuss in small groups.",
      instructionTetHtml: "Haree ba ideia iha Lisaun 8 no 9, hafoin diskute iha grupu ki’ik.",
      questionBubbles: [
        {
          enHtml: "<strong>What</strong> do you want in your classroom contract?",
          tetHtml: "<strong>Saida</strong> mak imi hakarak iha kontratu sala-aula nian?",
          enHtml2: "<strong>Why</strong> is it important?",
          tetHtml2: "<strong>Tanbasá</strong> mak ida-ne’e importante?"
        }
      ],
      subTasks: [
        {
          icon: "draw",
          enHtml: "<strong>Draw</strong> a group poster.",
          tetHtml: "<strong>Dezeña</strong> poster (kartás) grupu nian."
        },
        {
          icon: "write",
          enHtml: "Each student writes <strong>two</strong> sentences and why they are important.",
          tetHtml: "Estudante ida-idak hakerek fraze <strong>rua</strong> no tansá sira importante."
        }
      ],
      exampleTable: {
        headers: [
          { en: "Ideas for our contract", tet: "Ideia ba ita-nia kontratu" },
          { en: "Why?", tet: "Tanbasá?" },
          { en: "Student", tet: "Estudante" }
        ],
        rows: [
          [
            { en: "Listen to each other.", tet: "Rona malu." },
            { en: "To learn from other people", tet: "Atu aprende husi ema seluk" },
            { en: "(your name)", tet: "(ó-nia naran)" }
          ]
        ]
      },
      photo: {
        src: "./images/p1-a1/poster-draft.jpg",
        alt: "Handwritten example of a group poster with columns for Ideas for our contract, Why?, and Student."
      }
    },
    {
      id: "A1.3",
      labelEn: "A1.3 Vote",
      labelTet: "Vota",
      leadLines: [
        { enHtml: "<strong>Vote</strong> on your ideas.", tetHtml: "<strong>Vota</strong> ba imi-nia ideia sira." },
        { enHtml: "With your teacher, write your ideas on the <strong>board</strong>.", tetHtml: "Ho manorin, hakerek imi-nia ideia sira iha <strong>kuadru</strong>." },
        { enHtml: "As a class, <strong>choose</strong> the ideas you want in your contract.", tetHtml: "Nu’udar klase, <strong>hili</strong> ideia sira-ne’ebé hakarak iha kontratu." }
      ],
      photo: {
        src: "./images/p1-a1/chalkboard-vote.jpg",
        alt: "Chalkboard showing voted classroom contract ideas with checkmarks and an X."
      }
    },
    {
      id: "A1.4",
      labelEn: "A1.4 Final contract",
      labelTet: "Kontratu finál",
      icons: ["write"],
      instructionEnHtml: "Write your contract on <strong>large</strong> paper or an empty box.",
      instructionTetHtml: "Hakerek imi-nia kontratu iha surat-tahan <strong>boot</strong> ka kaixa mamuk.",
      photo: {
        src: "./images/p1-a1/cardboard-contract.jpg",
        alt: "Cardboard poster reading 'English Class 8A — Our Contract: We will... Listen to each other.'"
      },
      closingEnHtml: "Finally, you all can <strong>sign</strong> your contract together!",
      closingTetHtml: "Ikusliu, imi hotu bele <strong>asina</strong> kontratu hamutuk!"
    }
  ],
  taskSheet: {
    en: {
      heading: "Assessment 1 Tasks (Lessons 10–12): Our Classroom Contract",
      objectiveTitle: "Objective:",
      objective: "To collaboratively discuss, draft, and finalize a “Classroom Contract” that establishes agreed-upon rules and behaviors for the class.",
      situationTitle: "Situation:",
      situation: "The students and teacher are in the classroom working together to create a shared agreement. This activity serves as an assessment where students must apply language skills—specifically using sentences from lessons 8 and 9—to express what they want in their contract.",
      tasksTitle: "Tasks:",
      groups: [
        {
          title: "A1.1 Discuss",
          bullets: [
            "<strong>Discuss</strong> the question “What is a classroom contract?” with the teacher.",
            "<strong>Discuss</strong> the questions “What do you want in your classroom contract?” and “Why is it important?” in small groups."
          ]
        },
        {
          title: "A1.2 Draft (Small groups of 3–4 students):",
          bullets: [
            "In your notebook, <strong>write</strong> two ideas of your own for the contract and why they are important. (Example: “Listen to each other. To learn from other people.”)",
            "<strong>Design</strong> a group poster. Each student should <strong>write</strong> their two ideas and reasons along with their name.",
            "<strong>Work with</strong> the teacher to write these ideas on the board."
          ]
        },
        {
          title: "A1.3 Vote:",
          bullets: [
            "<strong>Vote</strong> on the ideas.",
            "As a class, <strong>choose</strong> the specific ideas to be included in the final contract."
          ]
        },
        {
          title: "A1.4 Final contract:",
          bullets: [
            "<strong>Write</strong> the final contract on flip chart paper or cardboard.",
            "Have everyone <strong>sign</strong> the contract together."
          ]
        }
      ]
    },
    tet: {
      heading: "Tarefa Avaliasaun 1 (Lisaun 10–12): Ita-nia Kontratu Sala-aula nian",
      objectiveTitle: "Objetivu:",
      objective: "Atu ko’alia hamutuk, hakerek, no finaliza “Classroom Contract” (kontratu sala-aula nian) ne’ebé determina regra no hahalok sira-ne’ebé ita konkorda tiha ona ba klase.",
      situationTitle: "Situasaun:",
      situation: "Estudante no manorin iha sala laran serbisu hamutuk atu kria akordu ida. Atividade ne’e nu’udar avaliasaun ida ne’ebé estudante sira tenke aplika abilidade lian nian—hodi uza fraze hosi lisaun 8 no 9—atu hatudu saida mak sira hakarak iha sira-nia kontratu.",
      tasksTitle: "Knaar:",
      groups: [
        {
          title: "A1.1 Diskute:",
          bullets: [
            "<strong>Diskute</strong> pergunta “Saida mak kontratu sala-aula nian?” ho manorin.",
            "<strong>Diskute</strong> pergunta “Saida mak imi hakarak iha imi-nia kontratu?” no “Tanbasá ne’e mak importante?” iha grupu ki’ik."
          ]
        },
        {
          title: "A1.2 Hakerek ezbosu:",
          bullets: [
            "Iha kadernu, <strong>hakerek</strong> ideia rua ó-nian rasik ba kontratu, no tanbasá ideia sira-ne’e importante. (Ezemplu: “Rona malu. Atu aprende husi ema seluk.”)",
            "<strong>Dezeña</strong> poster (kartás) grupu nian. Estudante ida-idak tenke <strong>hakerek</strong> nia ideia rua ho razaun sira, hamutuk ho nia naran.",
            "<strong>Serbisu hamutuk</strong> ho manorin atu hakerek ideia sira-ne’e iha kuadru."
          ]
        },
        {
          title: "A1.3 Vota:",
          bullets: [
            "<strong>Vota</strong> ba ideia sira-ne’e.",
            "Nu’udar klase ida, <strong>hili</strong> ideia espesífiku atu tau iha kontratu finál."
          ]
        },
        {
          title: "A1.4 Kontratu finál:",
          bullets: [
            "<strong>Hakerek</strong> kontratu finál iha surat-tahan boot (flip chart) ka kartón (kaixa mamuk).",
            "Husu ema hotu <strong>asina</strong> kontratu ne’e hamutuk."
          ]
        }
      ]
    }
  },
  rubric: {
    en: {
      heading: "Assessment 1 Rubric: Our Classroom Contract",
      colHeader: "Competencies",
      rows: [
        {
          title: "Collaboration",
          question: "Did I listen to my friends and share my ideas in the group?",
          s2: "Actively discusses in small groups and participates in the class vote.",
          s1: "Participates in the group but is passive during the voting or drafting process.",
          s0: "Does not participate in the group discussion or refuses to vote or sign the contract."
        },
        {
          title: "Communication: Writing",
          question: "Did I write about my ideas for the contract in English?",
          s2: "Clearly writes about at least two ideas and reasons using vocabulary from the unit.",
          s1: "Writes about only one idea and reason, or two ideas but no reasons.",
          s0: "Does not write about any ideas or reasons, or does not use any English."
        },
        {
          title: "Communication: Speaking",
          question: "Did I talk about my ideas in English?",
          s2: "Clearly expresses ideas for the contract using English vocabulary from the unit.",
          s1: "Shares ideas but relies heavily on Tetun or uses unclear speech.",
          s0: "Does not speak or share any ideas during the discussion phases."
        },
        {
          title: "Critical Thinking",
          question: "Are my rules good for our contract?",
          s2: "Selects rules that are relevant and explains why they belong in a “contract”.",
          s1: "Suggests simple rules but cannot explain why they are important for the class.",
          s0: "Does not understand the concept of a classroom contract or suggests irrelevant ideas."
        },
        {
          title: "Creative Thinking",
          question: "How can we make our group poster look beautiful?",
          s2: "Contributes original ideas for the list and helps design the final poster.",
          s1: "Copies ideas from others or contributes very little to the final design.",
          s0: "Does not contribute any ideas or help with the visual creation of the contract."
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
      heading: "Grella Avaliasaun 1: Ita-nia Kontratu iha Sala-aula",
      colHeader: "Kompeténsia sira",
      rows: [
        {
          title: "Kolaborasaun",
          question: "Rona maluk sira no fahe ideia iha grupu?",
          s2: "Diskute ho ativu iha grupu ki’ik no partisipa iha votasaun klase nian.",
          s1: "Partisipa iha grupu maibé pasivu durante prosesu votasaun ka hakerek nian.",
          s0: "La partisipa iha diskusaun grupu ka lakohi vota ka asina kontratu."
        },
        {
          title: "Komunikasaun: Hakerek",
          question: "Hakerek ideia sira iha lian Inglés?",
          s2: "Hakerek ho klaru kona-ba pelumenus ideia rua no razaun sira, hodi uza vokabuláriu husi unidade ne’e.",
          s1: "Hakerek kona-ba ideia ida no razaun ida de’it, ka ideia rua maibé la iha razaun.",
          s0: "La hakerek kona-ba ideia ka razaun sira, ka la uza Inglés."
        },
        {
          title: "Komunikasaun: Ko’alia",
          question: "Ko’alia kona-ba ideia sira iha lian Inglés?",
          s2: "Espresa ideia ho klaru ba kontratu uza vokabuláriu Inglés hosi unidade ne’e.",
          s1: "Fahe ideia maibé sadere barak liu ba Tetun ka ko’alia la klaru.",
          s0: "La ko’alia ka la fahe ideia ruma durante faze diskusaun."
        },
        {
          title: "Hanoin Krítiku",
          question: "Regra sira di’ak ba kontratu?",
          s2: "Hili regra ne’ebé relevante no esplika tanbasá regra sira-ne’e tenke tama iha “kontratu”.",
          s1: "Sujere regra simples maibé labele esplika tanbasá importante ba klase.",
          s0: "La komprende konseitu kontratu sala-aula nian ka sujere ideia ne’ebé la relevante."
        },
        {
          title: "Kriatividade",
          question: "Kontribui hodi halo kartás sai furak?",
          s2: "Kontribui ideia orijinál ba lista no ajuda dezeña poster finál.",
          s1: "Kopia ideia hosi ema seluk ka kontribui uitoan de’it ba dezeñu finál.",
          s0: "La kontribui ideia ida ka la ajuda ho kriasaun vizuál kontratu nian."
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
