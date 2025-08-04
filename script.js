// Game Configuration
const GAME_CONFIG = {
    canvasWidth: 400,
    canvasHeight: 400,
    gridSize: 20,
    initialSpeed: 150,
    speedIncrease: 5,
    fruitScore: 10,
    goldenFruitScore: 50,
    bombExplosionTime: 5000, // 5 seconds
    goldenFruitDuration: 5000, // 5 seconds
    fruitsForGolden: 5 // Every 5 fruits, spawn golden fruit
};

// Game State
let gameState = {
    snake: [],
    direction: 'right',
    nextDirection: 'right',
    fruit: null,
    bomb: null,
    goldenFruit: null,
    score: 0,
    highScore: localStorage.getItem('snakeHighScore') || 0,
    fruitsEaten: 0,
    gameRunning: false,
    gamePaused: false,
    gameOver: false,
    speed: GAME_CONFIG.initialSpeed,
    gameLoop: null,
    bombTimer: null,
    goldenFruitTimer: null
};

// Canvas Setup
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Initialize Game
function initGame() {
    // Initialize snake
    gameState.snake = [
        {x: 6, y: 10},
        {x: 5, y: 10},
        {x: 4, y: 10}
    ];
    
    gameState.direction = 'right';
    gameState.nextDirection = 'right';
    gameState.score = 0;
    gameState.fruitsEaten = 0;
    gameState.speed = GAME_CONFIG.initialSpeed;
    gameState.gameRunning = false;
    gameState.gamePaused = false;
    gameState.gameOver = false;
    
    // Clear timers
    if (gameState.bombTimer) clearTimeout(gameState.bombTimer);
    if (gameState.goldenFruitTimer) clearTimeout(gameState.goldenFruitTimer);
    
    // Clear game objects
    gameState.fruit = null;
    gameState.bomb = null;
    gameState.goldenFruit = null;
    
    // Update UI
    updateScore();
    updateButtons();
    
    // Draw initial state
    drawGame();
}

// Start Game
function startGame() {
    if (gameState.gameRunning) return;
    
    gameState.gameRunning = true;
    gameState.gamePaused = false;
    gameState.gameOver = false;
    
    // Hide game over overlay
    document.getElementById('gameOverlay').style.display = 'none';
    
    // Spawn first fruit
    spawnFruit();
    
    // Start game loop
    gameState.gameLoop = setInterval(gameLoop, gameState.speed);
    
    updateButtons();
    
    // Show start notification
    showNotification('بازی شروع شد! از کلیدهای جهت‌دار استفاده کنید', 'info');
}

// Pause Game
function pauseGame() {
    if (!gameState.gameRunning || gameState.gameOver) return;
    
    if (gameState.gamePaused) {
        // Resume game
        gameState.gamePaused = false;
        gameState.gameLoop = setInterval(gameLoop, gameState.speed);
        document.getElementById('gameCanvas').classList.remove('game-paused');
    } else {
        // Pause game
        gameState.gamePaused = true;
        clearInterval(gameState.gameLoop);
        document.getElementById('gameCanvas').classList.add('game-paused');
    }
    
    updateButtons();
}

// Restart Game
function restartGame() {
    clearInterval(gameState.gameLoop);
    initGame();
    startGame();
}

// Game Loop
function gameLoop() {
    if (gameState.gamePaused || gameState.gameOver) return;
    
    // Update direction
    gameState.direction = gameState.nextDirection;
    
    // Move snake
    moveSnake();
    
    // Check wall collision first
    if (checkWallCollision()) {
        gameOver();
        return;
    }
    
    // Check other collisions
    if (checkCollisions()) {
        gameOver();
        return;
    }
    
    // Check fruit collision
    checkFruitCollision();
    
    // Check bomb collision
    checkBombCollision();
    
    // Check golden fruit collision
    checkGoldenFruitCollision();
    
    // Draw game
    drawGame();
}

// Move Snake
function moveSnake() {
    const head = {...gameState.snake[0]};
    
    switch (gameState.direction) {
        case 'up':
            head.y--;
            break;
        case 'down':
            head.y++;
            break;
        case 'left':
            head.x--;
            break;
        case 'right':
            head.x++;
            break;
    }
    
    gameState.snake.unshift(head);
    
    // Always remove tail - snake grows only when eating fruit
    gameState.snake.pop();
}

