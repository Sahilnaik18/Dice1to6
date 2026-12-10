const dice = document.getElementById('dice');
const rollBtn = document.getElementById('rollBtn');
const resetBtn = document.getElementById('resetBtn');
const result = document.getElementById('result');
const rollCount = document.getElementById('rollCount');
const historyList = document.getElementById('historyList');

let rolls = 0;
let history = [];
let isRolling = false;

// Dice face rotations for each number
const diceRotations = {
  1: { x: 0, y: 0, z: 0 },        // Front
  2: { x: 0, y: 180, z: 0 },      // Back
  3: { x: 0, y: -90, z: 0 },      // Right
  4: { x: 0, y: 90, z: 0 },       // Left
  5: { x: -90, y: 0, z: 0 },      // Top
  6: { x: 90, y: 0, z: 0 }        // Bottom
};

// Initialize
function init() {
  // Start with face 1 showing
  dice.style.transform = `rotateX(${diceRotations[1].x}deg) rotateY(${diceRotations[1].y}deg) rotateZ(${diceRotations[1].z}deg)`;
}

// Roll the dice
function rollDice() {
  if (isRolling) return;

  isRolling = true;
  rollBtn.disabled = true;

  // Add rolling animation class
  dice.classList.add('rolling');

  // Generate random number
  const randomNum = Math.floor(Math.random() * 6) + 1;

  // Play rolling animation
  setTimeout(() => {
    dice.classList.remove('rolling');

    // Add extra rotations for more realistic effect
    const extraRotations = Math.floor(Math.random() * 4) + 1;
    const rotation = diceRotations[randomNum];

    dice.style.transform = `
            rotateX(${rotation.x + (360 * extraRotations)}deg) 
            rotateY(${rotation.y + (360 * extraRotations)}deg) 
            rotateZ(${rotation.z}deg)
        `;

    // Update result after animation
    setTimeout(() => {
      updateResult(randomNum);
      isRolling = false;
      rollBtn.disabled = false;
    }, 500);
  }, 1000);
}

// Update result display
function updateResult(num) {
  result.textContent = num;
  rolls++;
  rollCount.textContent = rolls;

  // Add to history
  addToHistory(num);

  // Add celebration effect for 6
  if (num === 6) {
    result.style.color = '#FFD700';
    setTimeout(() => {
      result.style.color = '#764ba2';
    }, 1000);
  }
}

// Add roll to history
function addToHistory(num) {
  history.unshift(num);

  // Keep only last 10 rolls
  if (history.length > 10) {
    history.pop();
  }

  // Update history display
  updateHistoryDisplay();
}

// Update history display
function updateHistoryDisplay() {
  historyList.innerHTML = '';

  history.forEach((num, index) => {
    const item = document.createElement('div');
    item.className = 'history-item';
    item.textContent = num;
    item.style.animationDelay = `${index * 0.05}s`;
    historyList.appendChild(item);
  });
}

// Reset game
function resetGame() {
  rolls = 0;
  history = [];
  result.textContent = '-';
  rollCount.textContent = '0';
  historyList.innerHTML = '';

  // Reset dice position
  dice.style.transform = `rotateX(0deg) rotateY(0deg) rotateZ(0deg)`;

  // Add reset animation
  dice.style.transition = 'transform 0.5s ease';
  setTimeout(() => {
    dice.style.transition = 'transform 1s ease-out';
  }, 500);
}

// Event listeners
rollBtn.addEventListener('click', rollDice);
resetBtn.addEventListener('click', resetGame);

// Keyboard support
document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && !isRolling) {
    e.preventDefault();
    rollDice();
  } else if (e.code === 'KeyR') {
    resetGame();
  }
});

// Initialize on load
init();

// Add sound effects (optional - commented out)
/*
function playRollSound() {
    const audio = new Audio('roll.mp3');
    audio.play();
}

// Call playRollSound() in rollDice() function if you have a sound file
*/
