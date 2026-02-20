/**
 * XP & Level calculation helpers.
 *
 * Level curve: XP needed for level N = 100 * N^1.5 (cumulative)
 * Example: L1→L2 = 100, L2→L3 ~= 283, L3→L4 ~= 520 …
 */

/** Total XP threshold to reach a given level */
function xpForLevel(level) {
    if (level <= 1) return 0;
    return Math.floor(100 * Math.pow(level - 1, 1.5));
}

/** Derive current level from total XP */
function levelForXP(totalXp) {
    let level = 1;
    while (xpForLevel(level + 1) <= totalXp) {
        level++;
    }
    return level;
}

/** XP still needed to advance from current level to next */
function xpToNextLevel(totalXp) {
    const current = levelForXP(totalXp);
    return xpForLevel(current + 1) - totalXp;
}

/**
 * Calculate XP reward for completing a task.
 * @param {'low'|'medium'|'high'|'critical'} priority
 * @param {Date|null} dueAt
 * @param {Date} completedAt
 * @returns {number}
 */
function calcTaskXP(priority, dueAt, completedAt) {
    const base = { low: 5, medium: 10, high: 20, critical: 35 };
    const earlyBonus = { low: 0, medium: 5, high: 10, critical: 20 };
    const overduePenalty = { low: 0, medium: 3, high: 5, critical: 10 };

    let xp = base[priority] ?? 10;

    if (dueAt) {
        const due = new Date(dueAt);
        const done = new Date(completedAt);
        if (done < due) {
            xp += earlyBonus[priority] ?? 0;
        } else if (done > due) {
            xp = Math.max(1, xp - (overduePenalty[priority] ?? 0));
        }
    }

    return xp;
}

module.exports = { xpForLevel, levelForXP, xpToNextLevel, calcTaskXP };