// Check if position is on wall
function isOnWall(x, y) {
    return x <= 0 || x >= (GAME_CONFIG.canvasWidth / GAME_CONFIG.gridSize) - 1 ||
           y <= 0 || y >= (GAME_CONFIG.canvasHeight / GAME_CONFIG.gridSize) - 1;
}

// Check Collisions (Self collision only)
function checkCollisions() {
    const head = gameState.snake[0];
    
    // Self collision
    for (let i = 1; i < gameState.snake.length; i++) {
        if (head.x === gameState.snake[i].x && head.y === gameState.snake[i].y) {
            return true;
        }
    }
    
    return false;
}

// Check Fruit Collision
function checkFruitCollision() {
    if (!gameState.fruit) return;
    
    const head = gameState.snake[0];
    if (head.x === gameState.fruit.x && head.y === gameState.fruit.y) {
        // Eat fruit
        gameState.score += GAME_CONFIG.fruitScore;
        gameState.fruitsEaten++;
        
        // Grow snake by adding a new segment
        const tail = gameState.snake[gameState.snake.length - 1];
        gameState.snake.push({...tail});
        
        // Increase speed
        gameState.speed = Math.max(50, gameState.speed - GAME_CONFIG.speedIncrease);
        clearInterval(gameState.gameLoop);
        gameState.gameLoop = setInterval(gameLoop, gameState.speed);
        
        // Spawn new fruit
        spawnFruit();
        
        // Check if golden fruit should spawn
        if (gameState.fruitsEaten % GAME_CONFIG.fruitsForGolden === 0) {
            spawnGoldenFruit();
        }
        
        // Spawn bomb occasionally
        if (Math.random() < 0.3) {
            spawnBomb();
        }
        
        updateScore();
        
        // Show fruit eaten notification
        showNotification('+10 امتیاز!', 'success');
    }
}

// Check Bomb Collision
function checkBombCollision() {
    if (!gameState.bomb) return;
    
    const head = gameState.snake[0];
    if (head.x === gameState.bomb.x && head.y === gameState.bomb.y) {
        gameOver();
    }
}

// Check Golden Fruit Collision
function checkGoldenFruitCollision() {
    if (!gameState.goldenFruit) return;
    
    const head = gameState.snake[0];
    if (head.x === gameState.goldenFruit.x && head.y === gameState.goldenFruit.y) {
        // Eat golden fruit
        gameState.score += GAME_CONFIG.goldenFruitScore;
        
        // Make snake smaller (remove last 2 segments)
        if (gameState.snake.length > 3) {
            gameState.snake.pop();
            gameState.snake.pop();
        }
        
        // Remove golden fruit
        gameState.goldenFruit = null;
        if (gameState.goldenFruitTimer) {
            clearTimeout(gameState.goldenFruitTimer);
            gameState.goldenFruitTimer = null;
        }
        
        updateScore();
        
        // Show golden fruit eaten notification
        showNotification('+50 امتیاز! مار کوچکتر شد!', 'warning');
    }
}

// Spawn Fruit
function spawnFruit() {
    let x, y;
    do {
        // Spawn fruit away from walls (1 grid space from walls)
        x = Math.floor(Math.random() * ((GAME_CONFIG.canvasWidth / GAME_CONFIG.gridSize) - 2)) + 1;
        y = Math.floor(Math.random() * ((GAME_CONFIG.canvasHeight / GAME_CONFIG.gridSize) - 2)) + 1;
    } while (isPositionOccupied(x, y));
    
    gameState.fruit = {x, y};
}

// Spawn Bomb
function spawnBomb() {
    let x, y;
    do {
        // Spawn bomb away from walls (1 grid space from walls)
        x = Math.floor(Math.random() * ((GAME_CONFIG.canvasWidth / GAME_CONFIG.gridSize) - 2)) + 1;
        y = Math.floor(Math.random() * ((GAME_CONFIG.canvasHeight / GAME_CONFIG.gridSize) - 2)) + 1;
    } while (isPositionOccupied(x, y));
    
    gameState.bomb = {x, y};
    
    // Set bomb explosion timer
    gameState.bombTimer = setTimeout(() => {
        if (gameState.bomb) {
            // Check if snake is near bomb
            const head = gameState.snake[0];
            const distance = Math.abs(head.x - gameState.bomb.x) + Math.abs(head.y - gameState.bomb.y);
            
            if (distance <= 2) {
                gameOver();
            } else {
                // Remove bomb
                gameState.bomb = null;
                drawGame();
            }
        }
    }, GAME_CONFIG.bombExplosionTime);
}

