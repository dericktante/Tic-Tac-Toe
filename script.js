const Gameboard = (() => {
    const board = Array(9).fill(null);

    const getBoard = () => board;

    const placeMark = (index, mark) => {
        if (board[index] === null){
            board[index] = mark;
            return true;
        }
        return false;
    };

    const reset = () => {
        for (let  i = 0; i < board.length; i++) {
            board[i] = null;
        }
    };

    return {getBoard, placeMark, reset };

})();


const Player = (name, marker) => {
    return {name, marker};
};


const GameController = (() => {
    //Players
    let player1; 
    let player2;
    let currentPlayer;
    let gameOver = false;

    //win combinations
    const winningCombinations = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],
        [0, 4, 8],
        [2, 4, 6]
    ];

    //Check for win
    const checkWin = (board) => {
        for (let combo of winningCombinations) {
            const [a, b, c] = combo;
            if (board[a] && board[a] === board[b] && board[a] === board[c]) {
                return board[a]; 
            }
        }
        return null;
    };

    //Check for tie
    const checkTie = () => {
        const board = Gameboard.getBoard();
        return board.every(cell => cell !== null);
    };

    const setPlayers = (name1, name2) => {
        player1 = Player(name1 || "Player 1", "X");
        player2 = Player(name2 || "Player 2", "O");
        currentPlayer = player1;
    }

    //Play turn
    const playTurn = (index) => {
        if (gameOver) {
            return("Game over!");
        }

        if (Gameboard.placeMark(index, currentPlayer.marker)) {
            const winner = checkWin(Gameboard.getBoard());
            if (winner) {
                gameOver = true;
                const winnerName = winner === "X" ? player1.name : player2.name;
                return `${winnerName} wins!`;
            } else if (checkTie()) {
                gameOver = true;
                return "It's a tie!"    ;
            } else {
                currentPlayer = currentPlayer === player1 ? player2 : player1;
                return null;
            } 
        }  else {
                return "Cell already occupied. Try again.";
            }
    };

    //Reset game
    const resetGame = () => {
        Gameboard.reset();
        currentPlayer = player1;
        gameOver = false;
    };

    return { setPlayers, playTurn, resetGame }; 
})();


const DisplayController = (() => {
  const cells = document.querySelectorAll(".cell");
  const resultDisplay = document.getElementById("result");
  const resetBtn = document.getElementById("reset-btn");
  const startBtn = document.getElementById("start-btn");
  const name1Input = document.getElementById("player1-name");
  const name2Input = document.getElementById("player2-name");

  // Render the board
  const render = () => {
    const board = Gameboard.getBoard();
    cells.forEach((cell, index) => {
      cell.textContent = board[index] ? board[index] : "";
    });
  };

  const showResult = (message) => {
    resultDisplay.textContent = message;
  };

  // Handle cell clicks
  cells.forEach(cell => {
    cell.addEventListener("click", () => {
      const index = parseInt(cell.getAttribute("data-index"));
      const message = GameController.playTurn(index);
      render();
      if (message) showResult(message);
    });
  });

  // Handle reset
  resetBtn.addEventListener("click", () => {
    GameController.resetGame();
    render();
    showResult("");
  });

  // Handle start button
  startBtn.addEventListener("click", () => {
    GameController.setPlayers(name1Input.value, name2Input.value);
    GameController.resetGame();
    render();
    showResult("");
  });

  return { render, showResult };
})();