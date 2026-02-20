import React from 'react';

const DIFF_MAP = {
    'FACIL': { bg: 'var(--diff-facil)', color: 'var(--diff-facil-text)', label: 'Fácil' },
    'MEDIO': { bg: 'var(--diff-medio)', color: 'var(--diff-medio-text)', label: 'Médio' },
    'DIFICIL': { bg: 'var(--diff-dificil)', color: 'var(--diff-dificil-text)', label: 'Difícil' },
    'MUITO_DIFICIL': { bg: 'var(--diff-muito-dificil)', color: 'var(--diff-muito-dificil-text)', label: 'Boss' }
};

export default function DifficultyBadge({ difficulty }) {
    if (!difficulty) return null;

    const config = DIFF_MAP[difficulty] || DIFF_MAP['MEDIO'];

    return (
        <span
            className="difficulty-badge"
            style={{
                backgroundColor: config.bg,
                color: config.color,
                padding: '0.2rem 0.5rem',
                borderRadius: '6px',
                fontSize: '0.7rem',
                fontWeight: '800',
                textTransform: 'uppercase',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.2rem',
                boxShadow: `0 2px 4px ${config.color}30`
            }}
        >
            {difficulty === 'MUITO_DIFICIL' && <span>💀</span>}
            {difficulty === 'DIFICIL' && <span>🔥</span>}
            {config.label}
        </span>
    );
}

