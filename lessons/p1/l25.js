window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["1-25"] = {
  period: 1,
  lesson: 25,
  code: "P1 L25",
  pages: "50–51",
  titleEn: "Review 1: The New Student",
  titleTet: "Revizaun 1: Estudante Foun",
  offlineAssets: [
    "./lessons/p1/l25.js",
    "./images/p1-l25/panel-1.jpg",
    "./images/p1-l25/panel-2.jpg",
    "./images/p1-l25/panel-3.jpg",
    "./images/p1-l25/panel-4.jpg",
    "./images/p1-l25/panel-5.jpg",
    "./images/p1-l25/panel-6.jpg",
    "./audio/K8-01-25-01_Reading.mp3"
  ],
  sections: [
    {
      id: "1.25.1",
      type: "custom-html",
      labelEn: "1.25.1 Reading",
      icons: ["read", "listen"],
      instructionEn: "Read and listen to the story.",
      instructionTet: "Lee no rona istória ne’e.",
      audio: {
        id: "K8-01-25-01",
        title: "1.25.1 — Reading: The New Student",
        file: "./audio/K8-01-25-01_Reading.mp3"
      },
      bodyHtml: `
        <div class="story-banner">The New Student</div>
        <div class="story-comic-grid">
          <figure class="story-panel">
            <img src="./images/p1-l25/panel-1.jpg" alt="Mario walking happily through the school gate in the morning." loading="lazy">
            <figcaption>It is morning. Mario is at school.<br>He is happy.</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p1-l25/panel-2.jpg" alt="Mario greets Ana at school and asks her name." loading="lazy">
            <figcaption>He sees a new student.<br>“Good morning,” says Mario.<br>“I am Mario. What is your name?”</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p1-l25/panel-3.jpg" alt="Ana introduces herself from Baucau and Mario says Nice to meet you." loading="lazy">
            <figcaption>“Good morning,” she says.<br>“My name is Ana. I am from Baucau.”<br>Mario smiles. “Nice to meet you, Ana.”</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p1-l25/panel-4.jpg" alt="Ana opens her pink backpack in class and realizes she has a notebook but no pen." loading="lazy">
            <figcaption>Ana opens her backpack.<br>“Oh no!” she says. “I have a notebook.<br>But I do not have a pen.”</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p1-l25/panel-5.jpg" alt="Mario hands Ana a pen and says Here. We help each other." loading="lazy">
            <figcaption>Mario gives Ana a pen. “Here,” he says.<br>“We help each other.”</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p1-l25/panel-6.jpg" alt="Ana smiles and says Thank you to Mario." loading="lazy">
            <figcaption>“Thank you!” says Ana.</figcaption>
          </figure>
        </div>
      `
    },
    {
      id: "1.25.2",
      type: "practice",
      labelEn: "1.25.2 Practice",
      icons: ["write"],
      instructionEn: "Answer with complete sentences.",
      instructionTet: "Hatán ho fraze kompletu.",
      questions: [
        {
          promptEn: "Who is the boy?",
          blanks: [
            { before: "His ", inputType: "text", answer: "name", placeholder: "word", short: true, ariaLabel: "Question 1 first blank" },
            { before: " ", inputType: "text", answer: "is", placeholder: "word", short: true, ariaLabel: "Question 1 second blank" },
            { before: " ", inputType: "text", answer: "Mario", placeholder: "name", short: true, ariaLabel: "Question 1 third blank", after: "." }
          ]
        },
        {
          promptEn: "Where is Ana from?",
          blanks: [
            { before: "Ana ", inputType: "text", answer: "is", placeholder: "word", short: true, ariaLabel: "Question 2 first blank" },
            { before: " ", inputType: "text", answer: "from", placeholder: "word", short: true, ariaLabel: "Question 2 second blank" },
            { before: " ", inputType: "text", answer: "Baucau", placeholder: "place", short: true, ariaLabel: "Question 2 third blank", after: "." }
          ]
        },
        {
          promptEn: "What is in Ana’s backpack?",
          blanks: [
            { before: "There’s a ", inputType: "text", answer: "notebook", placeholder: "thing", short: true, ariaLabel: "Question 3 first blank" },
            { before: " in her ", inputType: "text", answer: "backpack|bag", placeholder: "thing", short: true, ariaLabel: "Question 3 second blank", after: "." }
          ]
        },
        {
          promptEn: "Is Mario a good student?",
          blanks: [
            { before: "", inputType: "text", answer: "Yes", placeholder: "Yes/No", short: true, ariaLabel: "Question 4 first blank" },
            { before: ", he ", inputType: "text", answer: "is", placeholder: "word", short: true, ariaLabel: "Question 4 second blank", after: "." }
          ]
        }
      ]
    },
    {
      id: "1.25.3",
      type: "custom-html",
      labelEn: "1.25.3 Language focus",
      icons: ["write"],
      instructionEnHtml: "Copy the story in your notebook.<br>Then circle<sup>1</sup> the verb “to be” (<strong>am</strong>, <strong>is</strong>).",
      instructionTetHtml: "Kopia istória iha kadernu. Tuirmai tau sírkulu ba verbu “to be” (<strong>am</strong>, <strong>is</strong>).",
      bodyHtml: `
        <div class="notebook-example-card">
          <div class="notebook-example-title">The New Student</div>
          <p>It <span class="circled-word">is</span> morning. Mario <span class="circled-word">is</span> at school.</p>
          <p>He <span class="circled-word">is</span> happy. He sees a new student.</p>
          <p>“Good morning”…</p>
        </div>
        <ul class="lesson-footnotes">
          <li><strong>1</strong> circle (verb) : <em>tau sírkulu (verbu)</em></li>
        </ul>
      `
    }
  ]
};
