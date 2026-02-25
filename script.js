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
    const player1 = Player("Player 1", "X");
    const player2 = Player("Player 2", "O");
    //Game state 
    let currentPlayer = player1;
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

    //Play turn
    const playTurn = (index) => {
        if (gameOver) {
            console.log("Game over!");
            return;
        }   

    if (Gameboard.placeMark(index, currentPlayer.marker)) {
        const winner = checkWin(Gameboard.getBoard());
        if (winner) {
            console.log(`${winner} wins!`);
            gameOver = true;
        } else if (checkTie()) {
            console.log("It's a tie!");
            gameOver = true;
        } else {
            currentPlayer = currentPlayer === player1 ? player2 : player1;
        } 
     }  else {
            console.log("Cell already occupied. Try again.");
        }
    };

    //Reset game
    const resetGame = () => {
        Gameboard.reset();
        currentPlayer = player1;
        gameOver = false;
    };

    return { playTurn, resetGame }; 
})();