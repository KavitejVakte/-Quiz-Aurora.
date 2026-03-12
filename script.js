const quizData = [
  {
    question: "Which HTML tag is used to define a navigation section?",
    options: ["<nav>", "<section>", "<aside>", "<menu>"],
    answer: 0,
  },
  {
    question: "What does CSS stand for?",
    options: [
      "Creative Style Sheets",
      "Cascading Style Sheets",
      "Colorful Styling System",
      "Coded Style Syntax",
    ],
    answer: 1,
  },
  {
    question: "Which array method creates a new array with filtered elements?",
    options: ["map()", "filter()", "reduce()", "sort()"],
    answer: 1,
  },
  {
    question: "What is the purpose of the " +
      "`aria-live` attribute?",
    options: [
      "Adds animation to elements",
      "Improves accessibility for dynamic content",
      "Defines the main section",
      "Loads external scripts",
    ],
    answer: 1,
  },
  {
    question: "Which gradient type radiates from a central point?",
    options: ["Linear", "Conic", "Radial", "Angular"],
    answer: 2,
  },
  {
    question: "Which JavaScript feature lets you store related values together?",
    options: ["String", "Object", "Loop", "Promise"],
    answer: 1,
  },
];

const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");
const startBtn = document.getElementById("start-btn");
const nextBtn = document.getElementById("next-btn");
const skipBtn = document.getElementById("skip-btn");
const restartBtn = document.getElementById("restart-btn");
const questionText = document.getElementById("question-text");
const optionsEl = document.getElementById("options");
const progressLabel = document.getElementById("progress-label");
const progressBar = document.getElementById("progress-bar");
const scorePill = document.getElementById("score-pill");
const resultTitle = document.getElementById("result-title");
const resultMessage = document.getElementById("result-message");
const resultGrid = document.getElementById("result-grid");

let currentIndex = 0;
let score = 0;
let locked = false;
let shuffledQuestions = [];

const letters = ["A", "B", "C", "D"];

const shuffle = (array) => {
  const copy = [...array];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

const setScreen = (screen) => {
  [startScreen, quizScreen, resultScreen].forEach((panel) => {
    panel.classList.add("hidden");
  });
  screen.classList.remove("hidden");
};

const updateProgress = () => {
  const total = shuffledQuestions.length;
  progressLabel.textContent = `Question ${currentIndex + 1} of ${total}`;
  progressBar.style.width = `${((currentIndex + 1) / total) * 100}%`;
  scorePill.textContent = `Score: ${score}`;
};

const renderQuestion = () => {
  locked = false;
  nextBtn.disabled = true;
  optionsEl.innerHTML = "";

  const current = shuffledQuestions[currentIndex];
  questionText.textContent = current.question;

  current.options.forEach((option, idx) => {
    const btn = document.createElement("button");
    btn.className = "option";
    btn.innerHTML = `<span>${letters[idx]}</span>${option}`;
    btn.style.animationDelay = `${idx * 0.06}s`;
    btn.addEventListener("click", () => selectOption(btn, idx));
    optionsEl.appendChild(btn);
  });

  updateProgress();
};

const selectOption = (btn, idx) => {
  if (locked) return;
  locked = true;

  const current = shuffledQuestions[currentIndex];
  const optionButtons = Array.from(optionsEl.children);

  optionButtons.forEach((button, optionIndex) => {
    button.classList.add("disabled");
    if (optionIndex === current.answer) {
      button.classList.add("correct");
    }
  });

  if (idx === current.answer) {
    score += 1;
  } else {
    btn.classList.add("incorrect");
  }

  scorePill.textContent = `Score: ${score}`;
  nextBtn.disabled = false;
};

const showResults = () => {
  setScreen(resultScreen);
  const total = shuffledQuestions.length;
  resultTitle.textContent = `You scored ${score}/${total}`;

  const percentage = Math.round((score / total) * 100);
  const message =
    percentage === 100
      ? "Flawless. Every answer landed perfectly."
      : percentage >= 80
        ? "Strong finish. You owned the room with that score."
        : percentage >= 60
          ? "Great momentum. A couple more reps and you are elite."
          : "Solid start. Run it back and sharpen your edge.";
  resultMessage.textContent = message;

  resultGrid.innerHTML = "";
  shuffledQuestions.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "result-card";
    card.innerHTML = `<span></span>Q${index + 1}. ${item.question}`;
    resultGrid.appendChild(card);
  });
};

const nextQuestion = () => {
  if (currentIndex < shuffledQuestions.length - 1) {
    currentIndex += 1;
    renderQuestion();
  } else {
    showResults();
  }
};

const startQuiz = () => {
  shuffledQuestions = shuffle(quizData);
  currentIndex = 0;
  score = 0;
  setScreen(quizScreen);
  renderQuestion();
};

const skipQuestion = () => {
  if (locked) return;
  nextQuestion();
};

startBtn.addEventListener("click", startQuiz);
nextBtn.addEventListener("click", nextQuestion);
skipBtn.addEventListener("click", skipQuestion);
restartBtn.addEventListener("click", startQuiz);
