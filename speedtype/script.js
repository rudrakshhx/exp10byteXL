const sentences = [
  "The quick brown fox jumps over the lazy dog.",
  "Typing is a useful skill to have.",
  "Practice makes a person perfect.",
  "JavaScript is fun to learn!",
  "Speed tests are challenging and fun."
];

const quoteBox = document.getElementById('quote-box');
const inputBox = document.getElementById('input-box');
const timerDisplay = document.getElementById('timer');
const startBtn = document.getElementById('start-btn');
const resultBox = document.getElementById('result');

let currentQuote = '';
let timer;
let timeLeft = 7;

startBtn.addEventListener('click', () => {
  startBtn.disabled = true;
  inputBox.disabled = false;
  inputBox.value = '';
  resultBox.innerText = '';
  timeLeft = 7;
  timerDisplay.innerText = `Timer: ${timeLeft}s`;

  currentQuote = sentences[Math.floor(Math.random() * sentences.length)];
  quoteBox.innerText = currentQuote;
  inputBox.focus();

  timer = setInterval(() => {
    timeLeft--;
    timerDisplay.innerText = `Timer: ${timeLeft}s`;

    if (timeLeft <= 0) {
      clearInterval(timer);
      finishTest();
    }
  }, 1000);
});

function finishTest() {
  inputBox.disabled = true;
  startBtn.disabled = false;

  const typedText = inputBox.value.trim();
  const words = typedText.split(/\s+/).filter(Boolean);
  const wordCount = words.length;
  const charCount = typedText.length;

  const wpm = Math.round((wordCount / 7) * 60);
  const cps = (charCount / 7).toFixed(2);

  resultBox.innerHTML = `
    <strong>Results:</strong><br>
    WPM: ${wpm} <br>
    CPS: ${cps}
  `;
}
