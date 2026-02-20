import React from 'react';

export default function LevelBadge({ level }) {
    return (
        <div className="level-badge" title={`Nível ${level}`}>
            <div className="level-badge__content">
                <span className="level-badge__label">LVL</span>
                <span className="level-badge__number">{level}</span>
            </div>
        </div>
    );
}
