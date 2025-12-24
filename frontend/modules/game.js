export class Game {
    constructor() {
        this.questions = [];
        this.currentQuestionIndex = 0;
        this.score = 0;
        this.timer = null;
        this.timeLeft = 0;
        this.settings = {
            amount: 10,
            category: '',
            difficulty: 'medium',
            timePerQuestion: 10
        };
        this.userName = '';
    }

    setSettings(settings) {
        this.settings = { ...this.settings, ...settings };
    }

    setUserName(name) {
        this.userName = name;
    }

    setQuestions(questions) {
        this.questions = questions;
        this.currentQuestionIndex = 0;
        this.score = 0;
    }

    getCurrentQuestion() {
        return this.questions[this.currentQuestionIndex];
    }

    checkAnswer(selectedAnswer) {
        const currentQuestion = this.getCurrentQuestion();
        const isCorrect = selectedAnswer === currentQuestion.correct_answer;
        
        if (isCorrect) {
            this.calculateScore(currentQuestion.difficulty);
        }
        
        return isCorrect;
    }

    calculateScore(difficulty) {
        let points = 0;
        switch(difficulty) {
            case 'easy': points = 0.5; break;
            case 'medium': points = 1; break;
            case 'hard': points = 1.5; break;
            default: points = 1;
        }
        this.score += points;
    }

    nextQuestion() {
        this.currentQuestionIndex++;
        return this.currentQuestionIndex < this.questions.length;
    }

    isGameOver() {
        return this.currentQuestionIndex >= this.questions.length;
    }
}
