import PlayerRow from './PlayerRow';
import DeleteControls from './DeleteControls';
import type { PlayerRecord } from '../Types';

interface LeaderboardProps {
  leaderboard: PlayerRecord[];
  onDeleteAll: () => void;
  onKeepTop3: () => void;
}

const Leaderboard = ({ leaderboard, onDeleteAll, onKeepTop3 }: LeaderboardProps) => {
  const sortedPlayers = [...leaderboard].sort(
    (a, b) => b.wins - a.wins || b.squashes - a.squashes || a.losses - b.losses
  );

  return (
    <div className="flex flex-col justify-between bg-slate-900/60 p-6 rounded-2xl border border-slate-800 shadow-xl">
      <div>
        <h2 className="text-xl font-bold text-white mb-4 flex items-center justify-between">
          <span>Leaderboard</span>
          <span className="text-xs font-normal text-slate-400">
            {leaderboard.length} {leaderboard.length === 1 ? 'player' : 'players'}
          </span>
        </h2>

        {sortedPlayers.length === 0 ? (
          <div className="text-center py-12 text-slate-400 border border-dashed border-slate-800 rounded-xl">
            No matches recorded yet. Finish a game to log stats!
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-slate-800">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-800/80 text-slate-300 text-xs uppercase tracking-wider">
                  <th className="py-3 px-4">Rank</th>
                  <th className="py-3 px-4">Player</th>
                  <th className="py-3 px-4 text-center">Wins</th>
                  <th className="py-3 px-4 text-center">Losses</th>
                  <th className="py-3 px-4 text-center">Squashes</th>
                </tr>
              </thead>
              <tbody>
                {sortedPlayers.map((player, idx) => (
                  <PlayerRow key={player.username} player={player} rank={idx + 1} />
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <DeleteControls
        onDeleteAll={onDeleteAll}
        onKeepTop3={onKeepTop3}
        disabled={leaderboard.length === 0}
      />
    </div>
  );
};

export default Leaderboard;