// Quiz System - Interactive Step-by-Step Quiz
class InteractiveQuiz {
    constructor() {
        this.currentQuestion = 0;
        this.answers = {};
        this.totalQuestions = 10;
        this.questions = [];
        this.init();
    }

    init() {
        // Wait for DOM and quiz questions to be available
        if (typeof window.quizQuestions !== 'undefined' && window.quizQuestions.length > 0) {
            this.questions = window.quizQuestions;
            this.totalQuestions = this.questions.length;
            console.log('Quiz initialized with', this.totalQuestions, 'questions');
            this.setupQuiz();
        } else {
            console.error('Quiz questions not found or empty');
            // Try again after a short delay
            setTimeout(() => {
                if (typeof window.quizQuestions !== 'undefined' && window.quizQuestions.length > 0) {
                    this.questions = window.quizQuestions;
                    this.totalQuestions = this.questions.length;
                    console.log('Quiz initialized with', this.totalQuestions, 'questions (delayed)');
                    this.setupQuiz();
                }
            }, 100);
        }
    }

    setupQuiz() {
        this.createProgressDots();
        this.updateTotalQuestions();
        this.showInstructions();
        this.bindEvents();
    }

    showInstructions() {
        const instructions = document.getElementById('quizInstructions');
        const questionContainer = document.getElementById('questionContainer');
        const navigation = document.querySelector('.quiz-navigation');
        
        if (instructions) {
            instructions.style.display = 'block';
            questionContainer.style.display = 'none';
            navigation.style.display = 'none';
        }
    }

    startQuiz() {
        console.log('Starting quiz...');
        const instructions = document.getElementById('quizInstructions');
        const questionContainer = document.getElementById('questionContainer');
        const navigation = document.querySelector('.quiz-navigation');
        const quizProgress = document.getElementById('quizProgress');
        const questionCounter = document.getElementById('questionCounter');
        
        console.log('Instructions element:', instructions);
        console.log('Question container element:', questionContainer);
        console.log('Navigation element:', navigation);
        
        if (instructions) {
            instructions.style.display = 'none';
        }
        if (questionContainer) {
            questionContainer.style.display = 'block';
        }
        if (navigation) {
            navigation.style.display = 'flex';
        }
        if (quizProgress) {
            quizProgress.style.display = 'block';
        }
        if (questionCounter) {
            questionCounter.style.display = 'block';
        }
        
        console.log('Attempting to display first question...');
        this.displayQuestion(0);
    }

    createProgressDots() {
        const dotsContainer = document.getElementById('dotsContainer');
        dotsContainer.innerHTML = '';
        
        for (let i = 0; i < this.totalQuestions; i++) {
            const dot = document.createElement('div');
            dot.className = 'progress-dot';
            dot.setAttribute('data-question', i);
            if (i === 0) dot.classList.add('active');
            dotsContainer.appendChild(dot);
        }
    }

    updateTotalQuestions() {
        const totalElement = document.getElementById('totalQuestions');
        if (totalElement) {
            totalElement.textContent = this.totalQuestions;
        }
    }

    displayQuestion(index) {
        if (index < 0 || index >= this.questions.length) {
            console.error(`Invalid question index: ${index}`);
            return;
        }
        
        console.log(`Displaying question ${index + 1} of ${this.totalQuestions}`);
        
        const question = this.questions[index];
        const container = document.getElementById('questionContainer');
        
        if (!container) {
            console.error('Question container not found');
            return;
        }
        
        container.innerHTML = `
            <div class="question active" data-question="${index}">
                <div class="question-header">
                    <h3>${question.question}</h3>
                    <div class="question-meta">
                        <span class="question-number">Question ${index + 1} of ${this.totalQuestions}</span>
                    </div>
                </div>
                <div class="question-options">
                    ${question.options.map((option, i) => `
                        <label class="option-label" data-value="${option.value}">
                            <input type="radio" name="${question.id}" value="${option.value}" 
                                   ${this.answers[question.id] === option.value ? 'checked' : ''}>
                            <span class="option-text">${option.text}</span>
                            <span class="option-check">✓</span>
                        </label>
                    `).join('')}
                </div>
            </div>
        `;
        
        // Update UI elements
        this.updateProgress();
        this.updateNavigation();
        this.updateProgressDots();
        
        // Add event listeners for the new options - called after DOM is updated
        setTimeout(() => {
            this.bindQuestionEvents();
            
            // Restore selected state if answer exists
            if (this.answers[question.id]) {
                const selectedOption = container.querySelector(`input[value="${this.answers[question.id]}"]`);
                if (selectedOption) {
                    selectedOption.closest('.option-label').classList.add('selected');
                }
            }
        }, 50);
    }

