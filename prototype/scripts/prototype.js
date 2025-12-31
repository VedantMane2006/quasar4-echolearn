// EchoLearn Prototype JavaScript
// Handles screen navigation and interactive elements

class EchoLearnPrototype {
    constructor() {
        this.currentScreen = 'onboarding';
        this.currentStep = 0;
        this.selectedGoal = null;
        this.selectedStyle = null;
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.showScreen('onboarding');
    }
    
    setupEventListeners() {
        // Screen navigation
        document.querySelectorAll('.screen-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.showScreen(e.target.dataset.screen);
            });
        });
        
        // View toggle (wireframe/hifi)
        document.querySelectorAll('input[name="view"]').forEach(radio => {
            radio.addEventListener('change', (e) => {
                this.toggleView(e.target.value);
            });
        });
        
        // Onboarding flow
        this.setupOnboardingListeners();
    }
    
    setupOnboardingListeners() {
        // Goal selection
        document.querySelectorAll('.goal-card').forEach(card => {
            card.addEventListener('click', (e) => {
                this.selectGoal(e.currentTarget);
            });
        });
        
        // Style selection  
        document.querySelectorAll('.style-card').forEach(card => {
            card.addEventListener('click', (e) => {
                this.selectStyle(e.currentTarget);
            });
        });
        
        // Continue buttons
        document.querySelectorAll('.continue-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                this.nextOnboardingStep();
            });
        });
        
        // Start learning button
        document.querySelector('.start-learning-btn')?.addEventListener('click', () => {
            this.completeOnboarding();
        });
        
        // Health tracking toggle
        document.getElementById('health-tracking')?.addEventListener('change', (e) => {
            this.updateHealthTracking(e.target.checked);
        });
    }
    
    showScreen(screenName) {
        // Update navigation
        document.querySelectorAll('.screen-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-screen="${screenName}"]`).classList.add('active');
        
        // Show screen
        document.querySelectorAll('.screen').forEach(screen => {
            screen.style.display = 'none';
        });
        
        const targetScreen = document.getElementById(`${screenName}-screen`);
        if (targetScreen) {
            targetScreen.style.display = 'block';
            this.currentScreen = screenName;
        }
    }
    
    toggleView(viewType) {
        const container = document.querySelector('.prototype-container');
        
        if (viewType === 'hifi') {
            container.classList.add('hifi');
        } else {
            container.classList.remove('hifi');
        }
        
        console.log(`Switched to ${viewType} view`);
    }
    
    selectGoal(goalCard) {
        // Remove previous selection
        document.querySelectorAll('.goal-card').forEach(card => {
            card.classList.remove('selected');
        });
        
        // Add selection
        goalCard.classList.add('selected');
        this.selectedGoal = goalCard.dataset.goal;
        
        // Enable continue button
        const continueBtn = document.querySelector('#goals-step .continue-btn');
        continueBtn.disabled = false;
    }
    
    selectStyle(styleCard) {
        // Remove previous selection
        document.querySelectorAll('.style-card').forEach(card => {
            card.classList.remove('selected');
        });
        
        // Add selection
        styleCard.classList.add('selected');
        this.selectedStyle = styleCard.dataset.style;
        
        // Enable continue button
        const continueBtn = document.querySelector('#style-step .continue-btn');
        continueBtn.disabled = false;
    }
    
    nextOnboardingStep() {
        const steps = document.querySelectorAll('.onboarding-step');
        
        // Hide current step
        steps[this.currentStep].classList.remove('active');
        
        // Show next step
        this.currentStep++;
        if (this.currentStep < steps.length) {
            steps[this.currentStep].classList.add('active');
        }
    }
    
    completeOnboarding() {
        console.log('Onboarding completed:', {
            goal: this.selectedGoal,
            style: this.selectedStyle,
            healthTracking: document.getElementById('health-tracking').checked
        });
        
        // Transition to dashboard
        this.showScreen('dashboard');
        this.initDashboard();
    }
    
    updateHealthTracking(enabled) {
        console.log('Health tracking:', enabled);
        // Store preference (would normally save to backend)
    }
    
    initDashboard() {
        // Initialize dashboard data
        this.generateDashboardContent();
    }
    
    generateDashboardContent() {
        // This would normally fetch from backend
        const userData = {
            name: 'Alex',
            streak: 7,
            xp: 1250,
            todaysTasks: [
                { title: 'Algebra: Quadratic Equations', progress: 60, type: 'lesson' },
                { title: 'Practice: Word Problems', progress: 0, type: 'practice' },
                { title: 'Review: Previous Mistakes', progress: 100, type: 'review' }
            ],
            weakTopics: ['Geometry Proofs', 'Complex Numbers'],
            recentBadges: ['Problem Solver', 'Consistency Champion']
        };
        
        console.log('Dashboard initialized with:', userData);
    }
}

