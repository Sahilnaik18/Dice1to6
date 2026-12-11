const dice = document.getElementById('dice');
const rollBtn = document.getElementById('rollBtn');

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
  // Start with dice hidden
  dice.style.display = 'none';
}

// Roll the dice
function rollDice() {
  if (isRolling) return;

  isRolling = true;
  rollBtn.disabled = true;

  // Always generate random number (no selection)
  const randomNum = Math.floor(Math.random() * 6) + 1;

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
  isRolling = false;
  rollBtn.disabled = false;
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
