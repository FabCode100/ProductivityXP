import React, { useEffect, useState } from 'react';
import client from '../../api/client';

export default function SeasonBanner() {
    const [season, setSeason] = useState(null);

    useEffect(() => {
        client.get('/seasons/active').then(({ data }) => setSeason(data.season)).catch(() => { });
    }, []);

    if (!season) return null;

    const endsAt = new Date(season.ends_at);
    const daysLeft = Math.max(0, Math.ceil((endsAt - Date.now()) / 86400000));

    return (
        <div className="season-banner">
            <span className="season-banner__name">🎮 {season.name}</span>
            <span className="season-banner__days">{daysLeft} days left</span>
        </div>
    );
}
