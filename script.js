// script.js

const quotes = [
  "Practice makes a man perfect.",
  "Typing speed increases with practice.",
  "JavaScript is fun to learn.",
  "Consistency is the key to success.",
  "Coding daily sharpens your skills."
];

const quote = document.getElementById("quote");
const input = document.getElementById("input");

const time = document.getElementById("time");
const wpm = document.getElementById("wpm");
const accuracy = document.getElementById("accuracy");

const restartBtn = document.getElementById("restartBtn");

let timer = 60;
let interval = null;
let isTyping = false;

function loadQuote() {

  const randomIndex = Math.floor(Math.random() * quotes.length);

  quote.innerText = quotes[randomIndex];
}

loadQuote();

function startTimer() {

  interval = setInterval(() => {

    timer--;

    time.innerText = timer;

    // Time End

    if (timer <= 0) {

      clearInterval(interval);

      finishTest();
    }

  }, 1000);

}

// Finish Test Function

function finishTest() {

  input.disabled = true;

  clearInterval(interval);

  const typedText = input.value.trim();

  const originalText = quote.innerText.trim();

  let correctChars = 0;

  for (let i = 0; i < typedText.length; i++) {

    if (typedText[i] === originalText[i]) {

      correctChars++;
    }
  }

  // Accuracy

  let accuracyValue = 0;

  if (typedText.length > 0) {

    accuracyValue = Math.floor(
      (correctChars / typedText.length) * 100
    );
  }

  accuracy.innerText = accuracyValue + "%";

  // WPM

  const words = typedText.split(" ").length;

  const timeSpent = (60 - timer) / 60;

  let wpmValue = 0;

  if (timeSpent > 0) {

    wpmValue = Math.floor(words / timeSpent);
  }

  wpm.innerText = wpmValue;

  // Result Alert

  setTimeout(() => {

    alert(
      "Test Finished 🚀\n\n" +
      "WPM: " + wpmValue + "\n" +
      "Accuracy: " + accuracyValue + "%"
    );

  }, 300);

}

// Typing Event

input.addEventListener("input", () => {

  if (!isTyping) {

    startTimer();

    isTyping = true;
  }

  const typedText = input.value;

  const originalText = quote.innerText;

  let correctChars = 0;

  for (let i = 0; i < typedText.length; i++) {

    if (typedText[i] === originalText[i]) {

      correctChars++;
    }
  }

  // Live Accuracy

  let accuracyValue = 100;

  if (typedText.length > 0) {

    accuracyValue = Math.floor(
      (correctChars / typedText.length) * 100
    );
  }

  accuracy.innerText = accuracyValue + "%";

  // Live WPM

  const words = typedText.trim().split(" ").length;

  const timeSpent = (60 - timer) / 60;

  let wpmValue = 0;

  if (timeSpent > 0) {

    wpmValue = Math.floor(words / timeSpent);
  }

  wpm.innerText = wpmValue;

  // IMPORTANT PART
  // Sentence complete hote hi test finish

  if (typedText.trim() === originalText.trim()) {

    finishTest();
  }

});

// Restart

restartBtn.addEventListener("click", () => {

  clearInterval(interval);

  timer = 60;

  isTyping = false;

  time.innerText = "60";

  wpm.innerText = "0";

  accuracy.innerText = "100%";

  input.value = "";

  input.disabled = false;

  loadQuote();

});