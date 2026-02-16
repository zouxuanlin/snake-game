// Snake Game Implementation
class SnakeGame {
    constructor() {
        this.canvas = document.getElementById('game-canvas');
        this.ctx = this.canvas.getContext('2d');
        
        // Game settings
        this.gridSize = 20;
        this.gridWidth = this.canvas.width / this.gridSize;
        this.gridHeight = this.canvas.height / this.gridSize;
        
        // Game state
        this.snake = [];
        this.food = { x: 0, y: 0 };
        this.direction = 'right';
        this.nextDirection = 'right';
        this.gameRunning = false;
        this.gamePaused = false;
        this.gameOver = false;
        this.score = 0;
        this.highScore = localStorage.getItem('snakeHighScore') || 0;
        this.speed = 150; // ms per move
        this.baseSpeed = 150;
        this.foodCount = 0;
        this.gameLoop = null;
        
        // DOM elements
        this.scoreElement = document.getElementById('score');
        this.highScoreElement = document.getElementById('high-score');
        this.speedElement = document.getElementById('speed');
        this.startButton = document.getElementById('start-btn');
        this.pauseButton = document.getElementById('pause-btn');
        this.resetButton = document.getElementById('reset-btn');
        this.speedUpButton = document.getElementById('speed-up');
        this.speedDownButton = document.getElementById('speed-down');
        this.gameOverlay = document.getElementById('game-overlay');
        this.overlayTitle = document.getElementById('overlay-title');
        this.overlayText = document.getElementById('overlay-text');
        this.overlayAction = document.getElementById('overlay-action');
        
        // Arrow buttons
        this.arrowUp = document.getElementById('arrow-up');
        this.arrowDown = document.getElementById('arrow-down');
        this.arrowLeft = document.getElementById('arrow-left');
        this.arrowRight = document.getElementById('arrow-right');
        
        // Initialize
        this.init();
    }
    
    init() {
        // Set high score
        this.highScoreElement.textContent = this.highScore;
        
        // Event listeners
        this.startButton.addEventListener('click', () => this.startGame());
        this.pauseButton.addEventListener('click', () => this.togglePause());
        this.resetButton.addEventListener('click', () => this.resetGame());
        this.speedUpButton.addEventListener('click', () => this.changeSpeed(-20));
        this.speedDownButton.addEventListener('click', () => this.changeSpeed(20));
        this.overlayAction.addEventListener('click', () => {
            if (this.gameOver) {
                this.resetGame();
                this.startGame();
            } else {
                this.startGame();
            }
        });
        
        // Arrow buttons
        this.arrowUp.addEventListener('click', () => this.changeDirection('up'));
        this.arrowDown.addEventListener('click', () => this.changeDirection('down'));
        this.arrowLeft.addEventListener('click', () => this.changeDirection('left'));
        this.arrowRight.addEventListener('click', () => this.changeDirection('right'));
        
        // Keyboard controls
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        
        // Initial setup
        this.resetGame();
        this.draw();
        this.showOverlay('Ready to Play?', 'Click Start Game to begin your snake adventure!', 'Start Game');
    }
    
    startGame() {
        if (this.gameRunning && !this.gamePaused) return;
        
        if (this.gameOver) {
            this.resetGame();
        }
        
        this.gameRunning = true;
        this.gamePaused = false;
        this.gameOver = false;
        
        // Update buttons
        this.startButton.disabled = true;
        this.pauseButton.disabled = false;
        this.pauseButton.innerHTML = '<i class="fas fa-pause"></i> Pause';
        
        // Hide overlay
        this.hideOverlay();
        
        // Start game loop
        if (this.gameLoop) clearInterval(this.gameLoop);
        this.gameLoop = setInterval(() => this.update(), this.speed);
    }
    
    togglePause() {
        if (!this.gameRunning || this.gameOver) return;
        
        this.gamePaused = !this.gamePaused;
        
        if (this.gamePaused) {
            clearInterval(this.gameLoop);
            this.pauseButton.innerHTML = '<i class="fas fa-play"></i> Resume';
            this.showOverlay('Game Paused', 'Click Resume to continue playing', 'Resume');
        } else {
            this.gameLoop = setInterval(() => this.update(), this.speed);
            this.pauseButton.innerHTML = '<i class="fas fa-pause"></i> Pause';
            this.hideOverlay();
        }
    }
    
    resetGame() {
        // Clear game loop
        if (this.gameLoop) {
            clearInterval(this.gameLoop);
            this.gameLoop = null;
        }
        
        // Reset game state
        this.snake = [
            { x: 5, y: 10 },
            { x: 4, y: 10 },
            { x: 3, y: 10 }
        ];
        this.direction = 'right';
        this.nextDirection = 'right';
        this.gameRunning = false;
        this.gamePaused = false;
        this.gameOver = false;
        this.score = 0;
        this.speed = this.baseSpeed;
        this.foodCount = 0;
        
        // Update UI
        this.scoreElement.textContent = this.score;
        this.speedElement.textContent = this.getSpeedLabel();
        this.startButton.disabled = false;
        this.pauseButton.disabled = true;
        this.pauseButton.innerHTML = '<i class="fas fa-pause"></i> Pause';
        
        // Generate first food
        this.generateFood();
        
        // Draw initial state
        this.draw();
        
        // Show start overlay
        if (!this.gamePaused) {
            this.showOverlay('Ready to Play?', 'Click Start Game to begin your snake adventure!', 'Start Game');
        }
    }
    
