/**
 * Resolve rank tier from season XP.
 * Tiers: bronze → silver → gold → platinum → diamond → legendary
 */
const TIERS = [
    { tier: 'legendary', threshold: 25000 },
    { tier: 'diamond', threshold: 10000 },
    { tier: 'platinum', threshold: 4000 },
    { tier: 'gold', threshold: 1500 },
    { tier: 'silver', threshold: 500 },
    { tier: 'bronze', threshold: 0 },
];

/**
 * @param {number} seasonXp
 * @returns {'bronze'|'silver'|'gold'|'platinum'|'diamond'|'legendary'}
 */
function tierForSeasonXP(seasonXp) {
    for (const { tier, threshold } of TIERS) {
        if (seasonXp >= threshold) return tier;
    }
    return 'bronze';
}

/** Returns how much more XP is needed to reach the next tier */
function xpToNextTier(seasonXp) {
    for (let i = TIERS.length - 1; i >= 0; i--) {
        if (TIERS[i].threshold > seasonXp) {
            return TIERS[i].threshold - seasonXp;
        }
    }
    return 0; // already legendary
}

module.exports = { TIERS, tierForSeasonXP, xpToNextTier };
