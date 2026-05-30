const arr = [
  { 
    question: "What is HTML?",         
    answer: ["Programming Language", "Markup Language", "Database"],  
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
 }];

const labels = ['A', 'B', 'C', 'D'];
let currentIndex = 0, score = 0, answered = false;

function loadQuestion() {
  answered = false;
  document.getElementById('feedbackMsg').textContent = '';

  const q = arr[currentIndex];
  document.getElementById('question').innerText = q.question;
  document.getElementById('qCounter').textContent = `Question ${currentIndex + 1} of ${arr.length}`;
  document.getElementById('progressBar').style.width =
    `${((currentIndex + 1) / arr.length) * 100}%`;

  const ansDiv = document.getElementById('answers');
  ansDiv.innerHTML = '';

  q.answer.forEach((x, index) => {
    const div = document.createElement('div');
    div.classList.add('answer');
    div.innerHTML = `<span class="letter">${labels[index]}</span>${x}`;

    div.onclick = function () {
      if (answered) return;
      answered = true;

      document.querySelectorAll('.answer').forEach((opt, i) => {
        if (i === q.correct) opt.classList.add('correct');
        if (i === index && index !== q.correct) opt.classList.add('wrong');
      });

      if (index === q.correct) {
        score++;
        document.getElementById('scoreChip').textContent = `Score: ${score}`;
      }
    };

    ansDiv.appendChild(div);
  });
}

function nextQuestion() {
  if (!answered) {
    document.getElementById('feedbackMsg').textContent = 'Please select an answer!';
    return;
  }
  currentIndex++;
  if (currentIndex < arr.length) {
    loadQuestion();
  } else {
    document.getElementById('quizContainer').innerHTML = `
      <div style="text-align:center; padding:60px 20px;">
        <h2 style="font-size:28px; color:#111; margin-bottom:10px;">
          🎉 Score: ${score} / ${arr.length}
        </h2>
        <p style="color:#555; font-size:16px;">Thank You for taking the quiz!</p>
      </div>`;
  }
}

loadQuestion();