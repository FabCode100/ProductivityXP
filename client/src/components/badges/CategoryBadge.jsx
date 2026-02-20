import React from 'react';

const CATEGORY_MAP = {
    'Trabalho': 'var(--cat-trabalho)',
    'Estudo': 'var(--cat-estudo)',
    'Saúde': 'var(--cat-saude)',
    'Pessoal': 'var(--cat-pessoal)',
    'Outro': 'var(--cat-outro)'
};

export default function CategoryBadge({ category }) {
    if (!category) return null;

    // Fallback to "Outro" color if mapped category isn't found
    const bgColor = CATEGORY_MAP[category] || CATEGORY_MAP['Outro'];

    return (
        <span
            className="category-badge"
            style={{
                backgroundColor: `${bgColor}20`, // 20% opacity using hex logic handled by the engine or fallback 
                color: bgColor,
                border: `1px solid ${bgColor}50`,
                padding: '0.25rem 0.75rem',
                borderRadius: '999px',
                fontSize: '0.75rem',
                fontWeight: 'bold',
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                display: 'inline-block'
            }}
        >
            {category}
        </span>
    );
}
