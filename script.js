const positions = [0, 0, 0, 0]; // positions of 4 players
let currentPlayer = 0;
let currentRoll = 0;
let currentAnswer = 0;

function rollDice() {
  currentRoll = Math.floor(Math.random() * 6) + 1;
  document.getElementById("dice").textContent = `🎲 ${currentRoll}`;

  generateQuestion();
}

function generateQuestion() {
  const a = Math.floor(Math.random() * 10) + 1;
  const b = Math.floor(Math.random() * 10) + 1;
  const ops = ['+', '-', '*'];
  const op = ops[Math.floor(Math.random() * ops.length)];

  currentAnswer = eval(`${a}${op}${b}`);
  document.getElementById("question").textContent = `Player ${currentPlayer + 1}, what is ${a} ${op} ${b}?`;
  document.getElementById("answerInput").value = '';
}

function submitAnswer() {
  const userAnswer = parseInt(document.getElementById("answerInput").value);
  if (userAnswer === currentAnswer) {
    positions[currentPlayer] += currentRoll;
    if (positions[currentPlayer] > 9) positions[currentPlayer] = 9; // max cell
    updateBoard();
  } else {
    alert("Wrong answer! Try again on your next turn.");
  }
  currentPlayer = (currentPlayer + 1) % 4;
  document.getElementById("currentPlayer").textContent = currentPlayer + 1;
  document.getElementById("question").textContent = '';
}

function updateBoard() {
  // Clear all tokens
  document.querySelectorAll(".cell").forEach(cell => cell.innerHTML = "");

  // Add tokens
  positions.forEach((pos, index) => {
    const token = document.createElement("div");
    token.classList.add("token", `p${index + 1}`);
    document.getElementById(`cell-${pos}`).appendChild(token);
  });
}

updateBoard(); // Initialize board