    bindQuestionEvents() {
        const options = document.querySelectorAll('.option-label');
        options.forEach(option => {
            // Remove any existing event listeners by cloning the element
            const newOption = option.cloneNode(true);
            option.parentNode.replaceChild(newOption, option);
            
            newOption.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                const radio = newOption.querySelector('input[type="radio"]');
                if (radio && !radio.checked) {
                    radio.checked = true;
                    this.saveAnswer(radio.name, radio.value);
                    
                    // Visual feedback for current question only
                    const currentOptions = document.querySelectorAll('.option-label');
                    currentOptions.forEach(opt => opt.classList.remove('selected'));
                    newOption.classList.add('selected');
                }
            });
            
            // Also handle radio button clicks directly
            const radio = newOption.querySelector('input[type="radio"]');
            if (radio) {
                radio.addEventListener('change', (e) => {
                    e.stopPropagation();
                    this.saveAnswer(radio.name, radio.value);
                    
                    // Visual feedback
                    const currentOptions = document.querySelectorAll('.option-label');
                    currentOptions.forEach(opt => opt.classList.remove('selected'));
                    newOption.classList.add('selected');
                });
            }
        });
    }

    saveAnswer(questionId, value) {
        this.answers[questionId] = value;
        this.updateProgressDot(this.currentQuestion, true);
    }

    updateProgress() {
        const progressBar = document.getElementById('progressBar');
        const currentElement = document.getElementById('currentQuestion');
        
        const progress = ((this.currentQuestion + 1) / this.totalQuestions) * 100;
        progressBar.style.width = `${progress}%`;
        currentElement.textContent = this.currentQuestion + 1;
    }

    updateProgressDots() {
        const dots = document.querySelectorAll('.progress-dot');
        dots.forEach((dot, index) => {
            dot.classList.remove('active', 'completed');
            if (index === this.currentQuestion) {
                dot.classList.add('active');
            } else if (index < this.currentQuestion) {
                dot.classList.add('completed');
            }
        });
    }

    updateProgressDot(index, completed) {
        const dot = document.querySelector(`[data-question="${index}"]`);
        if (dot && completed) {
            dot.classList.add('answered');
        }
    }

    updateNavigation() {
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const submitBtn = document.getElementById('submitBtn');
        
        // Previous button
        prevBtn.disabled = this.currentQuestion === 0;
        
        // Next/Submit button
        if (this.currentQuestion === this.totalQuestions - 1) {
            nextBtn.style.display = 'none';
            submitBtn.style.display = 'block';
        } else {
            nextBtn.style.display = 'block';
            submitBtn.style.display = 'none';
        }
    }

    nextQuestion() {
        if (this.currentQuestion < this.totalQuestions - 1) {
            this.currentQuestion++;
            console.log(`Moving to question ${this.currentQuestion + 1}`);
            this.displayQuestion(this.currentQuestion);
        }
    }

    prevQuestion() {
        if (this.currentQuestion > 0) {
            this.currentQuestion--;
            console.log(`Moving to question ${this.currentQuestion + 1}`);
            this.displayQuestion(this.currentQuestion);
        }
    }

    validateAnswers() {
        const answeredCount = Object.keys(this.answers).length;
        return answeredCount === this.totalQuestions;
    }

    submitQuiz() {
        if (!this.validateAnswers()) {
            alert(`Please answer all questions. You have answered ${Object.keys(this.answers).length} out of ${this.totalQuestions} questions.`);
            return false;
        }
        
        // Add answers to form as hidden inputs
        const form = document.getElementById('quizForm');
        Object.keys(this.answers).forEach(questionId => {
            const input = document.createElement('input');
            input.type = 'hidden';
            input.name = questionId;
            input.value = this.answers[questionId];
            form.appendChild(input);
        });
        
        return true;
    }

    bindEvents() {
        // Start quiz button
        const startBtn = document.getElementById('startQuizBtn');
        if (startBtn) {
            startBtn.addEventListener('click', () => this.startQuiz());
        }

        // Navigation buttons
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const submitBtn = document.getElementById('submitBtn');
        
        if (prevBtn) {
            prevBtn.addEventListener('click', () => this.prevQuestion());
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => this.nextQuestion());
        }
        
        if (submitBtn) {
            submitBtn.addEventListener('click', (e) => {
                if (!this.validateAnswers()) {
                    e.preventDefault();
                }
            });
        }

        // Form submission
        const form = document.getElementById('quizForm');
        if (form) {
            form.addEventListener('submit', (e) => {
                if (!this.submitQuiz()) {
                    e.preventDefault();
                }
            });
        }

        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (e.key === 'ArrowRight' && this.currentQuestion < this.totalQuestions - 1) {
                this.nextQuestion();
            } else if (e.key === 'ArrowLeft' && this.currentQuestion > 0) {
                this.prevQuestion();
            }
        });
    }
}

// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize Interactive Quiz if on quiz page
    if (document.getElementById('quizForm')) {
        console.log('DOM loaded, checking for quiz questions...');
        // Don't initialize here anymore, let the template handle it
        // new InteractiveQuiz();
    }
    
    // Animate score bars on results page
    const scoreFills = document.querySelectorAll('.score-fill');
    if (scoreFills.length > 0) {
        // Reset widths for animation
        scoreFills.forEach(bar => {
            const width = bar.style.width;
            bar.style.width = '0';
            setTimeout(() => {
                bar.style.width = width;
            }, 100);
        });
    }
    
    // Form validation for other forms
    const forms = document.querySelectorAll('form:not(#quizForm)');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            let valid = true;
            const inputs = this.querySelectorAll('input[required], select[required], textarea[required]');
            
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    valid = false;
                    input.style.borderColor = '#e74c3c';
                } else {
                    input.style.borderColor = '';
                }
            });
            
            if (!valid) {
                e.preventDefault();
                alert('Please fill in all required fields.');
            }
        });
    });
});