const arr = [
  {
    question: "What is HTML?",
    answer: ["Programming", "Markup Language", "Database"],
    correct: 1
  },
  {
    question: "What is CSS?",
    answer: ["Styling", "Logic", "Server"],
    correct: 0
  },
  {
    question: "String is mutable?",
    answer: ["Yes", "No"],
    correct: 1
  },
  {
    question: "What is JavaScript?",
    answer: ["Style", "Programming Language", "Database"],
    correct: 1
  },
  {
    question: "Which is database?",
    answer: ["MySQL", "HTML", "CSS"],
    correct: 0
  }
];

let currentIndex = 0;
let score = 0;
let answered = false; 

function loadQuestion() {
  answered = false;

  let q = arr[currentIndex];
  document.getElementById("question").innerText = q.question;

  let ansDiv = document.getElementById("answers");
  ansDiv.innerHTML = "";
  q.answer.forEach((x, index) => {
    let div = document.createElement("div");
    div.innerText = x;
    div.classList.add("answer");

    div.onclick = function () {

      if (answered){
         return; 
        } 
      answered = true;
      let options = document.querySelectorAll(".answer");

      options.forEach((opt, i) => {
        if (i === q.correct) {
          opt.classList.add("correct");
        }
        if (i === index && index !== q.correct) {
          opt.classList.add("wrong");
        }
      });

      // score check
      if (index === q.correct) {
        score++;
      }

    };

    ansDiv.appendChild(div);
  });
}

function nextQuestion() {

  if (!answered) {
    alert("Select an answer!");
    return;
  }
  currentIndex++;
  if (currentIndex < arr.length) {
    loadQuestion();
  } 
  else {
    document.querySelector(".quiz-container").innerHTML =
   "<h2>Score: " + score + " / " + arr.length + "</h2> <br> Thank You" ;
  }
}
loadQuestion();