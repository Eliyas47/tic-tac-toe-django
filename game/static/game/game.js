const board = document.getElementById("board");
const statusText = document.getElementById("status");
const clickSound = document.getElementById("clickSound");
const winSound = document.getElementById("winSound");

let cells = [];
let currentPlayer = "X";
let gameActive = false;
let gameMode = null; // "ai" or "friend"

const wins = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

// CREATE BOARD
for (let i = 0; i < 9; i++) {
    const btn = document.createElement("button");
    btn.className = "cell";
    btn.onclick = () => handleMove(btn);
    board.appendChild(btn);
    cells.push(btn);
}

// SET GAME MODE
function setMode(mode) {
    gameMode = mode;
    resetGame();
    gameActive = true;
    statusText.innerText =
        mode === "ai" ? "Your Turn (X vs 🤖)" : "Player X's Turn";
}

// HANDLE MOVE
function handleMove(cell) {
    if (!gameActive || cell.innerText) return;

    clickSound.play();
    cell.innerText = currentPlayer;
    cell.classList.add(currentPlayer);

    if (checkWin(currentPlayer)) {
        endGame(`${currentPlayer} Wins!`);
        return;
    }

    if (isDraw()) return;

    if (gameMode === "ai" && currentPlayer === "X") {
        currentPlayer = "O";
        statusText.innerText = "AI Thinking 🤖...";
        setTimeout(aiMove, 400);
    } else {
        currentPlayer = currentPlayer === "X" ? "O" : "X";
        statusText.innerText = gameMode === "friend" ? `Player ${currentPlayer}'s Turn` : "Your Turn (X)";
    }
}

// AI MOVE
function aiMove() {
    let empty = cells.filter(c => !c.innerText);
    if (!empty.length) return;

    let cell = empty[Math.floor(Math.random() * empty.length)];
    cell.innerText = "O";
    cell.classList.add("O");

    if (checkWin("O")) {
        endGame("AI Wins 🤖");
        return;
    }

    if (isDraw()) return;

    currentPlayer = "X";
    statusText.innerText = "Your Turn (X)";
}

// CHECK WIN
function checkWin(p) {
    return wins.some(w => w.every(i => cells[i].innerText === p));
}

function isDraw() {
    if (cells.every(c => c.innerText)) {
        statusText.innerText = "🤝 Draw!";
        gameActive = false;
        return true;
    }
    return false;
}

function endGame(msg) {
    winSound.play();
    statusText.innerText = `🎉 ${msg}`;
    gameActive = false;
}

// RESET GAME
function resetGame() {
    cells.forEach(c => {
        c.innerText = "";
        c.className = "cell";
    });
    currentPlayer = "X";
}
