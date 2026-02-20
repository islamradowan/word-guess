# Word Masters 🌎

Word Masters is a browser-based word guessing game inspired by Wordle.
The player has **6 chances** to guess a **5-letter English word**.
Each guess gives color feedback:

* 🟩 **Green** → Correct letter in correct position
* 🟨 **Yellow** → Letter exists but wrong position
* ⬜ **Gray** → Letter does not exist in the word

---

# 📁 Project Structure

```
word-masters/
│
├── index.html
├── word-masters.css
├── word-masters.js
├── verify-word.js
├── words.js
└── README.md
```

---

# ⚙️ How The JavaScript Works (Full Process)

This project logic runs in several stages:

---

# 1️⃣ Generate Daily Word

File: `words.js`

```js
async function generateWord() {
  let res = await fetch(
    "https://random-word-api.herokuapp.com/word?length=5"
  );

  let data = await res.json();

  return data[0];
}
```

## Process:

1. Sends request to Random Word API
2. Gets random 5 letter word
3. Returns the word

Example:

```
apple
chair
table
```

---

# 2️⃣ Verify Word Exists

File: `verify-word.js`

```js
async function verifyWord(word)
```

## Process:

1. Sends request to Dictionary API

```
https://api.dictionaryapi.dev/api/v2/entries/en/word
```

2. If exists → return true
3. If not → return false

Purpose:

Prevent invalid words like:

```
asdas
zzzzz
```

---

# 3️⃣ Initialize Game Board

File: `word-masters.js`

```js
const COLS = 5;
const ROWS = 6;
```

Creates:

```
6 rows
5 columns
```

Board Array:

```js
const board = Array.from({ length: ROWS }, () => Array(COLS).fill(""));
```

Example:

```
[
 ["","","","",""],
 ["","","","",""],
 ["","","","",""],
]
```

---

# 4️⃣ Handle User Input

Function:

```js
function handleInput(e)
```

Process:

1. Gets letter from input
2. Converts to lowercase
3. Stores in board array

Example:

User types:

```
A
P
P
L
E
```

Board becomes:

```
["a","p","p","l","e"]
```

---

# 5️⃣ Handle Backspace

Function:

```js
handleBackspace()
```

Process:

• Deletes letter
• Moves cursor back
• Updates board

---

# 6️⃣ Check Word When Row Complete

Function:

```js
checkWord()
```

Process:

Step 1:

Join letters

```js
const guessedWord = board[currentRow].join("");
```

Result:

```
apple
```

---

Step 2:

Verify word using API

```js
await verifyWord(guessedWord)
```

---

Step 3:

Compare with correct word

```
todayWord
```

---

# 7️⃣ Color Logic

Function:

```js
checkLetters()
```

Logic:

```
if correct position → green

if exists → yellow

if not exists → gray
```

Example:

Correct word:

```
APPLE
```

Guess:

```
APRON
```

Result:

```
A → green
P → green
R → gray
O → gray
N → gray
```

---

# 8️⃣ Move to Next Row

```js
currentRow++
```

Player gets next attempt.

---

# 9️⃣ Win Condition

If:

```js
guessedWord === todayWord
```

Game ends.

---

# 🔟 Game Over Condition

If:

```
currentRow === 6
```

Game ends.

---

# 🎨 CSS Color Classes

```
.correct → Green
.close → Yellow
.wrong → Gray
```

---

# 🧠 Complete Game Flow Diagram

```
Start
 ↓
Generate Word
 ↓
Verify Word
 ↓
User Input
 ↓
Store in Array
 ↓
Check Word
 ↓
Color Feedback
 ↓
Win or Next Row
 ↓
Game Over or Win
```

---

# 🌐 APIs Used

Random Word API

Dictionary API

---

# 🚀 How To Run

Step 1:

Download project

Step 2:

Open

```
index.html
```

Step 3:

Play game 🎉

---

# 🧩 Core Concepts Used

JavaScript Concepts:

• Arrays
• Functions
• Async / Await
• Fetch API
• DOM Manipulation
• Event Listeners
• Loops
• Conditions

---

# 🏁 Summary

This project demonstrates:

• Real world API usage
• Game logic implementation
• DOM control
• Async programming

---

# 👨‍💻 Author

Radowan Islam

---

# 🎉 Finished
