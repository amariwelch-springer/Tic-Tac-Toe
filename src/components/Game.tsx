import { useState } from 'react';
import Board from './Board';
import type { ResultType, SquareValue } from '../Types';

interface GameProps {
  recordResult: (username: string, result: ResultType) => void;
}

function calculateWinner(squares: SquareValue[]): SquareValue {
  const lines = Array.of(
    Array.of(0, 1, 2),
    Array.of(3, 4, 5),
    Array.of(6, 7, 8),
    Array.of(0, 3, 6),
    Array.of(1, 4, 7),
    Array.of(2, 5, 8),
    Array.of(0, 4, 8),
    Array.of(2, 4, 6)
  );

  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return squares[a];
    }
  }
  return null;
}

const Game = ({ recordResult }: GameProps) => {
  const [board, setBoard] = useState<SquareValue[]>(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [playerX, setPlayerX] = useState('Amari');
  const [playerO, setPlayerO] = useState('Guest');
  const [matchRecorded, setMatchRecorded] = useState(false);

  const winner = calculateWinner(board);
  const isDraw = !winner && board.every(Boolean);

  function handleClick(i: number) {
    if (winner || board[i]) return;

    const next = board.slice();
    next[i] = xIsNext ? 'X' : 'O';
    setBoard(next);
    setXIsNext(!xIsNext);

    const nextWinner = calculateWinner(next);
    const nextDraw = !nextWinner && next.every(Boolean);

    if (!matchRecorded) {
      const nameX = playerX.trim() || 'Player X';
      const nameO = playerO.trim() || 'Player O';

      if (nextWinner === 'X') {
        recordResult(nameX, 'wins');
        recordResult(nameO, 'losses');
        setMatchRecorded(true);
      } else if (nextWinner === 'O') {
        recordResult(nameO, 'wins');
        recordResult(nameX, 'losses');
        setMatchRecorded(true);
      } else if (nextDraw) {
        recordResult(nameX, 'squashes');
        recordResult(nameO, 'squashes');
        setMatchRecorded(true);
      }
    }
  }

  function resetGame() {
    setBoard(Array(9).fill(null));
    setXIsNext(true);
    setMatchRecorded(false);
  }

  let status;
  if (winner) {
    const winnerName = winner === 'X' ? playerX || 'Player X' : playerO || 'Player O';
    status = `Winner: ${winnerName} (${winner})`;
  } else if (isDraw) {
    status = 'Draw! (Squash)';
  } else {
    const currentName = xIsNext ? playerX || 'Player X' : playerO || 'Player O';
    status = `Next player: ${currentName} (${xIsNext ? 'X' : 'O'})`;
  }

  return (
    <div className="flex flex-col items-center gap-5 bg-slate-900/60 p-6 rounded-2xl border border-slate-800 shadow-xl">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-sky-400 mb-1">
            Player X
          </label>
          <input
            type="text"
            value={playerX}
            onChange={(e) => setPlayerX(e.target.value)}
            placeholder="Enter Player X name"
            className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-sky-400"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-lime-400 mb-1">
            Player O
          </label>
          <input
            type="text"
            value={playerO}
            onChange={(e) => setPlayerO(e.target.value)}
            placeholder="Enter Player O name"
            className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white focus:outline-none focus:border-lime-400"
          />
        </div>
      </div>

      <div className="text-lg font-bold px-4 py-2 rounded-lg bg-slate-800 text-amber-300 border border-slate-700 w-full text-center">
        {status}
      </div>

      <Board board={board} handleClick={handleClick} />

      <button
        type="button"
        onClick={resetGame}
        className="w-full py-2.5 px-4 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded-xl transition cursor-pointer"
      >
        New Match
      </button>
    </div>
  );
};

export default Game;