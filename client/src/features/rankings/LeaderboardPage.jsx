import React, { useEffect, useState } from 'react';
import client from '../../api/client';
import RankTierBadge from './RankTierBadge';

export default function LeaderboardPage() {
    const [board, setBoard] = useState([]);
    const [myRank, setMyRank] = useState(null);

    useEffect(() => {
        client.get('/rankings/leaderboard').then(({ data }) => setBoard(data.leaderboard));
        client.get('/rankings/me').then(({ data }) => setMyRank(data.ranking));
    }, []);

    return (
        <div className="page">
            <h2>🏆 Season Leaderboard</h2>
            {myRank && (
                <div className="my-rank-card">
                    <span>Your rank: <strong>#{myRank.position}</strong></span>
                    <RankTierBadge tier={myRank.rank_tier} />
                    <span>{myRank.season_xp.toLocaleString()} XP · {myRank.xp_to_next_tier} to next tier</span>
                </div>
            )}
            <ol className="leaderboard">
                {board.map((entry, i) => (
                    <li key={entry.user_id} className="leaderboard__row">
                        <span className="leaderboard__position">#{i + 1}</span>
                        <span className="leaderboard__username">{entry.username}</span>
                        <RankTierBadge tier={entry.rank_tier} />
                        <span className="leaderboard__xp">{entry.season_xp.toLocaleString()} XP</span>
                        <span className="leaderboard__level">Lv. {entry.current_level}</span>
                    </li>
                ))}
            </ol>
        </div>
    );
}
