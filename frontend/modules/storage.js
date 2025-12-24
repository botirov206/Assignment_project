const HIGH_SCORES_KEY = 'quizAppHighScores';

export function getHighScores() {
    const scores = localStorage.getItem(HIGH_SCORES_KEY);
    return scores ? JSON.parse(scores) : [];
}

export function saveScore(name, score) {
    const scores = getHighScores();
    const newScore = { name, score, date: new Date().toISOString() };
    
    scores.push(newScore);
    scores.sort((a, b) => b.score - a.score); // Sort descending
    
    // Keep only top 3
    const topScores = scores.slice(0, 3);
    
    localStorage.setItem(HIGH_SCORES_KEY, JSON.stringify(topScores));
    return topScores;
}
