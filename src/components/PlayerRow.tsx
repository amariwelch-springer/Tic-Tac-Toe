import type{ PlayerRecord } from "../Types";

interface PlayerRowProps {
  player: PlayerRecord;
  rank: number;
}

const PlayerRow = ({ player, rank }: PlayerRowProps) => {
  return (
    <tr className="border-b border-slate-800 hover:bg-slate-800/50 transition">
      <td className="py-3 px-4 font-semibold text-slate-400">#{rank}</td>
      <td className="py-3 px-4 font-bold text-white">{player.username}</td>
      <td className="py-3 px-4 text-center text-emerald-400 font-semibold">{player.wins}</td>
      <td className="py-3 px-4 text-center text-rose-400 font-semibold">{player.losses}</td>
      <td className="py-3 px-4 text-center text-amber-400 font-semibold">{player.squashes}</td>
    </tr>
  );
};

export default PlayerRow;