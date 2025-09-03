class Question {
  constructor(text, options, correctAnswer) {
    this.text = text;
    this.options = options;
    this.correctAnswer = correctAnswer;
    this.userAnswer = null;
  }

  isCorrect() {
    return this.userAnswer === this.correctAnswer;
  }

  saveAnswer() {
    localStorage.setItem(this.text, this.userAnswer);
  }

  loadAnswer() {
    this.userAnswer = localStorage.getItem(this.text) || null;
  }

  resetAnswer() {
    this.userAnswer = null;
    localStorage.removeItem(this.text);
  }
}

class Quiz {
  constructor(questions) {
    this.questions = questions;
    this.isFinished = false;
  }

  calculateScore() {
    return this.questions.filter(q => q.isCorrect()).length;
  }

  passed() {
    return this.calculateScore() / this.questions.length >= 0.7;
  }

  saveAllAnswers() {
    this.questions.forEach(q => q.saveAnswer());
  }

  loadAllAnswers() {
    this.questions.forEach(q => q.loadAnswer());
  }

  resetQuiz() {
    this.questions.forEach(q => q.resetAnswer());
    this.isFinished = false;
    localStorage.setItem('quizFinished', false);
  }

  finishQuiz() {
    this.isFinished = true;
    localStorage.setItem('quizFinished', true);
  }
}

const questionsData = [
  new Question("HTML is used to structure web content.", ["True", "False"], "True"),
  new Question("CSS Flexbox helps in creating responsive layouts.", ["True", "False"], "True"),
  new Question("JavaScript is only used for backend development.", ["True", "False"], "False"),
  new Question("Which method removes the last element of an array?", ["pop()", "push()", "shift()", "unshift()"], "pop()"),
  new Question("Which tag is used to display an image in HTML?", ["<img>", "<image>", "<picture>", "<src>"], "<img>"),
  new Question("If all cats are animals and some animals are black, some cats are black.", ["True", "False"], "True"),
  new Question("The day after tomorrow is two days after today.", ["True", "False"], "True"),
  new Question("The Great Wall of China is visible from space.", ["True", "False"], "False"),
  new Question("Which planet is known as the Red Planet?", ["Earth", "Mars", "Jupiter", "Venus"], "Mars"),
  new Question("Which is the smallest prime number?", ["0", "1", "2", "3"], "2"),
];

const quiz = new Quiz(questionsData);

if (localStorage.getItem('quizFinished') === 'true') {
  quiz.resetQuiz();
} else {
  quiz.loadAllAnswers();
}

const quizContainer = document.getElementById('quiz');
const submitBtn = document.getElementById('submit');
const resetBtn = document.getElementById('reset');
const resultDiv = document.getElementById('result');

function renderQuiz() {
  quizContainer.innerHTML = '';
  resultDiv.innerHTML = '';

  quiz.questions.forEach((q, index) => {
    const div = document.createElement('div');
    div.classList.add('question');

    const questionText = document.createElement('p');
    questionText.textContent = `${index + 1}. ${q.text}`;
    div.appendChild(questionText);

    q.options.forEach(opt => {
      const label = document.createElement('label');
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = q.text;
      input.value = opt;
      if (q.userAnswer === opt) input.checked = true;

      input.addEventListener('change', () => {
        q.userAnswer = opt;
        q.saveAnswer();
      });

      label.appendChild(input);
      label.appendChild(document.createTextNode(opt));
      div.appendChild(label);
    });

    quizContainer.appendChild(div);
  });
}

submitBtn.addEventListener('click', () => {
  quiz.finishQuiz();
  const score = quiz.calculateScore();
  if (quiz.passed()) {
    resultDiv.textContent = `Your score: ${score}/${quiz.questions.length} - Pass ✅`;
    resultDiv.className = 'pass';
  } else {
    resultDiv.textContent = `Your score: ${score}/${quiz.questions.length} - Fail ❌`;
    resultDiv.className = 'fail';
  }
});

resetBtn.addEventListener('click', () => {
  quiz.resetQuiz();
  renderQuiz();
});

renderQuiz();
