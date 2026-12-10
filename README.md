# 🎲 3D Dice Game

A realistic 3D dice rolling game with smooth animations and physics-like effects.

## Features

✨ **Realistic 3D Dice**
- Proper 3D cube with all 6 faces
- Realistic dot patterns for numbers 1-6
- Smooth rolling animations with physics-like rotation

🎮 **Game Features**
- Roll tracking and counting
- Roll history (last 10 rolls)
- Reset functionality
- Keyboard shortcuts (Space to roll, R to reset)
- Special celebration effect for rolling a 6

🎨 **Visual Design**
- Beautiful gradient background
- Smooth animations and transitions
- Responsive design for mobile and desktop
- Professional UI with shadow effects

## How to Play

1. Open `index.html` in your web browser
2. Click the "🎲 Roll Dice" button or press **Spacebar**
3. Watch the dice roll with realistic 3D animation
4. See your result displayed with roll history
5. Press "↺ Reset" button or **R key** to start over

## File Structure

```
dice-game/
│
├── index.html      # Main HTML structure
├── style.css       # Styling and animations
├── script.js       # Game logic and interactions
└── README.md       # This file
```

## Technical Details

### 3D Dice Implementation
- Uses CSS 3D transforms (`transform-style: preserve-3d`)
- 6 faces positioned using `rotateX`, `rotateY`, `rotateZ`
- Proper perspective for realistic 3D effect

### Animations
- Rolling animation with multiple rotations
- Smooth transitions between dice faces
- Pop-in effects for history items
- Fade-in effects for page load

### Dice Face Rotations
```javascript
1: Front  (0°, 0°, 0°)
2: Back   (0°, 180°, 0°)
3: Right  (0°, -90°, 0°)
4: Left   (0°, 90°, 0°)
5: Top    (-90°, 0°, 0°)
6: Bottom (90°, 0°, 0°)
```

## Customization

### Change Colors
Edit the CSS gradient in `style.css`:
```css
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
```

### Adjust Dice Size
Modify the `.dice` class in `style.css`:
```css
.dice {
    width: 150px;  /* Change this */
    height: 150px; /* And this */
}
```

### Add Sound Effects
Uncomment the sound code in `script.js` and add an MP3 file:
```javascript
function playRollSound() {
    const audio = new Audio('roll.mp3');
    audio.play();
}
```

## Browser Support

Works on all modern browsers:
- ✅ Chrome
- ✅ Firefox
- ✅ Safari
- ✅ Edge

## Future Enhancements

- 🔊 Sound effects for rolling
- 🎯 Multiple dice support
- 📊 Statistics and probability charts
- 🎲 Different dice types (D8, D10, D12, D20)
- 🏆 Achievement system
- 💾 Save game state

## License

Free to use and modify for any purpose.

Enjoy your dice game! 🎲✨
