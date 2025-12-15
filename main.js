// Main JavaScript for Leaderboard Rendering

document.addEventListener('DOMContentLoaded', () => {
    initializeLeaderboard();
    createSnowEffect();
});

// Initialize the leaderboard
function initializeLeaderboard() {
    renderWinnerSection();
    renderLeaderboard();
}

// Render the winner section
function renderWinnerSection() {
    const winnerSection = document.getElementById('winner-section');
    const overallWinners = getOverallWinners();

    if (overallWinners.length === 0) {
        winnerSection.innerHTML = `
            <div class="no-winner">
                <p>🎮 Games in progress... Winner will be announced soon! 🎮</p>
            </div>
        `;
        return;
    }

    // Handle single or multiple winners (tie)
    const winnerNames = overallWinners.map(w => w.team.name).join(' & ');
    const totalScore = overallWinners[0].score;

    winnerSection.innerHTML = `
        <div class="winner-card">
            <p class="winner-label">🌟 Current Leader 🌟</p>
            <div class="winner-content">
                <span class="winner-trophy">🏆</span>
                <div>
                    <h3 class="winner-name">${winnerNames}</h3>
                    <p class="winner-score">Total Score: ${totalScore} points</p>
                </div>
                <span class="winner-trophy">🏆</span>
            </div>
        </div>
    `;
}

// Render the leaderboard grid
function renderLeaderboard() {
    const leaderboard = document.getElementById('leaderboard');
    let html = '';

    CONFIG.dates.forEach((date, dayIndex) => {
        const dayWinners = getDayWinners(dayIndex);
        const dayWinnerIds = dayWinners.map(t => t.id);

        html += `
            <div class="day-row">
                <div class="day-label">
                    <span class="day-label-icon">📅</span>
                    ${date}
                </div>
                <div class="team-grid">
        `;

        CONFIG.teams.forEach(team => {
            const score = getTeamScore(team.id, dayIndex);
            const isWinner = dayWinnerIds.includes(team.id);
            const isZeroScore = score === 0;

            const winnerClasses = isWinner ? 'day-winner' : '';
            const zeroClass = isZeroScore ? 'zero-score' : '';

            html += `
                <div class="team-block ${winnerClasses} ${zeroClass}" style="--team-color: ${team.color}">
                    ${isWinner ? '<div class="winner-badges">👑🏆</div>' : ''}
                    <div class="team-color-indicator">${getTeamEmoji(team.id)}</div>
                    <h4 class="team-name">${team.name}</h4>
                    <div class="team-score">${score}</div>
                    <p class="score-label">Points</p>
                </div>
            `;
        });

        html += `
                </div>
            </div>
        `;
    });

    leaderboard.innerHTML = html;
}

// Get emoji for each team
function getTeamEmoji(teamId) {
    const emojis = {
        'red-giant': '🔴',
        'blue-moon': '🌙',
        'aasai-chocolate': '🍫',
        'manjal-veeran': '⭐'
    };
    return emojis[teamId] || '🎮';
}

// Create snow effect
function createSnowEffect() {
    const snowContainer = document.getElementById('snow');
    const snowflakes = ['❄', '❅', '❆', '✻', '✼'];
    const numberOfSnowflakes = 50;

    for (let i = 0; i < numberOfSnowflakes; i++) {
        const snowflake = document.createElement('div');
        snowflake.className = 'snowflake';
        snowflake.textContent = snowflakes[Math.floor(Math.random() * snowflakes.length)];
        
        // Random properties
        const startLeft = Math.random() * 100;
        const animationDuration = 5 + Math.random() * 10;
        const fontSize = 0.5 + Math.random() * 1.5;
        const delay = Math.random() * 5;

        snowflake.style.left = `${startLeft}%`;
        snowflake.style.fontSize = `${fontSize}rem`;
        snowflake.style.animationDuration = `${animationDuration}s`;
        snowflake.style.animationDelay = `${delay}s`;
        snowflake.style.opacity = 0.3 + Math.random() * 0.5;

        snowContainer.appendChild(snowflake);
    }
}

// Auto-refresh function (optional - for live updates)
function refreshLeaderboard() {
    renderWinnerSection();
    renderLeaderboard();
}

