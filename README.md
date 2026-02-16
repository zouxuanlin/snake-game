# 🐍 Snake Game

A classic Snake game built with HTML5 Canvas, CSS3, and JavaScript. Play the game directly in your browser!

[![Play Now](https://img.shields.io/badge/Play-Now-brightgreen)](https://zouxuanlin.github.io/snake-game/)
[![GitHub License](https://img.shields.io/github/license/zouxuanlin/snake-game)](https://github.com/zouxuanlin/snake-game/blob/main/LICENSE)

## 🎮 Features

- **Classic Snake Gameplay**: Control the snake, eat food, grow longer, avoid collisions
- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Multiple Control Options**: 
  - Keyboard (Arrow Keys or WASD)
  - On-screen arrow buttons for touch devices
- **Game Features**:
  - Score tracking with persistent high score (local storage)
  - Adjustable game speed (6 levels from "Very Slow" to "Extreme")
  - Pause/Resume functionality
  - Visual food with shine effect
  - Snake with animated eyes that follow direction
- **Modern UI**:
  - Sleek dark theme with gradient backgrounds
  - Game overlays for start, pause, and game over states
  - Smooth animations and hover effects

## 🚀 How to Play

1. **Start the Game**: Click the "Start Game" button
2. **Control the Snake**:
   - Use **Arrow Keys** or **WASD** on keyboard
   - Or tap the on-screen arrow buttons on mobile
3. **Objective**:
   - Eat the red food 🍎 to grow longer and increase your score
   - Avoid hitting the walls or the snake's own body
   - Each food gives **10 points**
4. **Game Mechanics**:
   - Speed increases every 5 foods eaten
   - Game ends if snake hits wall or itself
   - High score is saved in your browser

## 🎯 Live Demo

Play the game directly on GitHub Pages: [https://zouxuanlin.github.io/snake-game/](https://zouxuanlin.github.io/snake-game/)

## 📁 Project Structure

```
snake-game/
├── index.html          # Main HTML file
├── style.css          # CSS styles
├── script.js          # JavaScript game logic
├── README.md          # This file
└── .gitignore         # Git ignore file
```

## 🛠️ Technologies Used

- **HTML5**: Game structure and canvas element
- **CSS3**: Modern styling with Flexbox, gradients, and animations
- **JavaScript (ES6)**: Game logic with object-oriented programming
- **HTML5 Canvas**: For rendering game graphics
- **Font Awesome**: Icons for UI elements
- **Google Fonts**: Press Start 2P and Roboto fonts

## 🔧 Installation & Local Development

To run this game locally:

1. Clone the repository:
   ```bash
   git clone https://github.com/zouxuanlin/snake-game.git
   cd snake-game
   ```

2. Open `index.html` in your browser:
   ```bash
   # Using Python (if installed)
   python -m http.server 8000
   # Then visit http://localhost:8000
   ```

   Or simply double-click the `index.html` file.

## 📱 Browser Compatibility

The game works on all modern browsers:
- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

## 🎨 Customization

You can customize the game by modifying these variables in `script.js`:

```javascript
// Game settings
gridSize = 20;           // Size of each grid cell
baseSpeed = 150;         // Initial game speed (ms)
scorePerFood = 10;       // Points per food eaten
```

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by the classic Nokia Snake game
- Built with ❤️ using GitHub Copilot
- Fonts from Google Fonts
- Icons from Font Awesome

## 📊 Game Screenshots

### Desktop View
![Desktop Game View](https://via.placeholder.com/800x450/1a1a2e/ffffff?text=Snake+Game+Desktop+View)

### Mobile View
![Mobile Game View](https://via.placeholder.com/400x700/16213e/ffffff?text=Snake+Game+Mobile+View)

### Game Over Screen
![Game Over Screen](https://via.placeholder.com/800x450/2c3e50/ffffff?text=Game+Over+Screen)

---

**Enjoy the game!** 🎮

If you like this project, please give it a ⭐ on GitHub!