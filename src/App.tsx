
import { useState, useEffect } from 'react';
import Game from './components/Game';
import Leaderboard from './components/Leaderboard';
import type { PlayerRecord, ResultType } from './Types';

function App() {
  const [leaderboard, setLeaderboard] = useState<PlayerRecord[]>(() => {
    const saved = localStorage.getItem('ttt-leaderboard');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('ttt-leaderboard', JSON.stringify(leaderboard));
  }, [leaderboard]);

  function recordResult(username: string, result: ResultType) {
    setLeaderboard((prev) => {
      const existing = prev.find(
        (p) => p.username.toLowerCase() === username.toLowerCase()
      );
      if (existing) {
        return prev.map((p) =>
          p.username.toLowerCase() === username.toLowerCase()
            ? { ...p, [result]: p[result] + 1 }
            : p
        );
      }
      return [...prev, { username, wins: 0, losses: 0, squashes: 0, [result]: 1 }];
    });
  }

  function handleDeleteAll() {
    setLeaderboard([]);
  }

  function handleKeepTop3() {
    const top3 = [...leaderboard]
      .sort((a, b) => b.wins - a.wins || b.squashes - a.squashes || a.losses - b.losses)
      .slice(0, 3);
    setLeaderboard(top3);
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-extrabold tracking-tight bg-gradient-to-r from-sky-400 to-lime-400 bg-clip-text text-transparent">
            Amari&apos;s Tic-Tac-Toe
          </h1>
        </header>

        <main className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          <Game recordResult={recordResult} />
          <Leaderboard
            leaderboard={leaderboard}
            onDeleteAll={handleDeleteAll}
            onKeepTop3={handleKeepTop3}
          />
        </main>
      </div>
    </div>
  );
}

export default App;