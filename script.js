let playerScore = 0;
let computerScore = 0;

function play(playerChoice) {
    const choices = ['rock', 'paper', 'scissors'];
    const computerChoice = choices[Math.floor(Math.random() * 3)];
    let result = '';
    let resultClass = '';

    if (playerChoice === computerChoice) {
        result = `Draw! Both chose ${playerChoice}`;
        resultClass = 'draw';
    } else if (
        (playerChoice === 'rock' && computerChoice === 'scissors') ||
        (playerChoice === 'paper' && computerChoice === 'rock') ||
        (playerChoice === 'scissors' && computerChoice === 'paper')
    ) {
        result = `You Win! ${playerChoice} beats ${computerChoice}`;
        playerScore++;
        resultClass = 'win';
    } else {
        result = `You Lose! ${computerChoice} beats ${playerChoice}`;
        computerScore++;
        resultClass = 'lose';
    }

    // Update the result with animation
    const resultElement = document.getElementById('result');
    resultElement.className = ''; // Reset classes
    void resultElement.offsetWidth; // Trigger reflow
    resultElement.className = resultClass;
    resultElement.textContent = result;

    // Update scores with animation
    document.getElementById('player-score').textContent = playerScore;
    document.getElementById('computer-score').textContent = computerScore;

    // Add animation to the chosen buttons
    const buttons = document.querySelectorAll('.choice-btn');
    buttons.forEach(btn => {
        if (btn.textContent === getEmoji(playerChoice)) {
            btn.style.transform = 'scale(1.2)';
            setTimeout(() => {
                btn.style.transform = 'scale(1)';
            }, 200);
        }
    });
}

function getEmoji(choice) {
    switch(choice) {
        case 'rock': return '✊';
        case 'paper': return '✋';
        case 'scissors': return '✌';
        default: return '';
    }
}
