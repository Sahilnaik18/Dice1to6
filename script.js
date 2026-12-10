const dice = document.getElementById('dice');
const rollBtn = document.getElementById('rollBtn');
const numberButtons = document.querySelectorAll('.number-btn');

let isRolling = false;
let selectedNumber = null; // null means random

// Dice face rotations for each number
const diceRotations = {
  1: { x: 0, y: 0, z: 0 },        // Front (1 dot)
  2: { x: 0, y: 180, z: 0 },      // Back (2 dots)
  3: { x: 0, y: -90, z: 0 },      // Right (3 dots) - rotate dice LEFT to see right face
  4: { x: 0, y: 90, z: 0 },       // Left (4 dots) - rotate dice RIGHT to see left face
  5: { x: -90, y: 0, z: 0 },      // Top (5 dots)
  6: { x: 90, y: 0, z: 0 }        // Bottom (6 dots)
};

// Initialize
function init() {
  // Start with dice hidden
  dice.style.display = 'none';
}

// Roll the dice
function rollDice() {
  if (isRolling) return;

  isRolling = true;
  rollBtn.disabled = true;

  // Use selected number or generate random
  const randomNum = selectedNumber !== null ? selectedNumber : Math.floor(Math.random() * 6) + 1;

  // Get the target rotation
  const rotation = diceRotations[randomNum];

  // Set transform instantly with no animation
  dice.style.transition = 'none';
  dice.style.transform = `
    rotateX(${rotation.x}deg) 
    rotateY(${rotation.y}deg) 
    rotateZ(${rotation.z}deg)
  `;

  // Show dice instantly
  dice.style.display = 'block';
  dice.style.opacity = '1';

  // Update result immediately
  updateResult(randomNum);
  isRolling = false;
  rollBtn.disabled = false;
}

// Handle number button clicks
numberButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const number = parseInt(btn.dataset.number);

    // Toggle selection
    if (selectedNumber === number) {
      // Deselect
      selectedNumber = null;
      btn.classList.remove('active');
    } else {
      // Select new number
      selectedNumber = number;

      // Remove active class from all buttons
      numberButtons.forEach(b => b.classList.remove('active'));

      // Add active class to clicked button
      btn.classList.add('active');
    }
  });
});

// Update result display
function updateResult(num) {
  // Reset selection after rolling (one-time use)
  if (selectedNumber !== null) {
    selectedNumber = null;
    numberButtons.forEach(b => b.classList.remove('active'));
  }
}

// Event listeners
rollBtn.addEventListener('click', rollDice);

// Keyboard support
document.addEventListener('keydown', (e) => {
  if (e.code === 'Space' && !isRolling) {
    e.preventDefault();
    rollDice();
  }
});

// Initialize on load
init();
