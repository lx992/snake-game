# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.0] - 2024-01-XX

### Added
- Initial release of Snake Game
- Beautiful web-based Snake game with HTML5 Canvas
- Bootstrap 5 integration for responsive design
- Vazir font support for Persian text
- Font Awesome icons for UI elements
- Custom notification system (replacing SweetAlert)
- Wall collision detection and game over functionality
- Fruit spawning system with score tracking
- Bomb system with 5-second explosion timer
- Golden fruit system (appears every 5 fruits, disappears after 5 seconds)
- Snake growth mechanics (only when eating fruit)
- High score system with local storage
- Pause/Resume functionality
- Keyboard controls (Arrow keys, WASD, Space, Enter)
- Responsive design for different screen sizes
- Beautiful animations and visual effects
- Game over overlay with final score display

### Features
- **Snake Movement**: Smooth snake movement with direction controls
- **Collision Detection**: Wall, self, fruit, bomb, and golden fruit collision detection
- **Scoring System**: Points for eating fruits (+10) and golden fruits (+50)
- **Speed Increase**: Game speed increases as more fruits are eaten
- **Bomb System**: Bombs spawn randomly and explode after 5 seconds
- **Golden Fruit**: Special fruit that appears every 5 regular fruits
- **Wall System**: Red walls around the game area that end the game when hit
- **Notifications**: Custom notification system for game events
- **Local Storage**: High score persistence across sessions

### Technical Details
- **Canvas Size**: 400x400 pixels with 20px grid
- **Grid System**: 20x20 grid for precise positioning
- **Game Loop**: 150ms initial speed with 5ms speed increase per fruit
- **Bomb Timer**: 5000ms (5 seconds) explosion timer
- **Golden Fruit Timer**: 5000ms (5 seconds) disappearance timer
- **Browser Support**: Modern browsers with HTML5 Canvas support

### Files
- `index.html` - Main HTML structure
- `style.css` - CSS styling and animations
- `script.js` - Game logic and functionality
- `README.md` - Project documentation
- `package.json` - Project metadata and scripts
- `LICENSE` - MIT License
- `.gitignore` - Git ignore rules
- `CHANGELOG.md` - This changelog file 