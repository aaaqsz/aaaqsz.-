const QUESTIONS = [
  {
    q: "Which muscle is primarily trained by the bench press?",
    c: ["Pectoralis major", "Biceps brachii", "Trapezius", "Latissimus dorsi"],
    a: 0
  },
  {
    q: "Which muscle group receives the most stimulation during squats?",
    c: ["Hamstrings", "Quadriceps", "Glutes", "Forearms"],
    a: 1
  },
  {
    q: "Which area does the plank mainly strengthen?",
    c: ["Core", "Calves", "Triceps", "Shoulders"],
    a: 0
  },
  {
    q: "Which muscles are primarily trained with the deadlift?",
    c: ["Lats & Erector spinae", "Rectus abdominis", "Deltoids", "Biceps brachii"],
    a: 0
  },
  {
    q: "Pull-ups mainly strengthen which muscle?",
    c: ["Latissimus dorsi", "Quadriceps", "Abdominals", "Trapezius"],
    a: 0
  },
  {
    q: "Which muscles are targeted by Bulgarian split squats?",
    c: ["Quadriceps & Glutes", "Triceps", "Deltoids", "Rectus abdominis"],
    a: 0
  },
  {
    q: "Which muscle is mainly trained by bicep curls?",
    c: ["Biceps brachii", "Pectoralis major", "Trapezius", "Hamstrings"],
    a: 0
  },
  {
    q: "Which muscle is primarily targeted by the shoulder press?",
    c: ["Deltoids", "Lats", "Abdominals", "Quadriceps"],
    a: 0
  },
  {
    q: "Which muscle group is mainly trained by calf raises?",
    c: ["Calves (Gastrocnemius & Soleus)", "Lats", "Biceps", "Chest"],
    a: 0
  },
  {
    q: "Lunges primarily strengthen which muscles?",
    c: ["Quadriceps & Glutes", "Deltoids", "Trapezius", "Triceps"],
    a: 0
  }
];

let idx = 0;
let score = 0;
let results = []; // store answer history

const questionEl = document.getElementById("question");
const choicesEl = document.getElementById("choices");
const nextBtn = document.getElementById("next");
const resultEl = document.getElementById("result");
const scoreEl = document.getElementById("score");
const detailEl = document.getElementById("detail");
const quizArea = document.getElementById("quiz");
const bar = document.getElementById("bar");
const qcount = document.getElementById("qcount");

function updateProgress() {
  bar.style.width = Math.round(((idx+1)/QUESTIONS.length)*100) + '%';
  qcount.textContent = `${idx+1} / ${QUESTIONS.length}`;
}

function showQuestion() {
  const q = QUESTIONS[idx];
  questionEl.textContent = q.q;
  choicesEl.innerHTML = "";

  q.c.forEach((choice, i) => {
    const li = document.createElement("li");
    li.textContent = choice;
    li.onclick = () => {
      let correct = false;
      if(i === q.a){
        li.classList.add("correct");
        score++;
        correct = true;
      } else {
        li.classList.add("wrong");
      }
      // record result
      results.push({
        question: q.q,
        userAnswer: q.c[i],
        correctAnswer: q.c[q.a],
        correct: correct
      });
      Array.from(choicesEl.children).forEach(el => el.onclick = null);
    };
    choicesEl.appendChild(li);
  });

  updateProgress();
}

nextBtn.onclick = () => {
  idx++;
  if(idx < QUESTIONS.length){
    showQuestion();
  } else {
    finish();
  }
};

function finish(){
  quizArea.classList.add("hidden");
  resultEl.classList.remove("hidden");
  scoreEl.textContent = `${score} / ${QUESTIONS.length}`;

  let html = "";

  if(score === QUESTIONS.length){
    const facts = [
      "Muscles grow best with 48+ hours of rest.",
      "Squats are often called the 'King of Exercises'.",
      "Just 1 minute of planking can effectively strengthen the core.",
      "The deadlift is considered one of the most efficient full-body exercises.",
      "Pull-ups are the ultimate bodyweight exercise for the lats."
    ];
    const fact = facts[Math.floor(Math.random()*facts.length)];
    html += `🎉 Perfect Score! Congratulations!<br><br>Did you know? ${fact}<br><br>`;
  }

  const wrongs = results.filter(r => !r.correct);
  if(wrongs.length > 0){
    html += "<h3>Mistakes and Correct Answers:</h3><ul>";
    wrongs.forEach(r => {
      html += `<li><b>Q:</b> ${r.question}<br>
               Your Answer: ${r.userAnswer}<br>
               Correct: ${r.correctAnswer}</li><br>`;
    });
    html += "</ul>";
  }

  detailEl.innerHTML = html;
}

showQuestion();
