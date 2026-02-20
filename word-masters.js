import generateWord from "./words.js";
import verifyWord from "./verify-word.js";

let todayWord = await generateWord();

while (!(await verifyWord(todayWord))) {
  todayWord = await generateWord();
}

const COLS = 5;
const ROWS = 6;

const board = Array.from({ length: ROWS }, () => Array(COLS).fill(""));
const inputBoxes = document.querySelectorAll(".scoreboard-letter");

let currentRow = 0;
let currentCol = 0;

//HANDLE INPUT
function handleInput(e) {
  const input = e.target;

  input.value = input.value.replace(/[^a-zA-Z]/g, "").toLowerCase();

  if (!input.value || currentCol >= COLS) return;

  board[currentRow][currentCol] = input.value;

  currentCol++;
  moveFocus();

  if (currentCol === COLS) {
    checkWord();
  }
}

//HANDLE BACKSPACE
function handleBackspace(e) {
  if (e.key !== "Backspace") return;

  if (currentCol > 0 && e.target.value === "") {
    currentCol--;

    const index = currentRow * COLS + currentCol;

    board[currentRow][currentCol] = "";
    inputBoxes[index].value = "";
    inputBoxes[index].focus();
  }
}

//RESET CURRENT ROW
function resetCurrentRow() {
  board[currentRow] = Array(COLS).fill("");

  for (let col = 0; col < COLS; col++) {
    const index = currentRow * COLS + col;
    inputBoxes[index].value = "";
  }
  currentCol = 0;
  moveFocus();
}

//check word
async function checkWord() {
  const guessedWord = board[currentRow].join("");

  if (await verifyWord(guessedWord)) {
    if (guessedWord === todayWord) {
      alert("🎉 Congratulations! You guessed the word!");
      disableAll();
      location.reload();
      return;
    } else {
      checkLetters(guessedWord);
    }
  } else {
    alert("Not a valid word! Try again.");
    resetCurrentRow();
    return;
  }

  currentRow++;
  currentCol = 0;

  if (currentRow === ROWS) {
    alert("Game Over! Word was: " + todayWord);
    disableAll();
    location.reload();
  } else {
    updateInputAccess();
    moveFocus();
  }
}

//check letters and update colors
function checkLetters(guessedWord) {
  const guess = guessedWord.split("");
  const answer = todayWord.split("");

  for (let col = 0; col < guess.length; col++) {
    const index = currentRow * COLS + col;
    const input = inputBoxes[index];

    if (guess[col] === answer[col]) {
      input.classList.add("correct"); // 🟩 green
    } else if (answer.includes(guess[col])) {
      input.classList.add("close"); // 🟨 yellow
    } else {
      input.classList.add("wrong", "invalid"); // 🟥 red
    }
  }
}

//move focus to current input
function moveFocus() {
  const index = currentRow * COLS + currentCol;

  if (inputBoxes[index]) {
    inputBoxes[index].focus();
  }
}

//enable inputs for current row and disable others
function updateInputAccess() {
  inputBoxes.forEach((input, index) => {
    const row = Math.floor(index / COLS);
    input.disabled = row !== currentRow;
  });
}

//disable all inputs
function disableAll() {
  inputBoxes.forEach((input) => {
    input.disabled = true;
  });
}

//initialize game
function init() {
  inputBoxes.forEach((input) => {
    input.addEventListener("input", handleInput);
    input.addEventListener("keydown", handleBackspace);
  });

  updateInputAccess();
  inputBoxes[0].focus();
}

init();
