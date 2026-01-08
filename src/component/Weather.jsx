import React, { useState } from "react";
import './Weather.css'
import circle_icon from "../assets/circle.png";
import cross_icon from "../assets/cross.png";


const TicTacToe = () => {
  const [board, setBoard] = useState(Array(9).fill(null));
  const [turn, setTurn] = useState("X");
  const [winner, setWinner] = useState(null);

  const checkWinner = (b) => {
    const lines = [
      [0, 1, 2],
      [3, 4, 5],
      [6, 7, 8],
      [0, 3, 6],
      [1, 4, 7],
      [2, 5, 8],
      [0, 4, 8],
      [2, 4, 6],
    ];
    for (let [a, b1, c] of lines) {
      if (b[a] && b[a] === b[b1] && b[a] === b[c]) {
        return b[a];
      }
    }
    return null;
  };

  const handleClick = (index) => {
    if (board[index] || winner) return;
    const newBoard = [...board];
    newBoard[index] = turn;
    const win = checkWinner(newBoard);
    setBoard(newBoard);
    if (win) {
      setWinner(win);
    } else {
      setTurn(turn === "X" ? "O" : "X");
    }
  };

  const restart = () => {
    setBoard(Array(9).fill(null));
    setTurn("X");
    setWinner(null);
  };

  return (
    <div className="tic-tac-toe">
      <h2>Tic Tac Toe</h2>
      <div className="status">
        {winner ? `Winner: ${winner}` : `Turn: ${turn}`}
      </div>

      <div className="board">
        {board.map((cell, i) => (
          <div key={i} className="cell" onClick={() => handleClick(i)}>
            {cell === "X" && (
              <img src={cross_icon} alt="X" className="icon" />
            )}
            {cell === "O" && (
              <img src={circle_icon} alt="O" className="icon" />
            )}
          </div>
        ))}
      </div>

      <button onClick={restart} className="btn">
        Restart Game
      </button>
    </div>
  );
};

export default TicTacToe;
