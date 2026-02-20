import React from 'react';

// XP needed for each level: 100 * (level-1)^1.5  (mirrors server formula)
function xpForLevel(level) {
    if (level <= 1) return 0;
    return Math.floor(100 * Math.pow(level - 1, 1.5));
}

export default function XPBar({ totalXp, level }) {
    const currentThreshold = xpForLevel(level);
    const nextThreshold = xpForLevel(level + 1);
    const progress = nextThreshold > currentThreshold
        ? ((totalXp - currentThreshold) / (nextThreshold - currentThreshold)) * 100
        : 100;

    return (
        <div className="xp-bar">
            <div className="xp-bar__label">
                <span>{totalXp.toLocaleString()} XP</span>
                <span>{Math.round(progress)}% to Lv.{level + 1}</span>
            </div>
            <div className="xp-bar__track">
                <div className="xp-bar__fill" style={{ width: `${Math.min(progress, 100)}%` }} />
            </div>
        </div>
    );
}