// Initialize prototype when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.echoLearnPrototype = new EchoLearnPrototype();
});

// Add additional screen content dynamically
function addDashboardScreen() {
    const screenContent = document.getElementById('screen-content');
    
    const dashboardHTML = `
        <div class="screen wireframe" id="dashboard-screen">
            <div class="dashboard-header">
                <div class="greeting">
                    <h2>Welcome back, Alex! 👋</h2>
                    <p class="date">${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
                </div>
                <div class="streak-counter">
                    <div class="streak-number">7</div>
                    <div class="streak-label">day streak</div>
                </div>
            </div>
            
            <div class="dashboard-content">
                <!-- Today's Plan -->
                <section class="dashboard-section">
                    <h3>Today's Plan</h3>
                    <div class="task-list">
                        <div class="task-card active">
                            <div class="task-icon">📚</div>
                            <div class="task-info">
                                <h4>Algebra: Quadratic Equations</h4>
                                <p>Continue from where you left off</p>
                            </div>
                            <div class="task-progress">
                                <div class="progress-ring">
                                    <span>60%</span>
                                </div>
                            </div>
                        </div>
                        
                        <div class="task-card">
                            <div class="task-icon">✏️</div>
                            <div class="task-info">
                                <h4>Practice: Word Problems</h4>
                                <p>Apply what you've learned</p>
                            </div>
                            <div class="task-badge">New</div>
                        </div>
                        
                        <div class="task-card completed">
                            <div class="task-icon">✅</div>
                            <div class="task-info">
                                <h4>Review: Previous Mistakes</h4>
                                <p>Completed this morning</p>
                            </div>
                            <div class="completion-badge">Done!</div>
                        </div>
                    </div>
                </section>
                
                <!-- Stats Overview -->
                <section class="dashboard-section">
                    <div class="stats-grid">
                        <div class="stat-card">
                            <div class="stat-icon">⚡</div>
                            <div class="stat-number">1,250</div>
                            <div class="stat-label">XP Points</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon">🎯</div>
                            <div class="stat-number">8/12</div>
                            <div class="stat-label">Topics Mastered</div>
                        </div>
                        <div class="stat-card">
                            <div class="stat-icon">🏆</div>
                            <div class="stat-number">5</div>
                            <div class="stat-label">Badges Earned</div>
                        </div>
                    </div>
                </section>
                
                <!-- Weak Topics -->
                <section class="dashboard-section">
                    <h3>Need Extra Practice</h3>
                    <div class="weak-topics">
                        <div class="weak-topic-card">
                            <div class="topic-info">
                                <h4>Geometry Proofs</h4>
                                <p>Last practiced 3 days ago</p>
                            </div>
                            <button class="practice-btn">Practice Now</button>
                        </div>
                        <div class="weak-topic-card">
                            <div class="topic-info">
                                <h4>Complex Numbers</h4>
                                <p>Struggling with operations</p>
                            </div>
                            <button class="practice-btn">Practice Now</button>
                        </div>
                    </div>
                </section>
                
                <!-- Quick Actions -->
                <div class="quick-actions">
                    <button class="action-btn primary" onclick="window.echoLearnPrototype.showScreen('lesson')">
                        Continue Learning
                    </button>
                    <button class="action-btn secondary" onclick="window.echoLearnPrototype.showScreen('progress')">
                        View Progress
                    </button>
                </div>
            </div>
        </div>
    `;
    
    screenContent.insertAdjacentHTML('beforeend', dashboardHTML);
}

