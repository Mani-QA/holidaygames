// Leaderboard Configuration
// Team scores for each day of the Ideagen Holiday Games

const CONFIG = {
    // Team information
    teams: [
        { id: 'red-giant', name: 'Red Giant', color: '#E74C3C' },
        { id: 'blue-moon', name: 'Blue Moon', color: '#3498DB' },
        { id: 'aasai-chocolate', name: 'Aasai Chocolate', color: '#124f12' },
        { id: 'manjal-veeran', name: 'Manjal Veeran', color: '#F1C40F' }
    ],

    // Game dates
    dates: ['15 Dec', '16 Dec', '17 Dec', '18 Dec'],

    // Scores for each team on each day
    // Format: { 'team-id': [day1Score, day2Score, day3Score, day4Score] }
    scores: {
        'red-giant': [6, 8, 10, 12],
        'blue-moon': [2, 3, 9, 11],
        'aasai-chocolate': [7, 4, 5, 15],
        'manjal-veeran': [5, 8, 13, 19]
    }
};

// Helper function to get team score for a specific day
function getTeamScore(teamId, dayIndex) {
    return CONFIG.scores[teamId][dayIndex] || 0;
}

// Helper function to get total score for a team
function getTotalScore(teamId) {
    return CONFIG.scores[teamId].reduce((sum, score) => sum + score, 0);
}

// Helper function to get the winner(s) of a specific day
function getDayWinners(dayIndex) {
    const dayScores = CONFIG.teams.map(team => ({
        team: team,
        score: getTeamScore(team.id, dayIndex)
    }));
    
    const maxScore = Math.max(...dayScores.map(t => t.score));
    
    // Only return winners if there's a non-zero score
    if (maxScore === 0) return [];
    
    return dayScores.filter(t => t.score === maxScore).map(t => t.team);
}

// Helper function to get overall winner(s)
function getOverallWinners() {
    const totalScores = CONFIG.teams.map(team => ({
        team: team,
        score: getTotalScore(team.id)
    }));
    
    const maxScore = Math.max(...totalScores.map(t => t.score));
    
    // Only return winners if there's a non-zero score
    if (maxScore === 0) return [];
    
    return totalScores.filter(t => t.score === maxScore);
}



