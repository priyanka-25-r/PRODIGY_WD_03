let board = ["", "", "", "", "", "", "", "", ""];
let currentPlayer = "X";
let gameActive = true;

const winPatterns = [
    [0,1,2],[3,4,5],[6,7,8],
    [0,3,6],[1,4,7],[2,5,8],
    [0,4,8],[2,4,6]
];

// PLAYER CLICK
function handleClick(index) {
    if (board[index] !== "" || !gameActive) return;

    makeMove(index, "X");

    if (gameActive) {
        setTimeout(aiMove, 500); // AI delay
    }
}

// MAKE MOVE
function makeMove(index, player) {
    board[index] = player;
    document.getElementsByClassName("cell")[index].innerText = player;

    checkWinner();
}

// AI MOVE (SMART)
function aiMove() {
    let bestMove = minimax(board, "O").index;
    makeMove(bestMove, "O");
}

// MINIMAX ALGORITHM
function minimax(newBoard, player) {
    let empty = newBoard.map((val, i) => val === "" ? i : null).filter(v => v !== null);

    if (checkWin(newBoard, "X")) return { score: -10 };
    if (checkWin(newBoard, "O")) return { score: 10 };
    if (empty.length === 0) return { score: 0 };

    let moves = [];

    for (let i of empty) {
        let move = {};
        move.index = i;
        newBoard[i] = player;

        let result = minimax(newBoard, player === "O" ? "X" : "O");
        move.score = result.score;

        newBoard[i] = "";
        moves.push(move);
    }

    let bestMove;
    if (player === "O") {
        let bestScore = -Infinity;
        moves.forEach((m, i) => {
            if (m.score > bestScore) {
                bestScore = m.score;
                bestMove = i;
            }
        });
    } else {
        let bestScore = Infinity;
        moves.forEach((m, i) => {
            if (m.score < bestScore) {
                bestScore = m.score;
                bestMove = i;
            }
        });
    }

    return moves[bestMove];
}

// CHECK WIN
function checkWin(board, player) {
    return winPatterns.some(pattern =>
        pattern.every(index => board[index] === player)
    );
}

// CHECK GAME RESULT
function checkWinner() {
    if (checkWin(board, "X")) {
        document.getElementById("status").innerText = "You Win!";
        gameActive = false;
        return;
    }

    if (checkWin(board, "O")) {
        document.getElementById("status").innerText = "AI Wins!";
        gameActive = false;
        return;
    }

    if (!board.includes("")) {
        document.getElementById("status").innerText = "Draw!";
        gameActive = false;
    }
}

// RESET
function resetGame() {
    board = ["", "", "", "", "", "", "", "", ""];
    gameActive = true;

    let cells = document.getElementsByClassName("cell");
    for (let cell of cells) {
        cell.innerText = "";
    }

    document.getElementById("status").innerText = "Your Turn";
}