import Square from './Square';
import type { SquareValue } from '../Types';

interface BoardProps {
  board: SquareValue[];
  handleClick: (i: number) => void;
}

const Board = ({ board, handleClick }: BoardProps) => {
  return (
    <div className="grid grid-cols-3 gap-3 p-4 bg-slate-900 rounded-2xl shadow-lg border border-slate-800">
      {board.map((value, i) => (
        <button
          key={i}
          type="button"
          onClick={() => handleClick(i)}
          className="flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 bg-slate-800 rounded-xl border border-slate-700 hover:bg-slate-700 transition duration-150 cursor-pointer"
        >
          <Square value={value} />
        </button>
      ))}
    </div>
  );
};

export default Board;