    changeSpeed(amount) {
        const newSpeed = this.speed + amount;
        
        // Limit speed range
        if (newSpeed >= 50 && newSpeed <= 300) {
            this.speed = newSpeed;
            this.speedElement.textContent = this.getSpeedLabel();
            
            // Update game loop if running
            if (this.gameRunning && !this.gamePaused) {
                clearInterval(this.gameLoop);
                this.gameLoop = setInterval(() => this.update(), this.speed);
            }
        }
    }
    
    getSpeedLabel() {
        if (this.speed <= 70) return 'Extreme';
        if (this.speed <= 100) return 'Very Fast';
        if (this.speed <= 130) return 'Fast';
        if (this.speed <= 170) return 'Normal';
        if (this.speed <= 210) return 'Slow';
        return 'Very Slow';
    }
    
    changeDirection(newDirection) {
        // Prevent reversing into itself
        if (
            (newDirection === 'up' && this.direction === 'down') ||
            (newDirection === 'down' && this.direction === 'up') ||
            (newDirection === 'left' && this.direction === 'right') ||
            (newDirection === 'right' && this.direction === 'left')
        ) {
            return;
        }
        
        this.nextDirection = newDirection;
    }
    
    handleKeyPress(e) {
        if (!this.gameRunning || this.gamePaused) return;
        
        switch(e.key) {
            case 'ArrowUp':
            case 'w':
            case 'W':
                e.preventDefault();
                this.changeDirection('up');
                break;
            case 'ArrowDown':
            case 's':
            case 'S':
                e.preventDefault();
                this.changeDirection('down');
                break;
            case 'ArrowLeft':
            case 'a':
            case 'A':
                e.preventDefault();
                this.changeDirection('left');
                break;
            case 'ArrowRight':
            case 'd':
            case 'D':
                e.preventDefault();
                this.changeDirection('right');
                break;
            case ' ':
                e.preventDefault();
                this.togglePause();
                break;
            case 'Escape':
                if (this.gameRunning) {
                    this.resetGame();
                }
                break;
        }
    }
    
    update() {
        if (!this.gameRunning || this.gamePaused || this.gameOver) return;
        
        // Update direction
        this.direction = this.nextDirection;
        
        // Calculate new head position
        const head = { ...this.snake[0] };
        
        switch(this.direction) {
            case 'up':
                head.y -= 1;
                break;
            case 'down':
                head.y += 1;
                break;
            case 'left':
                head.x -= 1;
                break;
            case 'right':
                head.x += 1;
                break;
        }
        
        // Check collision with walls
        if (
            head.x < 0 || head.x >= this.gridWidth ||
            head.y < 0 || head.y >= this.gridHeight
        ) {
            this.gameOver = true;
            this.endGame();
            return;
        }
        
        // Check collision with self
        for (let segment of this.snake) {
            if (head.x === segment.x && head.y === segment.y) {
                this.gameOver = true;
                this.endGame();
                return;
            }
        }
        
        // Add new head to snake
        this.snake.unshift(head);
        
        // Check if food eaten
        if (head.x === this.food.x && head.y === this.food.y) {
            // Increase score
            this.score += 10;
            this.scoreElement.textContent = this.score;
            
            // Update high score if needed
            if (this.score > this.highScore) {
                this.highScore = this.score;
                this.highScoreElement.textContent = this.highScore;
                localStorage.setItem('snakeHighScore', this.highScore);
            }
            
            // Increase food count and adjust speed
            this.foodCount++;
            if (this.foodCount % 5 === 0 && this.speed > 50) {
                this.speed -= 5;
                this.speedElement.textContent = this.getSpeedLabel();
                
                // Update game loop with new speed
                clearInterval(this.gameLoop);
                this.gameLoop = setInterval(() => this.update(), this.speed);
            }
            
            // Generate new food
            this.generateFood();
        } else {
            // Remove tail if no food eaten
            this.snake.pop();
        }
        
        // Draw updated game state
        this.draw();
    }
    
    generateFood() {
        let foodOnSnake;
        
        do {
            foodOnSnake = false;
            this.food.x = Math.floor(Math.random() * this.gridWidth);
            this.food.y = Math.floor(Math.random() * this.gridHeight);
            
            // Check if food is on snake
            for (let segment of this.snake) {
                if (this.food.x === segment.x && this.food.y === segment.y) {
                    foodOnSnake = true;
                    break;
                }
            }
        } while (foodOnSnake);
    }
    
