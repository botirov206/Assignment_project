import { getCategories, getQuestions } from './modules/api.js';
import { Game } from './modules/game.js';
import { UI } from './modules/ui.js';
import { saveScore, getHighScores } from './modules/storage.js';

const game = new Game();
let timerInterval;

// Initialize App
document.addEventListener('DOMContentLoaded', async () => {
    // Load High Scores
    UI.renderHighScores(getHighScores());
    
    // Load Categories for Settings
    const categories = await getCategories();
    UI.renderCategories(categories);
    
    setupEventListeners();
});

function setupEventListeners() {
    // Start Screen
    UI.elements.startBtn.addEventListener('click', handleStartGame);
    UI.elements.settingsBtn.addEventListener('click', () => UI.showScreen('settings-screen'));
    
    // Settings Screen
    UI.elements.saveSettingsBtn.addEventListener('click', handleSaveSettings);
    UI.elements.backToStartBtn.addEventListener('click', () => UI.showScreen('start-screen'));
    
    // Game Screen
    UI.elements.optionsContainer.addEventListener('click', handleOptionClick);
    UI.elements.nextBtn.addEventListener('click', handleNextQuestion);
    
    // Result Screen
    UI.elements.playAgainBtn.addEventListener('click', () => {
        UI.showScreen('start-screen');
        UI.renderHighScores(getHighScores());
    });
}

async function handleStartGame() {
    const name = UI.elements.nameInput.value.trim();
    if (!name) {
        alert('Please enter your name!');
        return;
    }
    
    game.setUserName(name);
    UI.elements.startBtn.disabled = true;
    UI.elements.startBtn.textContent = 'Loading...';
    
    try {
        const questions = await getQuestions(
            game.settings.amount,
            game.settings.category,
            game.settings.difficulty
        );
        
        if (questions.length === 0) {
            alert('No questions found for these settings. Try different ones.');
            UI.elements.startBtn.disabled = false;
            UI.elements.startBtn.textContent = 'Start Quiz';
            return;
        }
        
        game.setQuestions(questions);
        startGameLoop();
        
    } catch (error) {
        console.error(error);
        alert('Failed to start game.');
    } finally {
        UI.elements.startBtn.disabled = false;
        UI.elements.startBtn.textContent = 'Start Quiz';
    }
}

function handleSaveSettings() {
    const amount = parseInt(UI.elements.questionAmount.value);
    const category = UI.elements.categorySelect.value;
    const difficulty = UI.elements.difficultySelect.value;
    const time = parseInt(UI.elements.timerSelect.value);
    
    game.setSettings({
        amount,
        category,
        difficulty,
        timePerQuestion: time
    });
    
    UI.showScreen('start-screen');
}

function startGameLoop() {
    UI.showScreen('game-screen');
    loadQuestion();
}

function loadQuestion() {
    const question = game.getCurrentQuestion();
    UI.renderQuestion(
        question, 
        game.currentQuestionIndex, 
        game.questions.length, 
        game.score
    );
    
    startTimer();
}

function startTimer() {
    clearInterval(timerInterval);
    let timeLeft = game.settings.timePerQuestion;
    UI.updateTimer(timeLeft);
    
    timerInterval = setInterval(() => {
        timeLeft--;
        UI.updateTimer(timeLeft);
        
        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeUp();
        }
    }, 1000);
}

function handleOptionClick(e) {
    if (!e.target.classList.contains('option-btn')) return;
    if (e.target.disabled) return; // Prevent multiple clicks
    
    clearInterval(timerInterval);
    
    const selectedAnswer = e.target.dataset.value;
    const isCorrect = game.checkAnswer(selectedAnswer);
    
    UI.showFeedback(e.target, isCorrect, game.getCurrentQuestion().correct_answer);
    UI.elements.scoreDisplay.textContent = `Score: ${game.score}`;
}

function handleTimeUp() {
    const correctAnswer = game.getCurrentQuestion().correct_answer;
    UI.showTimeUp(correctAnswer);
}

function handleNextQuestion() {
    if (game.nextQuestion()) {
        loadQuestion();
    } else {
        endGame();
    }
}

function endGame() {
    saveScore(game.userName, game.score);
    UI.showResults(game.score, game.questions.length);
    UI.showScreen('result-screen');
}
