import { useState } from 'react';

type SquareValue = 'X' | 'O' | null;

function calculateWinner(squares: SquareValue[]): SquareValue {
  const lines = [,
 ,
 ,
 ,
 ,
 ,
 ,
 ,
  ];
  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

// Inside your component function:
const [board, setBoard] = useState<SquareValue[]>(Array(9).fill(null));
const [xIsNext, setXIsNext] = useState(true);

function handleClick(i: number) {
  if (calculateWinner(board) || board[i]) return;
  const next = board.slice();
  next[i] = xIsNext ? 'X' : 'O';
  setBoard(next);
  setXIsNext(!xIsNext);
}

const winner = calculateWinner(board);
const isDraw = !winner && board.every(Boolean);

let status;
if (winner) status = `Winner: ${winner}`;
else if (isDraw) status = "Draw!";
else status = `Next player: ${xIsNext ? 'X' : 'O'}`;