    draw() {
        // Clear canvas
        this.ctx.fillStyle = '#111';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Draw grid (subtle)
        this.ctx.strokeStyle = '#222';
        this.ctx.lineWidth = 0.5;
        
        for (let x = 0; x < this.canvas.width; x += this.gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.canvas.height);
            this.ctx.stroke();
        }
        
        for (let y = 0; y < this.canvas.height; y += this.gridSize) {
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.canvas.width, y);
            this.ctx.stroke();
        }
        
        // Draw snake
        for (let i = 0; i < this.snake.length; i++) {
            const segment = this.snake[i];
            
            // Snake head
            if (i === 0) {
                this.ctx.fillStyle = '#2ecc71'; // Green head
                this.ctx.fillRect(
                    segment.x * this.gridSize,
                    segment.y * this.gridSize,
                    this.gridSize,
                    this.gridSize
                );
                
                // Draw eyes
                this.ctx.fillStyle = '#000';
                const eyeSize = this.gridSize / 5;
                
                // Eye positions based on direction
                let eye1X, eye1Y, eye2X, eye2Y;
                
                switch(this.direction) {
                    case 'right':
                        eye1X = segment.x * this.gridSize + this.gridSize - eyeSize * 2;
                        eye1Y = segment.y * this.gridSize + eyeSize * 2;
                        eye2X = segment.x * this.gridSize + this.gridSize - eyeSize * 2;
                        eye2Y = segment.y * this.gridSize + this.gridSize - eyeSize * 3;
                        break;
                    case 'left':
                        eye1X = segment.x * this.gridSize + eyeSize;
                        eye1Y = segment.y * this.gridSize + eyeSize * 2;
                        eye2X = segment.x * this.gridSize + eyeSize;
                        eye2Y = segment.y * this.gridSize + this.gridSize - eyeSize * 3;
                        break;
                    case 'up':
                        eye1X = segment.x * this.gridSize + eyeSize * 2;
                        eye1Y = segment.y * this.gridSize + eyeSize;
                        eye2X = segment.x * this.gridSize + this.gridSize - eyeSize * 3;
                        eye2Y = segment.y * this.gridSize + eyeSize;
                        break;
                    case 'down':
                        eye1X = segment.x * this.gridSize + eyeSize * 2;
                        eye1Y = segment.y * this.gridSize + this.gridSize - eyeSize * 2;
                        eye2X = segment.x * this.gridSize + this.gridSize - eyeSize * 3;
                        eye2Y = segment.y * this.gridSize + this.gridSize - eyeSize * 2;
                        break;
                }
                
                this.ctx.fillRect(eye1X, eye1Y, eyeSize, eyeSize);
                this.ctx.fillRect(eye2X, eye2Y, eyeSize, eyeSize);
            } 
            // Snake body
            else {
                // Gradient from head to tail
                const colorValue = Math.max(100, 255 - i * 15);
                this.ctx.fillStyle = `rgb(46, ${colorValue}, 113)`;
                
                this.ctx.fillRect(
                    segment.x * this.gridSize,
                    segment.y * this.gridSize,
                    this.gridSize,
                    this.gridSize
                );
                
                // Body segments with rounded corners
                this.ctx.fillStyle = `rgba(39, 174, 96, 0.8)`;
                this.ctx.fillRect(
                    segment.x * this.gridSize + 2,
                    segment.y * this.gridSize + 2,
                    this.gridSize - 4,
                    this.gridSize - 4
                );
            }
        }
        
        // Draw food
        this.ctx.fillStyle = '#e74c3c';
        this.ctx.beginPath();
        this.ctx.arc(
            this.food.x * this.gridSize + this.gridSize / 2,
            this.food.y * this.gridSize + this.gridSize / 2,
            this.gridSize / 2 - 2,
            0,
            Math.PI * 2
        );
        this.ctx.fill();
        
        // Add shine effect to food
        this.ctx.fillStyle = '#ff7979';
        this.ctx.beginPath();
        this.ctx.arc(
            this.food.x * this.gridSize + this.gridSize / 3,
            this.food.y * this.gridSize + this.gridSize / 3,
            this.gridSize / 6,
            0,
            Math.PI * 2
        );
        this.ctx.fill();
    }
    
    endGame() {
        this.gameRunning = false;
        clearInterval(this.gameLoop);
        
        // Update buttons
        this.startButton.disabled = false;
        this.pauseButton.disabled = true;
        
        // Show game over overlay
        this.showOverlay(
            'Game Over!',
            `Your final score: ${this.score}<br>High Score: ${this.highScore}<br>Food eaten: ${this.foodCount}`,
            'Play Again'
        );
    }
    
    showOverlay(title, text, buttonText) {
        this.overlayTitle.textContent = title;
        this.overlayText.innerHTML = text;
        this.overlayAction.innerHTML = `<i class="fas fa-play"></i> ${buttonText}`;
        this.gameOverlay.style.display = 'flex';
    }
    
    hideOverlay() {
        this.gameOverlay.style.display = 'none';
    }
}

// Initialize game when page loads
window.addEventListener('load', () => {
    const game = new SnakeGame();
});