// Spawn Golden Fruit
function spawnGoldenFruit() {
    let x, y;
    do {
        // Spawn golden fruit away from walls (1 grid space from walls)
        x = Math.floor(Math.random() * ((GAME_CONFIG.canvasWidth / GAME_CONFIG.gridSize) - 2)) + 1;
        y = Math.floor(Math.random() * ((GAME_CONFIG.canvasHeight / GAME_CONFIG.gridSize) - 2)) + 1;
    } while (isPositionOccupied(x, y));
    
    gameState.goldenFruit = {x, y};
    
    // Set golden fruit disappearance timer
    gameState.goldenFruitTimer = setTimeout(() => {
        gameState.goldenFruit = null;
        drawGame();
    }, GAME_CONFIG.goldenFruitDuration);
}

// Check if position is occupied
function isPositionOccupied(x, y) {
    // Check if position is on wall
    if (isOnWall(x, y)) return true;
    
    // Check snake
    for (let segment of gameState.snake) {
        if (segment.x === x && segment.y === y) return true;
    }
    
    // Check fruit
    if (gameState.fruit && gameState.fruit.x === x && gameState.fruit.y === y) return true;
    
    // Check bomb
    if (gameState.bomb && gameState.bomb.x === x && gameState.bomb.y === y) return true;
    
    // Check golden fruit
    if (gameState.goldenFruit && gameState.goldenFruit.x === x && gameState.goldenFruit.y === y) return true;
    
    return false;
}

// Draw Game
function drawGame() {
    // Clear canvas
    ctx.fillStyle = '#2c3e50';
    ctx.fillRect(0, 0, GAME_CONFIG.canvasWidth, GAME_CONFIG.canvasHeight);
    
    // Draw grid
    drawGrid();
    
    // Draw walls
    drawWalls();
    
    // Draw snake
    drawSnake();
    
    // Draw fruit
    if (gameState.fruit) {
        drawFruit();
    }
    
    // Draw bomb
    if (gameState.bomb) {
        drawBomb();
    }
    
    // Draw golden fruit
    if (gameState.goldenFruit) {
        drawGoldenFruit();
    }
}

// Draw Grid
function drawGrid() {
    ctx.strokeStyle = '#34495e';
    ctx.lineWidth = 1;
    
    for (let x = 0; x <= GAME_CONFIG.canvasWidth; x += GAME_CONFIG.gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, GAME_CONFIG.canvasHeight);
        ctx.stroke();
    }
    
    for (let y = 0; y <= GAME_CONFIG.canvasHeight; y += GAME_CONFIG.gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(GAME_CONFIG.canvasWidth, y);
        ctx.stroke();
    }
}

// Draw Walls
function drawWalls() {
    ctx.fillStyle = '#e74c3c';
    ctx.strokeStyle = '#c0392b';
    ctx.lineWidth = 2;
    
    // Top wall
    ctx.fillRect(0, 0, GAME_CONFIG.canvasWidth, GAME_CONFIG.gridSize);
    ctx.strokeRect(0, 0, GAME_CONFIG.canvasWidth, GAME_CONFIG.gridSize);
    
    // Bottom wall
    ctx.fillRect(0, GAME_CONFIG.canvasHeight - GAME_CONFIG.gridSize, GAME_CONFIG.canvasWidth, GAME_CONFIG.gridSize);
    ctx.strokeRect(0, GAME_CONFIG.canvasHeight - GAME_CONFIG.gridSize, GAME_CONFIG.canvasWidth, GAME_CONFIG.gridSize);
    
    // Left wall
    ctx.fillRect(0, 0, GAME_CONFIG.gridSize, GAME_CONFIG.canvasHeight);
    ctx.strokeRect(0, 0, GAME_CONFIG.gridSize, GAME_CONFIG.canvasHeight);
    
    // Right wall
    ctx.fillRect(GAME_CONFIG.canvasWidth - GAME_CONFIG.gridSize, 0, GAME_CONFIG.gridSize, GAME_CONFIG.canvasHeight);
    ctx.strokeRect(GAME_CONFIG.canvasWidth - GAME_CONFIG.gridSize, 0, GAME_CONFIG.gridSize, GAME_CONFIG.canvasHeight);
}

