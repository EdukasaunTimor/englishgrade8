window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["3-15"] = {
  period: 3,
  lesson: 15,
  code: "P3 L15",
  pages: "154–155",
  titleEn: "What are you doing?",
  titleTet: "Halo hela saida?",
  offlineAssets: [
    "./lessons/p3/l15.js",
    "./images/p3-l15/book-of-stories.jpg"
  ],
  sections: [
    {
      id: "3.15.1",
      type: "practice",
      labelEn: "3.15.1 Practice",
      icons: ["write"],
      instructionEn: "Complete the sentences with “am”, “are”, or “is”.",
      instructionTet: "Kompleta fraze sira ho “am”, “are”, ka “is”.",
      wordBank: ["am", "are", "is"],
      reusableChips: true,
      questions: [
        { beforeBlank: "Sister Ant ", afterBlank: " small.", inputType: "tap-chip", answer: "is", ariaLabel: "Q1" },
        { beforeBlank: "Brother Grasshopper ", afterBlank: " lazy.", inputType: "tap-chip", answer: "is", ariaLabel: "Q2" },
        { beforeBlank: "I ", afterBlank: " a student.", inputType: "tap-chip", answer: "am", ariaLabel: "Q3" },
        { beforeBlank: "Maria ", afterBlank: " in the classroom.", inputType: "tap-chip", answer: "is", ariaLabel: "Q4" },
        { beforeBlank: "We ", afterBlank: " from Timor-Leste.", inputType: "tap-chip", answer: "are", ariaLabel: "Q5" },
        { beforeBlank: "You ", afterBlank: " my friend.", inputType: "tap-chip", answer: "are", ariaLabel: "Q6" }
      ]
    },
    {
      id: "3.15.2",
      type: "custom-html",
      labelEn: "3.15.2 Reading",
      icons: ["read", "write"],
      instructionEn: "Find this pattern¹ in “Sister Ant and Brother Grasshopper”: Person + am/are/is + verb+ing. Write 3 sentences from the story in your notebook.",
      instructionTet: "Hetan padraun ida-ne’e iha istória “Sister Ant and Brother Grasshopper” no hakerek fraze 3 iha kadernu.",
      bodyHtml: `
        <div class="split-grid" style="align-items:center;">
          <div class="notebook-example-card">
            <div class="notebook-example-title">Person + am/are/is + verb+ing</div>
            <p><strong>Ex:</strong> “Sister Ant is working…”</p>
            <p>1. _______________________________</p>
            <p>2. _______________________________</p>
            <p>3. _______________________________</p>
          </div>
          <figure class="photo-frame">
            <img src="./images/p3-l15/book-of-stories.jpg" alt="Open storybook illustration" loading="lazy">
          </figure>
        </div>
        <ul class="lesson-footnotes">
          <li><strong>1</strong> find this pattern : <em>hetan padraun ida-ne’e</em></li>
        </ul>
      `
    },
    {
      id: "3.15.3",
      type: "language-focus",
      labelEn: "3.15.3 Language focus",
      icons: ["read"],
      instructionEn: "Read the table. How do we make the sentences?",
      instructionTet: "Lee tabela ida-ne’e. Oinsá ita halo fraze sira?",
      table: {
        headers: ["PERSON", "THE HELPER", "THE ACTION", "MEANING"],
        rows: [
          ["Sister Ant", "is", "working.", "Nia serbisu hela."],
          ["Brother Grasshopper", "is", "dancing.", "Nia dansa hela."],
          ["The ants", "are", "storing.", "Sira rai hela hahán."],
          ["I", "am", "reading.", "Ha’u lee hela."]
        ]
      }
    },
    {
      id: "3.15.4",
      type: "practice",
      labelEn: "3.15.4 Practice",
      icons: ["write"],
      leadInEn: "Fix² Brother Grasshopper’s mistakes! (Hint: Every sentence needs a “helper”!)<br><small>2 fix a mistake : <em>hadi’a sala ida</em> · 3 rewrite : <em>hakerek filafali</em></small>",
      instructionEn: "Rewrite³ his sentences correctly in your notebook.",
      instructionTet: "Hakerek filafali nia fraze sira ho loloos.",
      questions: [
        { promptEn: "“I playing the guitar.”", beforeBlank: "→ ", afterBlank: "", inputType: "text", answer: "I am playing the guitar.|I'm playing the guitar.|I’m playing the guitar.", placeholder: "I am ...", ariaLabel: "Fix 1" },
        { promptEn: "“Sister Ant working hard.”", beforeBlank: "→ ", afterBlank: "", inputType: "text", answer: "Sister Ant is working hard.", placeholder: "Sister Ant is ...", ariaLabel: "Fix 2" },
        { promptEn: "“The sun shining.”", beforeBlank: "→ ", afterBlank: "", inputType: "text", answer: "The sun is shining.", placeholder: "The sun is ...", ariaLabel: "Fix 3" },
        { promptEn: "“We going home.”", beforeBlank: "→ ", afterBlank: "", inputType: "text", answer: "We are going home.|We're going home.|We’re going home.", placeholder: "We are ...", ariaLabel: "Fix 4" }
      ]
    },
    {
      id: "3.15.5",
      type: "your-turn",
      labelEn: "3.15.5 Writing",
      icons: ["write"],
      instructionEn: "Write a sentence about what a classmate is doing.",
      instructionTet: "Hakerek fraze ida kona-ba saida mak kolega ida halo hela.",
      lines: [
        { role: "Ex.", text: "Maria is listening to the teacher." },
        { role: "My sentence:", html: `<input type="text" class="blank-input" placeholder="Name + is + verb+ing..." aria-label="Classmate sentence">` }
      ]
    }
  ]
};
