window.STUDENT_BOOK_LESSONS = window.STUDENT_BOOK_LESSONS || {};

window.STUDENT_BOOK_LESSONS["3-28"] = {
  period: 3,
  lesson: 28,
  code: "P3 L28",
  pages: "178–179",
  titleEn: "Review 4: Stories and Meanings",
  titleTet: "Revizaun 4: Istória no Sentidu sira",
  offlineAssets: [
    "./lessons/p3/l28.js",
    "./images/p3-l28/panel-01.jpg",
    "./images/p3-l28/panel-02.jpg",
    "./images/p3-l28/panel-03.jpg",
    "./audio/K8-03-27-03_Reading.mp3"
  ],
  sections: [
    {
      id: "3.28.1",
      type: "custom-html",
      labelEn: "3.28.1 Reading",
      icons: ["read", "listen"],
      instructionEn: "Read the story. Why is Martin sick?",
      instructionTet: "Lee istória ne’e. Tanbasá mak Martin sente moras?",
      audio: {
        id: "K8-03-27-03",
        title: "3.28.1 — Reading: The Math Marathon",
        file: "./audio/K8-03-27-03_Reading.mp3"
      },
      bodyHtml: `
        <div class="story-banner">The Math Marathon</div>
        <div class="story-comic-grid">
          <figure class="story-panel story-panel--wide">
            <img src="./images/p3-l28/panel-01.jpg" alt="Martin sitting at his desk holding his head, feeling nervous before the math test" loading="lazy">
            <figcaption>Today is the day of the big math marathon test. Martin is sitting in the classroom, but he feels a bit sick. His stomach hurts and his head is hot. He tells his friend Jose, “I feel <strong>under the weather</strong>. I don’t think I can do the test.”</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p3-l28/panel-02.jpg" alt="Jose encouraging Martin with a thumbs up saying Break a leg!" loading="lazy">
            <figcaption>Jose smiles and tries to help his friend. “Don’t worry, Martin! You studied for three weeks. You are a math star! <strong>Break a leg!</strong>”</figcaption>
          </figure>
          <figure class="story-panel">
            <img src="./images/p3-l28/panel-03.jpg" alt="Martin smiling happily while finishing his math test easily" loading="lazy">
            <figcaption>Martin takes a deep breath and starts the test. He looks at the first page. Then he looks at the second page. “Wow,” he whispers. “This is very easy. It’s <strong>a piece of cake</strong>!” Martin finishes the test in only twenty minutes and goes home to rest.</figcaption>
          </figure>
        </div>
      `
    },
    {
      id: "3.28.2",
      type: "practice",
      labelEn: "3.28.2 Practice",
      icons: ["read", "write", "speak"],
      instructionEn: "Read the story again. Complete the table, then discuss your answers with the class.",
      instructionTet: "Lee fali istória ne’e no kompleta tabela. Tuirmai diskute ho klase.",
      questions: [
        { beforeBlank: "Main idea: ", afterBlank: "", inputType: "text", placeholder: "e.g. Feelings before a test", ariaLabel: "Main idea" },
        { beforeBlank: "The Problem: ", afterBlank: "", inputType: "text", placeholder: "e.g. Martin feels sick because he's nervous", ariaLabel: "The Problem" },
        { beforeBlank: "The Solution: ", afterBlank: "", inputType: "text", placeholder: "e.g. Take a breath and relax", ariaLabel: "The Solution" }
      ]
    },
    {
      id: "3.28.3",
      type: "your-turn",
      labelEn: "3.28.3 Drawing",
      icons: ["draw", "write"],
      instructionEn: "Pick one idiom from the story (under the weather · break a leg · a piece of cake). Draw the “literal” meaning on the left and write the “real” meaning on the right in your notebook.",
      instructionTet: "Hili dadalek ida hosi istória. Dezeña signifikadu “literál” iha karuk no hakerek signifikadu “loloos” iha loos."
    }
  ]
};
