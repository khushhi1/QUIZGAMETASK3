document.addEventListener('DOMContentLoaded', () => {
    // DOM elements
    const quizContainer = document.getElementById('quiz');
    const questionText = document.getElementById('question-text');
    const answerOptions = document.getElementById('answer-options');
    const fillInTheBlankInput = document.getElementById('fill-in-the-blank');
    const submitBtn = document.getElementById('submit-btn');
    const resultsContainer = document.getElementById('results');
    const scoreDisplay = document.getElementById('score');
    const totalQuestionsDisplay = document.getElementById('total-questions');
    const restartBtn = document.getElementById('restart-btn');

    // Quiz data structure
    const quizData = [
        {
            type: 'single-select',
            question: 'What is the capital of France?',
            options: ['Berlin', 'Madrid', 'Paris', 'Rome'],
            correctAnswer: 'Paris'
        },
        {
            type: 'multi-select',
            question: 'Which of these are programming languages? (Select all that apply)',
            options: ['Python', 'HTML', 'Java', 'CSS', 'JavaScript'],
            correctAnswer: ['Python', 'Java', 'JavaScript']
        },
        {
            type: 'fill-in-the-blank',
            question: 'The largest planet in our solar system is ____.',
            correctAnswer: 'Jupiter'
        },
        {
            type: 'single-select',
            question: 'What is 2 + 2?',
            options: ['3', '4', '5', '6'],
            correctAnswer: '4'
        }
    ];

    let currentQuestionIndex = 0;
    let score = 0;
    let selectedAnswers = [];

    // Functions to run the quiz
    function startQuiz() {
        currentQuestionIndex = 0;
        score = 0;
        quizContainer.style.display = 'flex';
        resultsContainer.style.display = 'none';
        totalQuestionsDisplay.textContent = quizData.length;
        showQuestion();
    }

    function showQuestion() {
        if (currentQuestionIndex < quizData.length) {
            const currentQuestion = quizData[currentQuestionIndex];
            questionText.textContent = currentQuestion.question;
            answerOptions.innerHTML = ''; // Clear previous options
            selectedAnswers = []; // Reset selected answers for the new question

            // Handle different question types
            if (currentQuestion.type === 'single-select' || currentQuestion.type === 'multi-select') {
                answerOptions.style.display = 'flex';
                fillInTheBlankInput.style.display = 'none';

                currentQuestion.options.forEach(option => {
                    const button = document.createElement('button');
                    button.classList.add('option-button');
                    button.textContent = option;
                    button.addEventListener('click', () => handleOptionClick(option, currentQuestion.type));
                    answerOptions.appendChild(button);
                });
            } else if (currentQuestion.type === 'fill-in-the-blank') {
                answerOptions.style.display = 'none';
                fillInTheBlankInput.style.display = 'block';
                fillInTheBlankInput.value = '';
            }
        } else {
            // End of quiz
            showResults();
        }
    }

    function handleOptionClick(option, type) {
        if (type === 'single-select') {
            // Deselect previous button if one was selected
            const previouslySelected = document.querySelector('.option-button.selected');
            if (previouslySelected) {
                previouslySelected.classList.remove('selected');
            }
            // Select the new one
            event.target.classList.add('selected');
            selectedAnswers = [option];
        } else if (type === 'multi-select') {
            event.target.classList.toggle('selected');
            selectedAnswers = Array.from(document.querySelectorAll('.option-button.selected')).map(btn => btn.textContent);
        }
    }

    function checkAnswer() {
        const currentQuestion = quizData[currentQuestionIndex];
        let isCorrect = false;

        if (currentQuestion.type === 'single-select') {
            if (selectedAnswers.length > 0 && selectedAnswers[0] === currentQuestion.correctAnswer) {
                isCorrect = true;
            }
        } else if (currentQuestion.type === 'multi-select') {
            const userAnswers = selectedAnswers.sort().join(',');
            const correctAnswers = currentQuestion.correctAnswer.sort().join(',');
            if (userAnswers === correctAnswers) {
                isCorrect = true;
            }
        } else if (currentQuestion.type === 'fill-in-the-blank') {
            const userAnswer = fillInTheBlankInput.value.trim().toLowerCase();
            const correctAnswer = currentQuestion.correctAnswer.toLowerCase();
            if (userAnswer === correctAnswer) {
                isCorrect = true;
            }
        }

        // Display visual feedback
        if (currentQuestion.type !== 'fill-in-the-blank') {
            const optionButtons = document.querySelectorAll('.option-button');
            optionButtons.forEach(button => {
                if (currentQuestion.correctAnswer.includes(button.textContent)) {
                    button.classList.add('correct');
                } else if (button.classList.contains('selected')) {
                    button.classList.add('incorrect');
                }
            });
        }

        if (isCorrect) {
            score++;
        }

        // Move to the next question after a short delay
        setTimeout(() => {
            currentQuestionIndex++;
            showQuestion();
        }, 1000);
    }

    function showResults() {
        quizContainer.style.display = 'none';
        resultsContainer.style.display = 'block';
        scoreDisplay.textContent = score;
    }

    // Event listeners
    submitBtn.addEventListener('click', checkAnswer);
    restartBtn.addEventListener('click', startQuiz);

    // Initial call
    startQuiz();
});