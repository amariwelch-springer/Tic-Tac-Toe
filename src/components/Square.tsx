import Cross from './Cross';
import Circle from './Circle';
import type { SquareValue } from '../Types';

interface SquareProps {
  value: SquareValue;
}

const Square = ({ value }: SquareProps) => {
  return (
    <div className="flex items-center justify-center w-full h-full">
      {value === 'X' && <Cross />}
      {value === 'O' && <Circle />}
    </div>
  );
};

export default Square;