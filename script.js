// ====== VARIABLES ======
let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameOver = false;

// Select DOM elements
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const resetBtn = document.getElementById("resetBtn");
const bgMusic = document.getElementById("bgmusic");
const clickSound = document.getElementById("clickSound");
const winSound = document.getElementById("winSound");
const drawsound  = document.getElementById("drawmusic");

// Set background music volume
bgMusic.volume = 0.2;

// Flag to start music once
let musicStarted = false;

// Winning combinations
const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8], // rows
    [0,3,6],[1,4,7],[2,5,8], // columns
    [0,4,8],[2,4,6]          // diagonals
];

// ====== EVENT LISTENERS ======

// Play background music on first click (browser autoplay rules)
document.addEventListener("click", () => {
    if (!musicStarted) {
        bgMusic.play().catch(() => {});
        musicStarted = true;
    }
}, { once: true });

// Cell click events
cells.forEach((cell, index) => {
    cell.addEventListener("click", () => makeMove(cell, index));
});

// Reset button click
resetBtn.addEventListener("click", resetGame);

// ====== FUNCTIONS ======

function makeMove(cell, index) {
    if (gameOver || board[index] !== "") return; // Ignore if taken or game over

    board[index] = currentPlayer;
    cell.textContent = currentPlayer;
    clickSound.play();

    // WIN CHECK
    if (checkWinner()) {
        winSound.play();
        statusText.textContent = `${currentPlayer} Wins!`;
        gameOver = true;
        return;
    }

    // DRAW CHECK
    if (!board.includes("")) {
        statusText.textContent = "It's a Draw!";
        drawsound.play();
        gameOver = true;
        return;
    }

    // SWITCH PLAYER
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = `${currentPlayer}'s Turn`;
}

function checkWinner() {
    return winPatterns.some(pattern => 
        board[pattern[0]] !== "" &&
        board[pattern[0]] === board[pattern[1]] &&
        board[pattern[1]] === board[pattern[2]]
    );
}

function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    currentPlayer = "X";
    gameOver = false;
    statusText.textContent = "X's Turn";

    cells.forEach(cell => {
        cell.textContent = "";
    });
}
