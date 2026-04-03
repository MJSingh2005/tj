import React, { useMemo } from 'react';
import { Crown, Trophy, TrendingUp } from 'lucide-react';

export default function PointsLeaderboard({ userPoints }: { userPoints: number }) {
  const leaderboard = useMemo(() => {
    // Dummy leaderboard logic: other players are close to the user's dynamic score.
    const base = Math.max(0, userPoints);
    return [
      { rank: 1, name: 'EcoMaster2024', points: base + 700, avatar: '🌟', change: 0 },
      { rank: 2, name: 'GreenGuru', points: base + 500, avatar: '🌱', change: 1 },
      { rank: 3, name: 'WasteWarrior', points: base + 260, avatar: '♻️', change: -1 },
      { rank: 4, name: 'PlasticHunter', points: base + 120, avatar: '🎯', change: 2 },
      { rank: 5, name: 'EcoChampion', points: base + 40, avatar: '🏆', change: 0 },
      { rank: 6, name: 'You', points: base, avatar: '👤', change: 3 },
    ];
  }, [userPoints]);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-green-500 to-emerald-600 flex items-center justify-center">
            <Crown className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Rewards & Leaderboard</h3>
            <p className="text-sm text-gray-600">Dummy points system driven by bin alerts</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-sm text-gray-600">Your points</p>
          <div className="flex items-center justify-end gap-2">
            <Trophy className="w-4 h-4 text-green-600" />
            <span className="text-2xl font-bold text-gray-900">{userPoints.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="space-y-3">
        {leaderboard
          .slice()
          .sort((a, b) => b.points - a.points)
          .map((player, idx) => {
            const isYou = player.name === 'You';
            return (
              <div
                key={player.name}
                className={`flex items-center justify-between gap-4 p-4 rounded-xl border ${
                  isYou ? 'border-green-200 bg-green-50/40' : 'border-gray-100 hover:bg-gray-50'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-white ${
                      player.rank === 1
                        ? 'bg-gradient-to-r from-yellow-400 to-yellow-600'
                        : player.rank === 2
                          ? 'bg-gradient-to-r from-gray-400 to-gray-600'
                          : player.rank === 3
                            ? 'bg-gradient-to-r from-amber-600 to-yellow-700'
                            : 'bg-gradient-to-r from-green-400 to-emerald-500'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className={`font-semibold truncate ${isYou ? 'text-green-800' : 'text-gray-900'}`}>
                      {player.name}
                    </p>
                    <p className="text-sm text-gray-600">{player.points.toLocaleString()} points</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  {player.change !== 0 && (
                    <div className={`flex items-center gap-1 ${player.change > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      <TrendingUp className={`w-4 h-4 ${player.change < 0 ? 'rotate-180' : ''}`} />
                      <span className="text-sm font-medium">{Math.abs(player.change)}</span>
                    </div>
                  )}
                  <span className="text-2xl">{player.avatar}</span>
                </div>
              </div>
            );
          })}
      </div>
    </div>
  );
}

