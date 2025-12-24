export const UI = {
    elements: {
        startScreen: document.getElementById('start-screen'),
        settingsScreen: document.getElementById('settings-screen'),
        gameScreen: document.getElementById('game-screen'),
        resultScreen: document.getElementById('result-screen'),
        
        // Start Screen
        nameInput: document.getElementById('username'),
        startBtn: document.getElementById('start-btn'),
        settingsBtn: document.getElementById('settings-btn'),
        highScoresList: document.getElementById('high-scores-list'),
        
        // Settings Screen
        questionAmount: document.getElementById('amount'),
        categorySelect: document.getElementById('category'),
        difficultySelect: document.getElementById('difficulty'),
        timerSelect: document.getElementById('timer-setting'),
        saveSettingsBtn: document.getElementById('save-settings-btn'),
        backToStartBtn: document.getElementById('back-to-start-btn'),
        
        // Game Screen
        questionText: document.getElementById('question-text'),
        optionsContainer: document.getElementById('options-container'),
        timerDisplay: document.getElementById('timer'),
        scoreDisplay: document.getElementById('score'),
        questionCountDisplay: document.getElementById('question-count'),
        nextBtn: document.getElementById('next-btn'),
        
        // Result Screen
        finalScore: document.getElementById('final-score'),
        resultMessage: document.getElementById('result-message'),
        playAgainBtn: document.getElementById('play-again-btn')
    },

    showScreen(screenId) {
        // Hide all screens
        ['start-screen', 'settings-screen', 'game-screen', 'result-screen'].forEach(id => {
            document.getElementById(id).classList.add('hidden');
        });
        // Show requested screen
        document.getElementById(screenId).classList.remove('hidden');
    },

    renderCategories(categories) {
        const select = this.elements.categorySelect;
        select.innerHTML = '<option value="">Any Category</option>';
        categories.forEach(cat => {
            const option = document.createElement('option');
            option.value = cat.id;
            option.textContent = cat.name;
            select.appendChild(option);
        });
    },

    renderHighScores(scores) {
        const list = this.elements.highScoresList;
        list.innerHTML = '';
        if (scores.length === 0) {
            list.innerHTML = '<li>No high scores yet!</li>';
            return;
        }
        scores.forEach((s, index) => {
            const li = document.createElement('li');
            li.textContent = `${index + 1}. ${s.name} - ${s.score} pts`;
            list.appendChild(li);
        });
    },

    renderQuestion(question, index, total, score) {
        this.elements.questionText.innerHTML = question.question; // API returns HTML entities
        this.elements.questionCountDisplay.textContent = `Question: ${index + 1}/${total}`;
        this.elements.scoreDisplay.textContent = `Score: ${score}`;
        
        this.elements.optionsContainer.innerHTML = '';
        
        // Mix correct and incorrect answers
        const answers = [...question.incorrect_answers, question.correct_answer];
        // Shuffle answers
        answers.sort(() => Math.random() - 0.5);
        
        answers.forEach(answer => {
            const btn = document.createElement('button');
            btn.classList.add('option-btn');
            btn.innerHTML = answer; // API returns HTML entities
            btn.dataset.value = answer;
            this.elements.optionsContainer.appendChild(btn);
        });
        
        this.elements.nextBtn.classList.add('hidden');
    },

    showFeedback(selectedBtn, isCorrect, correctAnswer) {
        const buttons = this.elements.optionsContainer.querySelectorAll('.option-btn');
        buttons.forEach(btn => {
            btn.disabled = true;
            if (btn.dataset.value === correctAnswer) {
                btn.classList.add('correct');
            }
            if (btn === selectedBtn && !isCorrect) {
                btn.classList.add('incorrect');
            }
        });
        
        this.elements.nextBtn.classList.remove('hidden');
    },

    showTimeUp(correctAnswer) {
        const buttons = this.elements.optionsContainer.querySelectorAll('.option-btn');
        buttons.forEach(btn => {
            btn.disabled = true;
            if (btn.dataset.value === correctAnswer) {
                btn.classList.add('correct');
            }
        });
        this.elements.nextBtn.classList.remove('hidden');
    },

    updateTimer(time) {
        this.elements.timerDisplay.textContent = time;
        if (time <= 3) {
            this.elements.timerDisplay.classList.add('danger');
        } else {
            this.elements.timerDisplay.classList.remove('danger');
        }
    },

    showResults(score, totalQuestions) {
        this.elements.finalScore.textContent = score;
        let message = '';
        const percentage = (score / (totalQuestions * 1.5)) * 100; // Approx max score
        
        if (percentage >= 80) message = 'Excellent! You are a trivia master!';
        else if (percentage >= 50) message = 'Good job! Keep practicing.';
        else message = 'Better luck next time!';
        
        this.elements.resultMessage.textContent = message;
    }
};
