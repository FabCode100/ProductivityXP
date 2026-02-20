import React, { useEffect, useState } from 'react';
import './FloatingXP.css';

export default function FloatingXP() {
    const [xpEffects, setXpEffects] = useState([]);

    useEffect(() => {
        const handleXpGained = (e) => {
            const { xp } = e.detail;
            const newEffect = {
                id: Date.now() + Math.random(),
                xp: xp,
                // Randomize horizontal position slightly around the center
                left: 50 + (Math.random() * 10 - 5) + '%'
            };

            setXpEffects((prev) => [...prev, newEffect]);

            // Remove after animation finishes (1.2s)
            setTimeout(() => {
                setXpEffects((prev) => prev.filter(effect => effect.id !== newEffect.id));
            }, 1200);
        };

        window.addEventListener('xp-gained', handleXpGained);
        return () => window.removeEventListener('xp-gained', handleXpGained);
    }, []);

    if (xpEffects.length === 0) return null;

    return (
        <div className="floating-xp-container">
            {xpEffects.map(effect => (
                <div
                    key={effect.id}
                    className="floating-xp-text"
                    style={{ left: effect.left }}
                >
                    +{effect.xp} XP
                </div>
            ))}
        </div>
    );
}