// Add lesson screen
function addLessonScreen() {
    const screenContent = document.getElementById('screen-content');
    
    const lessonHTML = `
        <div class="screen wireframe" id="lesson-screen">
            <div class="lesson-header">
                <button class="back-btn" onclick="window.echoLearnPrototype.showScreen('dashboard')">← Back</button>
                <div class="lesson-progress">
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: 60%"></div>
                    </div>
                    <span class="progress-text">3 of 5 concepts</span>
                </div>
                <div class="difficulty-indicator">
                    <span class="difficulty-label">Difficulty</span>
                    <div class="difficulty-level moderate">Auto-adjusting</div>
                </div>
            </div>
            
            <div class="lesson-content">
                <div class="concept-section">
                    <h2>Solving Quadratic Equations</h2>
                    <div class="concept-tag">Algebra • Intermediate</div>
                    
                    <div class="explanation-card">
                        <h3>The Quadratic Formula</h3>
                        <div class="formula-display">
                            <math>x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}</math>
                        </div>
                        <p class="explanation-text">
                            When we have a quadratic equation in the form ax² + bx + c = 0, 
                            we can use this formula to find the solutions. Let's see how this works step by step.
                        </p>
                    </div>
                    
                    <div class="example-section">
                        <h4>Example: Solve x² - 5x + 6 = 0</h4>
                        <div class="step-by-step">
                            <div class="step">
                                <div class="step-number">1</div>
                                <div class="step-content">
                                    <p>Identify a = 1, b = -5, c = 6</p>
                                </div>
                            </div>
                            <div class="step">
                                <div class="step-number">2</div>
                                <div class="step-content">
                                    <p>Substitute into formula:</p>
                                    <div class="math-expression">x = \\frac{5 \\pm \\sqrt{25 - 24}}{2}</div>
                                </div>
                            </div>
                            <div class="step">
                                <div class="step-number">3</div>
                                <div class="step-content">
                                    <p>Simplify: x = \\frac{5 \\pm 1}{2}</p>
                                    <p>Therefore: x = 3 or x = 2</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="practice-section">
                    <h4>Try it yourself</h4>
                    <div class="practice-problem">
                        <p>Solve: x² - 3x + 2 = 0</p>
                        <div class="input-group">
                            <label>Your answer (separate solutions with commas):</label>
                            <input type="text" placeholder="e.g., x = 1, x = 2" class="answer-input">
                        </div>
                        <div class="action-buttons">
                            <button class="hint-btn">💡 Need a hint?</button>
                            <button class="check-btn">Check Answer</button>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="lesson-sidebar">
                <div class="ai-tutor-card">
                    <div class="tutor-avatar">🤖</div>
                    <div class="tutor-info">
                        <h4>AI Tutor</h4>
                        <p>I'm here to help explain concepts</p>
                    </div>
                    <button class="chat-btn" onclick="openAIChat()">Chat Now</button>
                </div>
                
                <div class="learning-tools">
                    <button class="tool-btn" onclick="toggleCalculator()">
                        📱 Calculator
                    </button>
                    <button class="tool-btn" onclick="toggleNotes()">
                        📝 Take Notes
                    </button>
                    <button class="tool-btn" onclick="toggleBookmark()">
                        🔖 Bookmark
                    </button>
                </div>
                
                <div class="confidence-check">
                    <h4>How confident do you feel?</h4>
                    <div class="confidence-options">
                        <button class="confidence-btn confident">😊 I got this!</button>
                        <button class="confidence-btn unsure">😐 I'm unsure</button>
                        <button class="confidence-btn confused">😵 I'm lost</button>
                    </div>
                </div>
            </div>
            
            <div class="lesson-navigation">
                <button class="nav-btn secondary">Previous Concept</button>
                <button class="nav-btn primary">Next Concept</button>
            </div>
        </div>
    `;
    
    screenContent.insertAdjacentHTML('beforeend', lessonHTML);
}