// Draw Snake
function drawSnake() {
    gameState.snake.forEach((segment, index) => {
        if (index === 0) {
            // Head
            ctx.fillStyle = '#27ae60';
            ctx.strokeStyle = '#2ecc71';
        } else {
            // Body
            ctx.fillStyle = '#2ecc71';
            ctx.strokeStyle = '#27ae60';
        }
        
        ctx.lineWidth = 2;
        ctx.fillRect(
            segment.x * GAME_CONFIG.gridSize + 1,
            segment.y * GAME_CONFIG.gridSize + 1,
            GAME_CONFIG.gridSize - 2,
            GAME_CONFIG.gridSize - 2
        );
        ctx.strokeRect(
            segment.x * GAME_CONFIG.gridSize + 1,
            segment.y * GAME_CONFIG.gridSize + 1,
            GAME_CONFIG.gridSize - 2,
            GAME_CONFIG.gridSize - 2
        );
        
        // Draw eyes for head
        if (index === 0) {
            ctx.fillStyle = '#fff';
            ctx.fillRect(
                segment.x * GAME_CONFIG.gridSize + 4,
                segment.y * GAME_CONFIG.gridSize + 4,
                3,
                3
            );
            ctx.fillRect(
                segment.x * GAME_CONFIG.gridSize + 13,
                segment.y * GAME_CONFIG.gridSize + 4,
                3,
                3
            );
        }
    });
}

// Draw Fruit
function drawFruit() {
    const x = gameState.fruit.x * GAME_CONFIG.gridSize;
    const y = gameState.fruit.y * GAME_CONFIG.gridSize;
    
    // Draw apple
    ctx.fillStyle = '#e74c3c';
    ctx.beginPath();
    ctx.arc(x + GAME_CONFIG.gridSize/2, y + GAME_CONFIG.gridSize/2, GAME_CONFIG.gridSize/2 - 2, 0, 2 * Math.PI);
    ctx.fill();
    
    // Draw highlight
    ctx.fillStyle = '#c0392b';
    ctx.beginPath();
    ctx.arc(x + GAME_CONFIG.gridSize/2 - 2, y + GAME_CONFIG.gridSize/2 - 2, 3, 0, 2 * Math.PI);
    ctx.fill();
    
    // Draw stem
    ctx.strokeStyle = '#27ae60';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + GAME_CONFIG.gridSize/2, y + 2);
    ctx.lineTo(x + GAME_CONFIG.gridSize/2, y - 2);
    ctx.stroke();
}

// Draw Bomb
function drawBomb() {
    const x = gameState.bomb.x * GAME_CONFIG.gridSize;
    const y = gameState.bomb.y * GAME_CONFIG.gridSize;
    
    // Draw bomb body
    ctx.fillStyle = '#2c3e50';
    ctx.beginPath();
    ctx.arc(x + GAME_CONFIG.gridSize/2, y + GAME_CONFIG.gridSize/2 + 2, GAME_CONFIG.gridSize/2 - 2, 0, 2 * Math.PI);
    ctx.fill();
    
    // Draw bomb top
    ctx.fillStyle = '#e74c3c';
    ctx.fillRect(x + GAME_CONFIG.gridSize/2 - 2, y + 2, 4, 6);
    
    // Draw fuse
    ctx.strokeStyle = '#f39c12';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + GAME_CONFIG.gridSize/2, y + 2);
    ctx.quadraticCurveTo(x + GAME_CONFIG.gridSize/2 + 5, y - 2, x + GAME_CONFIG.gridSize/2 + 8, y - 1);
    ctx.stroke();
    
    // Add warning animation
    if (Date.now() % 1000 < 500) {
        ctx.strokeStyle = '#e74c3c';
        ctx.lineWidth = 3;
        ctx.strokeRect(x, y, GAME_CONFIG.gridSize, GAME_CONFIG.gridSize);
    }
}

