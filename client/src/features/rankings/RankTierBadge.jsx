import React from 'react';

const TIER_COLORS = {
    bronze: '#cd7f32', silver: '#c0c0c0', gold: '#ffd700',
    platinum: '#e5e4e2', diamond: '#b9f2ff', legendary: '#ff6ec7',
};

export default function RankTierBadge({ tier }) {
    return (
        <span
            className="rank-tier-badge"
            style={{ background: TIER_COLORS[tier] ?? '#888' }}
        >
            {tier?.toUpperCase()}
        </span>
    );
}