// Initialize all screens when prototype loads
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        addDashboardScreen();
        addLessonScreen();
        addQuizScreen();
        addProgressScreen();
        addHealthScreen();
        addTeacherScreen();
    }, 100);
});

// Helper functions
function openAIChat() {
    alert('AI Tutor chat would open here with contextual help about quadratic equations');
}

function toggleCalculator() {
    alert('Scientific calculator overlay would appear');
}

function toggleNotes() {
    alert('Note-taking interface would slide in from right');
}

function toggleBookmark() {
    alert('Concept bookmarked for review!');
}

// Add quiz screen
function addQuizScreen() {
    const screenContent = document.getElementById('screen-content');
    
    const quizHTML = `
        <div class="screen wireframe" id="quiz-screen">
            <div class="quiz-header">
                <button class="back-btn" onclick="window.echoLearnPrototype.showScreen('lesson')">← Back to Lesson</button>
                <div class="quiz-progress">
                    <div class="question-counter">Question 2 of 5</div>
                    <div class="quiz-progress-bar">
                        <div class="quiz-progress-fill" style="width: 40%"></div>
                    </div>
                </div>
                <div class="quiz-timer">
                    <span class="timer-icon">⏱️</span>
                    <span class="timer-text">3:45</span>
                </div>
            </div>
            
            <div class="quiz-content">
                <div class="question-section">
                    <div class="question-type">Multiple Choice</div>
                    <h2 class="question-text">What are the solutions to the equation x² - 5x + 6 = 0?</h2>
                    
                    <div class="answer-options">
                        <div class="answer-option" data-answer="A">
                            <div class="option-letter">A</div>
                            <div class="option-text">x = 2 and x = 3</div>
                        </div>
                        <div class="answer-option" data-answer="B">
                            <div class="option-letter">B</div>
                            <div class="option-text">x = 1 and x = 6</div>
                        </div>
                        <div class="answer-option" data-answer="C">
                            <div class="option-letter">C</div>
                            <div class="option-text">x = -2 and x = -3</div>
                        </div>
                        <div class="answer-option" data-answer="D">
                            <div class="option-letter">D</div>
                            <div class="option-text">x = 0 and x = 5</div>
                        </div>
                    </div>
                </div>
                
                <div class="quiz-help-section">
                    <div class="confidence-level">
                        <h4>How confident are you?</h4>
                        <div class="confidence-buttons">
                            <button class="confidence-option know" data-confidence="know">😊 I know this</button>
                            <button class="confidence-option unsure" data-confidence="unsure">🤔 I'm unsure</button>
                            <button class="confidence-option guess" data-confidence="guess">😅 I'm guessing</button>
                        </div>
                    </div>
                    
                    <div class="quiz-tools">
                        <button class="tool-btn hint-tool" onclick="showHint()">💡 Get Hint</button>
                        <button class="tool-btn explain-tool" onclick="explainConcept()">📚 Explain Concept</button>
                        <button class="tool-btn ai-help" onclick="askAITutor()">🤖 Ask AI Tutor</button>
                    </div>
                </div>
                
                <div class="quiz-navigation">
                    <button class="nav-btn secondary" onclick="skipQuestion()">Skip Question</button>
                    <button class="nav-btn primary" onclick="submitAnswer()" disabled>Submit Answer</button>
                </div>
                
                <!-- Hint Panel (Hidden by default) -->
                <div class="hint-panel" id="hint-panel" style="display: none;">
                    <div class="hint-header">
                        <h4>💡 Hint</h4>
                        <button class="close-hint" onclick="closeHint()">×</button>
                    </div>
                    <div class="hint-content">
                        <p>Try using the quadratic formula: x = (-b ± √(b² - 4ac)) / 2a</p>
                        <p>For x² - 5x + 6 = 0, we have a = 1, b = -5, c = 6</p>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    screenContent.insertAdjacentHTML('beforeend', quizHTML);
    
    // Add quiz interactivity
    setupQuizInteractivity();
}

// Add progress screen
function addProgressScreen() {
    const screenContent = document.getElementById('screen-content');
    
    const progressHTML = `
        <div class="screen wireframe" id="progress-screen">
            <div class="progress-header">
                <button class="back-btn" onclick="window.echoLearnPrototype.showScreen('dashboard')">← Dashboard</button>
                <h2>Your Learning Progress</h2>
                <div class="time-filter">
                    <button class="filter-btn active">This Week</button>
                    <button class="filter-btn">This Month</button>
                    <button class="filter-btn">All Time</button>
                </div>
            </div>
            
            <div class="progress-content">
                <!-- Overall Stats -->
                <section class="progress-section">
                    <div class="overall-stats">
                        <div class="stat-large">
                            <div class="stat-number">73%</div>
                            <div class="stat-label">Overall Mastery</div>
                            <div class="stat-change">+8% this week</div>
                        </div>
                        <div class="stat-medium">
                            <div class="stat-number">12</div>
                            <div class="stat-label">Topics Completed</div>
                        </div>
                        <div class="stat-medium">
                            <div class="stat-number">4.2h</div>
                            <div class="stat-label">Study Time</div>
                        </div>
                    </div>
                </section>
                
                <!-- Topic Mastery -->
                <section class="progress-section">
                    <h3>Topic Mastery</h3>
                    <div class="mastery-list">
                        <div class="mastery-item completed">
                            <div class="mastery-info">
                                <h4>Linear Equations</h4>
                                <p>Completed 3 days ago</p>
                            </div>
                            <div class="mastery-score">95%</div>
                            <div class="mastery-badge">✅ Mastered</div>
                        </div>
                        <div class="mastery-item in-progress">
                            <div class="mastery-info">
                                <h4>Quadratic Equations</h4>
                                <p>Currently learning</p>
                            </div>
                            <div class="mastery-progress">
                                <div class="progress-bar">
                                    <div class="progress-fill" style="width: 60%"></div>
                                </div>
                                <span>60%</span>
                            </div>
                        </div>
                        <div class="mastery-item needs-review">
                            <div class="mastery-info">
                                <h4>Geometry Proofs</h4>
                                <p>Needs more practice</p>
                            </div>
                            <div class="mastery-score">42%</div>
                            <div class="mastery-badge warning">⚠️ Review</div>
                        </div>
                        <div class="mastery-item locked">
                            <div class="mastery-info">
                                <h4>Calculus Basics</h4>
                                <p>Unlocks after quadratics</p>
                            </div>
                            <div class="locked-icon">🔒</div>
                        </div>
                    </div>
                </section>
                
                <!-- Weak Areas Prediction -->
                <section class="progress-section">
                    <h3>AI Predictions & Recommendations</h3>
                    <div class="predictions-card">
                        <div class="prediction-header">
                            <div class="ai-icon">🧠</div>
                            <h4>Predicted Weak Areas</h4>
                        </div>
                        <div class="prediction-list">
                            <div class="prediction-item">
                                <div class="prediction-topic">Complex Numbers</div>
                                <div class="prediction-confidence">High confidence</div>
                                <button class="prevention-btn">Start Early Practice</button>
                            </div>
                            <div class="prediction-item">
                                <div class="prediction-topic">Word Problems</div>
                                <div class="prediction-confidence">Medium confidence</div>
                                <button class="prevention-btn">Extra Examples</button>
                            </div>
                        </div>
                    </div>
                </section>
                
                <!-- Spaced Repetition Schedule -->
                <section class="progress-section">
                    <h3>Revision Schedule</h3>
                    <div class="revision-calendar">
                        <div class="calendar-header">
                            <h4>This Week's Reviews</h4>
                            <p>Based on spaced repetition algorithm</p>
                        </div>
                        <div class="revision-items">
                            <div class="revision-item today">
                                <div class="revision-date">Today</div>
                                <div class="revision-topic">Algebra: Systems of Equations</div>
                                <div class="revision-reason">Last reviewed 3 days ago</div>
                            </div>
                            <div class="revision-item tomorrow">
                                <div class="revision-date">Tomorrow</div>
                                <div class="revision-topic">Geometry: Area Formulas</div>
                                <div class="revision-reason">Last reviewed 1 week ago</div>
                            </div>
                            <div class="revision-item future">
                                <div class="revision-date">Wednesday</div>
                                <div class="revision-topic">Statistics: Mean & Median</div>
                                <div class="revision-reason">Last reviewed 2 weeks ago</div>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    `;
    
    screenContent.insertAdjacentHTML('beforeend', progressHTML);
}

// Add health-aware focus screen
function addHealthScreen() {
    const screenContent = document.getElementById('screen-content');
    
    const healthHTML = `
        <div class="screen wireframe" id="health-screen">
            <div class="health-header">
                <button class="back-btn" onclick="window.echoLearnPrototype.showScreen('dashboard')">← Dashboard</button>
                <h2>Focus & Wellbeing</h2>
                <div class="privacy-notice">
                    <span class="privacy-icon">🔒</span>
                    <span>Privacy-first - no personal health data stored</span>
                </div>
            </div>
            
            <div class="health-content">
                <!-- Current Status -->
                <section class="health-section">
                    <div class="focus-status-card">
                        <div class="status-indicator good">
                            <div class="status-icon">😊</div>
                            <div class="status-text">
                                <h3>Focus Status: Good</h3>
                                <p>You've been learning for 45 minutes</p>
                            </div>
                        </div>
                        <div class="break-suggestion">
                            <p>Consider a 10-minute break soon</p>
                            <button class="break-btn" onclick="startBreak()">Take Break Now</button>
                        </div>
                    </div>
                </section>
                
                <!-- Focus Tools -->
                <section class="health-section">
                    <h3>Focus Enhancement</h3>
                    <div class="focus-tools">
                        <div class="focus-tool-card" onclick="startBreathingExercise()">
                            <div class="tool-icon">🫁</div>
                            <h4>Breathing Exercise</h4>
                            <p>5-minute guided breathing to improve focus</p>
                        </div>
                        <div class="focus-tool-card" onclick="startStretchRoutine()">
                            <div class="tool-icon">🧘‍♀️</div>
                            <h4>Quick Stretch</h4>
                            <p>Gentle stretches to reduce tension</p>
                        </div>
                        <div class="focus-tool-card" onclick="startPomodoroTimer()">
                            <div class="tool-icon">🍅</div>
                            <h4>Pomodoro Timer</h4>
                            <p>25-minute focused study sessions</p>
                        </div>
                    </div>
                </section>
                
                <!-- Wellness Insights -->
                <section class="health-section">
                    <h3>Learning Patterns</h3>
                    <div class="wellness-insights">
                        <div class="insight-card">
                            <div class="insight-icon">📊</div>
                            <div class="insight-content">
                                <h4>Your Peak Hours</h4>
                                <p>You learn best between 9-11 AM and 2-4 PM</p>
                                <div class="insight-chart">
                                    <div class="time-slots">
                                        <div class="time-slot low">6-8 AM</div>
                                        <div class="time-slot high">9-11 AM</div>
                                        <div class="time-slot medium">12-2 PM</div>
                                        <div class="time-slot high">2-4 PM</div>
                                        <div class="time-slot low">4-6 PM</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div class="insight-card">
                            <div class="insight-icon">⚡</div>
                            <div class="insight-content">
                                <h4>Break Effectiveness</h4>
                                <p>Your performance improves 23% after breaks</p>
                                <div class="effectiveness-bar">
                                    <div class="effectiveness-fill" style="width: 77%"></div>
                                    <span>77% improvement rate</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                
                <!-- Wellness Settings -->
                <section class="health-section">
                    <h3>Wellness Preferences</h3>
                    <div class="wellness-settings">
                        <div class="setting-item">
                            <div class="setting-info">
                                <h4>Break Reminders</h4>
                                <p>Get notified when it's time for a break</p>
                            </div>
                            <div class="setting-toggle">
                                <input type="checkbox" id="break-reminders" checked>
                                <label for="break-reminders"></label>
                            </div>
                        </div>
                        
                        <div class="setting-item">
                            <div class="setting-info">
                                <h4>Stress Detection</h4>
                                <p>Monitor for signs of academic stress</p>
                            </div>
                            <div class="setting-toggle">
                                <input type="checkbox" id="stress-detection" checked>
                                <label for="stress-detection"></label>
                            </div>
                        </div>
                        
                        <div class="setting-item">
                            <div class="setting-info">
                                <h4>Focus Music</h4>
                                <p>Background music to enhance concentration</p>
                            </div>
                            <div class="setting-toggle">
                                <input type="checkbox" id="focus-music">
                                <label for="focus-music"></label>
                            </div>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    `;
    
    screenContent.insertAdjacentHTML('beforeend', healthHTML);
}

// Add teacher portal screen
function addTeacherScreen() {
    const screenContent = document.getElementById('screen-content');
    
    const teacherHTML = `
        <div class="screen wireframe" id="teacher-screen">
            <div class="teacher-header">
                <div class="teacher-nav">
                    <button class="back-btn" onclick="window.echoLearnPrototype.showScreen('dashboard')">← Student View</button>
                    <h2>Teacher Portal</h2>
                </div>
                <div class="teacher-profile">
                    <div class="teacher-avatar">👨‍🏫</div>
                    <div class="teacher-info">
                        <h3>Mr. Johnson</h3>
                        <p>Algebra II Teacher</p>
                    </div>
                </div>
            </div>
            
            <div class="teacher-content">
                <!-- Student Overview -->
                <section class="teacher-section">
                    <h3>Alex's Progress Overview</h3>
                    <div class="student-summary">
                        <div class="summary-stats">
                            <div class="summary-stat">
                                <div class="stat-value">73%</div>
                                <div class="stat-label">Overall Mastery</div>
                            </div>
                            <div class="summary-stat">
                                <div class="stat-value">12h</div>
                                <div class="stat-label">Study Time</div>
                            </div>
                            <div class="summary-stat">
                                <div class="stat-value">7</div>
                                <div class="stat-label">Day Streak</div>
                            </div>
                        </div>
                        
                        <div class="mastery-approval-section">
                            <h4>Pending Mastery Approvals</h4>
                            <div class="approval-items">
                                <div class="approval-item">
                                    <div class="approval-info">
                                        <h5>Quadratic Equations</h5>
                                        <p>Student completed all requirements • Score: 87%</p>
                                        <div class="evidence-links">
                                            <a href="#">View Practice Work</a> •
                                            <a href="#">See Quiz Results</a> •
                                            <a href="#">Check Understanding</a>
                                        </div>
                                    </div>
                                    <div class="approval-actions">
                                        <button class="approve-btn" onclick="approveMastery()">✅ Approve</button>
                                        <button class="need-more-btn" onclick="requestMore()">📝 Need More</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                
                <!-- Learning Insights -->
                <section class="teacher-section">
                    <h3>Learning Insights</h3>
                    <div class="insights-grid">
                        <div class="insight-card teacher">
                            <div class="insight-header">
                                <span class="insight-icon">📈</span>
                                <h4>Strengths</h4>
                            </div>
                            <ul class="insight-list">
                                <li>Excellent at algebraic manipulation</li>
                                <li>Strong pattern recognition skills</li>
                                <li>Consistent study habits</li>
                            </ul>
                        </div>
                        
                        <div class="insight-card teacher warning">
                            <div class="insight-header">
                                <span class="insight-icon">⚠️</span>
                                <h4>Areas of Concern</h4>
                            </div>
                            <ul class="insight-list">
                                <li>Struggles with word problems</li>
                                <li>Geometry proof methodology</li>
                                <li>Confidence in complex numbers</li>
                            </ul>
                        </div>
                    </div>
                </section>
                
                <!-- Feedback & Comments -->
                <section class="teacher-section">
                    <h3>Feedback & Notes</h3>
                    <div class="feedback-section">
                        <div class="recent-feedback">
                            <h4>Recent Comments</h4>
                            <div class="feedback-item">
                                <div class="feedback-date">Dec 30, 2025</div>
                                <div class="feedback-text">Great improvement in quadratic formula application! Consider reviewing discriminant concept.</div>
                            </div>
                            <div class="feedback-item">
                                <div class="feedback-date">Dec 28, 2025</div>
                                <div class="feedback-text">Excellent work on factoring. Ready to move to completing the square.</div>
                            </div>
                        </div>
                        
                        <div class="new-feedback">
                            <h4>Add New Feedback</h4>
                            <textarea placeholder="Write feedback or notes for Alex..." class="feedback-input"></textarea>
                            <div class="feedback-options">
                                <label>
                                    <input type="checkbox"> Share with student
                                </label>
                                <label>
                                    <input type="checkbox"> Share with parents
                                </label>
                            </div>
                            <button class="submit-feedback-btn">Submit Feedback</button>
                        </div>
                    </div>
                </section>
                
                <!-- Recommendations -->
                <section class="teacher-section">
                    <h3>AI Recommendations</h3>
                    <div class="recommendations">
                        <div class="recommendation-item">
                            <div class="rec-icon">🎯</div>
                            <div class="rec-content">
                                <h4>Focus Suggestion</h4>
                                <p>Alex would benefit from more visual examples in geometry proofs. Consider assigning diagram-based problems.</p>
                            </div>
                            <button class="implement-btn">Assign Resources</button>
                        </div>
                        <div class="recommendation-item">
                            <div class="rec-icon">⏰</div>
                            <div class="rec-content">
                                <h4>Timing Suggestion</h4>
                                <p>Alex learns best in morning sessions. Consider scheduling challenging topics before 11 AM.</p>
                            </div>
                            <button class="implement-btn">Update Schedule</button>
                        </div>
                    </div>
                </section>
            </div>
        </div>
    `;
    
    screenContent.insertAdjacentHTML('beforeend', teacherHTML);
}

// Quiz screen functionality
function setupQuizInteractivity() {
    // Answer selection
    document.querySelectorAll('.answer-option').forEach(option => {
        option.addEventListener('click', function() {
            // Remove previous selection
            document.querySelectorAll('.answer-option').forEach(opt => opt.classList.remove('selected'));
            
            // Select current option
            this.classList.add('selected');
            
            // Enable submit button
            document.querySelector('.nav-btn.primary').disabled = false;
        });
    });
    
    // Confidence level selection
    document.querySelectorAll('.confidence-option').forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.confidence-option').forEach(b => b.classList.remove('selected'));
            this.classList.add('selected');
        });
    });
}

function showHint() {
    document.getElementById('hint-panel').style.display = 'block';
}

function closeHint() {
    document.getElementById('hint-panel').style.display = 'none';
}

function explainConcept() {
    alert('Opening detailed concept explanation for quadratic equations...');
}

function askAITutor() {
    alert('AI Tutor: "Let me help you understand quadratic equations step by step. What specifically are you confused about?"');
}

function skipQuestion() {
    alert('Question skipped. Moving to next question...');
}

function submitAnswer() {
    const selectedOption = document.querySelector('.answer-option.selected');
    const selectedConfidence = document.querySelector('.confidence-option.selected');
    
    if (selectedOption) {
        const answer = selectedOption.dataset.answer;
        const confidence = selectedConfidence ? selectedConfidence.dataset.confidence : 'unknown';
        
        if (answer === 'A') {
            alert(`Correct! Well done. Confidence level: ${confidence}`);
        } else {
            alert(`Not quite right. The correct answer is A. Confidence level: ${confidence}`);
        }
    }
}

// Health screen functionality
function startBreak() {
    alert('Starting 10-minute break with guided activities...');
}

function startBreathingExercise() {
    alert('Starting 5-minute breathing exercise:\n\nInhale for 4 counts...\nHold for 4 counts...\nExhale for 6 counts...');
}

function startStretchRoutine() {
    alert('Starting quick stretch routine:\n\n1. Neck rolls\n2. Shoulder shrugs\n3. Wrist stretches\n4. Back arch');
}

function startPomodoroTimer() {
    alert('Starting 25-minute Pomodoro session. Focus time begins now!');
}

// Teacher portal functionality
function approveMastery() {
    alert('Mastery approved! Alex has been notified and can progress to the next topic.');
}

function requestMore() {
    alert('Additional practice requested. Alex will receive extra problems to demonstrate mastery.');
}