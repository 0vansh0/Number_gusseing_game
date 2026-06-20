// Game configuration variables
const minNum = 1;
const maxNum = 100;
let answer;
let attempts;
let gameActive;

// Core DOM Element selections
const guessInput = document.getElementById('user-guess');
const submitBtn = document.getElementById('submit-btn');
const resetBtn = document.getElementById('reset-btn');
const feedbackMsg = document.getElementById('feedback-message');
const rangeText = document.getElementById('range-text');

// Dynamic Setup based on config variables
rangeText.textContent = `Pick a number between ${minNum} and ${maxNum}`;
guessInput.min = minNum;
guessInput.max = maxNum;

// Initialize or Restart Game Function
function initGame() {
    answer = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;
    attempts = 0;
    gameActive = true;
    
    guessInput.value = '';
    guessInput.disabled = false;
    submitBtn.style.display = 'block';
    resetBtn.style.display = 'none';
    
    updateMessage('Good Luck! May the odds be in your favor.', 'neutral');
}

// Centralized UI Message Updater
function updateMessage(text, type) {
    feedbackMsg.textContent = text;
    feedbackMsg.className = 'message'; // Clean up previous conditional classes
    feedbackMsg.classList.add(`msg-${type}`);
}

// Logic processing step for guesses
function processGuess() {
    if (!gameActive) return;

    let guess = guessInput.value;
    
    // 1. Validation for empty inputs or Not a Number entries
    if (guess === '' || isNaN(Number(guess))) {
        updateMessage('⚠️ Please enter a valid number!', 'error');
        return;
    }

    guess = Number(guess);

    // 2. Validation for out-of-bounds inputs
    if (guess < minNum || guess > maxNum) {
        updateMessage(`❌ Out of bounds! Guess between ${minNum} and ${maxNum}.`, 'error');
        return;
    }

    attempts++;

    // 3. Conditional game resolution evaluation
    if (guess === answer) {
        updateMessage(`🎉 Phenomenal! You cracked it in ${attempts} attempts!`, 'success');
        endGame();
    } else if (guess < answer) {
        updateMessage(`📉 Too low! Try a higher value. (Attempts: ${attempts})`, 'low');
    } else {
        updateMessage(`📈 Too high! Try a lower value. (Attempts: ${attempts})`, 'high');
    }

    // Clean input row for seamless continuous entry
    guessInput.value = '';
    guessInput.focus();
}

// Interface adjustments once game is finished
function endGame() {
    gameActive = false;
    guessInput.disabled = true;
    submitBtn.style.display = 'none';
    resetBtn.style.display = 'block';
    resetBtn.focus();
}

// User Interface Event Listeners
submitBtn.addEventListener('click', processGuess);

// Allows submitting guesses simply by hitting the 'Enter' key
guessInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        processGuess();
    }
});

resetBtn.addEventListener('click', initGame);

// Run Setup loop immediately on launch
initGame();
