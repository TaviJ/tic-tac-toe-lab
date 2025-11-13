/*-------------------------------- Constants --------------------------------*/
const winningCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const jsConfetti = new JSConfetti();

/*---------------------------- Variables (state) ----------------------------*/
let board;
let turn;
let winner;

/*------------------------ Cached Element References ------------------------*/
const squareEls = document.querySelectorAll(".sqr");
const messageEl = document.getElementById("message");
const resetBtn = document.getElementById("reset-btn");

/*-------------------------------- Functions --------------------------------*/
function init() {
  board = Array(9).fill(null);
  turn = "X";
  winner = null;
  resetBtn.style.display = "none";

  squareEls.forEach((sqr) => {
    sqr.textContent = "";
    sqr.style.color = "";
  });

  messageEl.textContent = `It's ${turn}'s turn`;
}

function render() {
  board.forEach((value, idx) => {
    const square = squareEls[idx];
    square.textContent = value || "";

    if (value === "X") {
      square.style.color = "#98f4a2"; 
    } else if (value === "O") {
      square.style.color = "#b47ddb"; 
    } else {
      square.style.color = "";
    }
  });

  if (winner === "T") {
    messageEl.textContent = "It's a tie!";
    resetBtn.style.display = "inline-block";
  } else if (winner) {
    messageEl.textContent = `🎉 ${winner} wins!`;
    resetBtn.style.display = "inline-block";
  
jsConfetti.addConfetti({
  confettiColors: ["#ff0a54", "#ad84c8", "#70ffbf", "#8b85ff", "#fbb1bd", "#f3bef9"],
  confettiNumber: 300,
});

setTimeout(() => {
  jsConfetti.addConfetti({
    emojis: ["🌟"],
    emojiSize: 40,
    confettiNumber: 100,
  });
}, 400);

    
  } else {
    messageEl.textContent = `It's ${turn}'s turn`;
  }
}

function handleClick(evt) {
  const idx = parseInt(evt.target.id);
  if (board[idx] || winner) return;

  board[idx] = turn;
  winner = getWinner();

  if (!winner) turn = turn === "X" ? "O" : "X";

  render();
}

function getWinner() {
  for (let combo of winningCombos) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return board[a];
    }
  }
  return board.includes(null) ? null : "T";
}

/*----------------------------- Event Listeners -----------------------------*/
squareEls.forEach((square) => square.addEventListener("click", handleClick));
resetBtn.addEventListener("click", init);


init();