// Draw Golden Fruit
function drawGoldenFruit() {
    const x = gameState.goldenFruit.x * GAME_CONFIG.gridSize;
    const y = gameState.goldenFruit.y * GAME_CONFIG.gridSize;
    
    // Draw golden star
    ctx.fillStyle = '#f1c40f';
    ctx.strokeStyle = '#f39c12';
    ctx.lineWidth = 2;
    
    const centerX = x + GAME_CONFIG.gridSize/2;
    const centerY = y + GAME_CONFIG.gridSize/2;
    const radius = GAME_CONFIG.gridSize/2 - 2;
    
    ctx.beginPath();
    for (let i = 0; i < 5; i++) {
        const angle = (i * 2 * Math.PI) / 5 - Math.PI / 2;
        const x1 = centerX + radius * Math.cos(angle);
        const y1 = centerY + radius * Math.sin(angle);
        
        if (i === 0) {
            ctx.moveTo(x1, y1);
        } else {
            ctx.lineTo(x1, y1);
        }
        
        const innerAngle = angle + Math.PI / 5;
        const x2 = centerX + radius * 0.5 * Math.cos(innerAngle);
        const y2 = centerY + radius * 0.5 * Math.sin(innerAngle);
        ctx.lineTo(x2, y2);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    
    // Add glow effect
    ctx.shadowColor = '#f1c40f';
    ctx.shadowBlur = 10;
    ctx.fill();
    ctx.shadowBlur = 0;
}

// Change Direction
function changeDirection(newDirection) {
    if (!gameState.gameRunning || gameState.gamePaused || gameState.gameOver) return;
    
    const opposites = {
        'up': 'down',
        'down': 'up',
        'left': 'right',
        'right': 'left'
    };
    
    if (opposites[newDirection] !== gameState.direction) {
        gameState.nextDirection = newDirection;
    }
}

// Game Over
function gameOver() {
    gameState.gameOver = true;
    gameState.gameRunning = false;
    
    clearInterval(gameState.gameLoop);
    if (gameState.bombTimer) clearTimeout(gameState.bombTimer);
    if (gameState.goldenFruitTimer) clearTimeout(gameState.goldenFruitTimer);
    
    // Update high score
    if (gameState.score > gameState.highScore) {
        gameState.highScore = gameState.score;
        localStorage.setItem('snakeHighScore', gameState.highScore);
        showNotification('رکورد جدید! 🎉', 'success');
    }
    
    updateScore();
    updateButtons();
    
    // Show game over overlay
    document.getElementById('finalScore').textContent = gameState.score;
    document.getElementById('gameOverlay').style.display = 'flex';
    
    // Show game over notification
    showNotification(`بازی تمام شد! امتیاز شما: ${gameState.score}`, 'error');
}

// Check if snake hit wall
function checkWallCollision() {
    const head = gameState.snake[0];
    if (isOnWall(head.x, head.y)) {
        showNotification('مار به دیوار برخورد کرد! 💥', 'error');
        return true;
    }
    return false;
}

// Update Score
function updateScore() {
    document.getElementById('score').textContent = gameState.score;
    document.getElementById('fruits-eaten').textContent = gameState.fruitsEaten;
    document.getElementById('high-score').textContent = gameState.highScore;
}

// Update Buttons
function updateButtons() {
    const startBtn = document.getElementById('startBtn');
    const pauseBtn = document.getElementById('pauseBtn');
    
    if (gameState.gameRunning) {
        startBtn.disabled = true;
        pauseBtn.disabled = false;
        
        if (gameState.gamePaused) {
            pauseBtn.innerHTML = '<i class="fas fa-play"></i> ادامه';
        } else {
            pauseBtn.innerHTML = '<i class="fas fa-pause"></i> توقف';
        }
    } else {
        startBtn.disabled = false;
        pauseBtn.disabled = true;
    }
}

// Show Notification
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${getNotificationIcon(type)}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.classList.add('show');
    }, 100);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

// Get notification icon based on type
function getNotificationIcon(type) {
    switch (type) {
        case 'success': return 'check-circle';
        case 'error': return 'times-circle';
        case 'warning': return 'exclamation-triangle';
        case 'info': return 'info-circle';
        default: return 'info-circle';
    }
}

// Keyboard Controls
document.addEventListener('keydown', (event) => {
    switch (event.key) {
        case 'ArrowUp':
        case 'w':
        case 'W':
            event.preventDefault();
            changeDirection('up');
            break;
        case 'ArrowDown':
        case 's':
        case 'S':
            event.preventDefault();
            changeDirection('down');
            break;
        case 'ArrowLeft':
        case 'a':
        case 'A':
            event.preventDefault();
            changeDirection('left');
            break;
        case 'ArrowRight':
        case 'd':
        case 'D':
            event.preventDefault();
            changeDirection('right');
            break;
        case ' ':
            event.preventDefault();
            if (gameState.gameRunning) {
                pauseGame();
            }
            break;
        case 'Enter':
            event.preventDefault();
            if (!gameState.gameRunning) {
                startGame();
            }
            break;
    }
});

// Initialize game when page loads
document.addEventListener('DOMContentLoaded', () => {
    initGame();
    
    // Show welcome message
    showNotification('به بازی مار خوش آمدید! برای شروع روی دکمه "شروع بازی" کلیک کنید', 'info');
}); 