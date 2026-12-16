class Game {
    lastTime = 0; // Time since the last frame in milliseconds
    timeSinceLastReceivedGold = 0; // Last time gold was received
    goldInterval = 4000; // Time interval between receiving gold in milliseconds
    gold = 175; // Initial currency
    spawnQueue = []; // Queue for spawning units
    maxQueueSize = 5; // Maximum size of the spawn queue
    spawnProgress = 0; // Progress towards spawning a unit
    spawnRate = 1000; // Time in milliseconds to spawn a unit
    gameOver = false; // Game over flag
    enemy = new Enemy(); // Enemy instance
    enemyGoldInterval = 4500; // Time interval between enemy receiving gold in milliseconds
    timeSinceLastEnemyGold = 0; // Last time enemy received gold
    startTime = 0; // Add startTime property

    constructor() {
        this.playerEntities = [];
        this.enemyEntities = []; 
        this.canvas = document.getElementById('game');
        this.context = this.canvas.getContext('2d');

        // Bind the loop method to ensure this always refers to the Game instance
        this.loop = this.loop.bind(this); // Bind the game loop method
        this.startTime = Date.now(); // Initialize startTime when the game starts
    }

    drawPlayerCurrency() {
        this.context.fillStyle = 'white'; // Set the color of the currency text
        this.context.font = '20px Arial'; // Set the font size and family of the currency text
        this.context.fillText(`Gold: ${this.gold}`, 10, 30); // Draw the currency text on the screen
    }

    drawSpawnQueue() {
        const queueX = 10; // X position of the spawn queue
        const queueY = 50; // Y position of the spawn queue
        const boxSize = 50; // Size of each box in the spawn queue
        const gap = 15; // Gap between boxes in the spawn queue

        for (let i = 0; i < this.maxQueueSize; i++) { // Loop through the spawn queue
            this.context.fillStyle = this.spawnQueue[i] ? this.spawnQueue[i].color : 'gray'; // Set the color of the box
            this.context.fillRect(queueX + i * (boxSize + gap), queueY, boxSize, boxSize); // Draw the box
        }

        this.context.fillStyle = 'white'; // Set the color of the progress bar background
        this.context.fillRect(queueX, queueY + boxSize + 5, (boxSize + gap) * this.maxQueueSize, 10); // Draw the progress bar background
        this.context.fillStyle = 'green'; // Set the color of the progress bar
        const unitType = this.spawnQueue[0] ? this.spawnQueue[0].type : null; // Get the type of the first unit in the queue
        const unitSpawnRate = unitType ? unitCosts[unitType].spawnRate : 1; // Get the spawn rate of the first unit in the queue
        const progressWidth = Math.min((this.spawnProgress / unitSpawnRate) * (boxSize + gap) * this.maxQueueSize, (boxSize + gap) * this.maxQueueSize); // Calculate the width of the progress bar
        this.context.fillRect(queueX, queueY + boxSize + 5, progressWidth, 10); // Draw the progress bar
    }

    drawEnemySpawnQueue() {
        const queueX = this.canvas.width - 350; // X position of the enemy spawn queue
        const queueY = 50; // Y position of the enemy spawn queue
        const boxSize = 50; // Size of each box in the enemy spawn queue
        const gap = 15; // Gap between boxes in the enemy spawn queue

        for (let i = 0; i < this.enemy.maxQueueSize; i++) { // Loop through the enemy spawn queue
            this.context.fillStyle = this.enemy.spawnQueue[i] ? this.enemy.spawnQueue[i].color : 'gray'; // Set the color of the box
            this.context.fillRect(queueX + i * (boxSize + gap), queueY, boxSize, boxSize); // Draw the box
        }

        this.context.fillStyle = 'white'; // Set the color of the progress bar background
        this.context.fillRect(queueX, queueY + boxSize + 5, (boxSize + gap) * this.enemy.maxQueueSize, 10); // Draw the progress bar background
        this.context.fillStyle = 'green'; // Set the color of the progress bar
        const unitType = this.enemy.spawnQueue[0] ? this.enemy.spawnQueue[0].type : null; // Get the type of the first unit in the enemy queue
        const unitSpawnRate = unitType ? unitCosts[unitType].spawnRate : 1; // Get the spawn rate of the first unit in the enemy queue
        const progressWidth = Math.min((this.enemy.spawnProgress / unitSpawnRate) * (boxSize + gap) * this.enemy.maxQueueSize, (boxSize + gap) * this.enemy.maxQueueSize); // Calculate the width of the progress bar
        this.context.fillRect(queueX, queueY + boxSize + 5, progressWidth, 10); // Draw the progress bar
    }

    clearSpawnQueue() {
        this.enemy.clearQueue(); // Clear the enemy spawn queue
        this.spawnQueue = []; // Clear the player spawn queue
        this.spawnProgress = 0; // Reset the spawn progress
    }

    updateSpawnQueue(deltaTime) {
        if (this.spawnQueue.length > 0) { // Check if there are units in the spawn queue
            const unitType = this.spawnQueue[0].type; // Get the type of the first unit in the queue
            const unitSpawnRate = unitCosts[unitType].spawnRate; // Get the spawn rate of the first unit in the queue
            if (this.isUnitAtSpawnLocation(this.playerEntities)) { // Check if a unit is at the spawn location
                this.spawnProgress = Math.min(this.spawnProgress + deltaTime, unitSpawnRate); // Update the spawn progress
                return; // Exit the function
            }
            this.spawnProgress += deltaTime; // Update the spawn progress
            if (this.spawnProgress >= unitSpawnRate) { // Check if the spawn progress is complete
                const unit = this.spawnQueue.shift(); // Remove the first unit from the queue
                this.spawnProgress = 0; // Reset the spawn progress
                this.spawnUnit(unit.type); // Spawn the unit
            }
        }
    }

    isUnitAtSpawnLocation(units) {
        const spawnArea = { x: 90, y: 850, width: 110, height: 150 }; // Define the spawn area
        return units.some(unit => // Check if any unit is at the spawn location
            unit.unitType !== 'base' && // Ensure the base is not checked here
            unit.x < spawnArea.x + spawnArea.width && // Check if the unit is within the spawn area
            unit.x + unit.width > spawnArea.x && // Check if the unit is within the spawn area
            unit.y < spawnArea.y + spawnArea.height && // Check if the unit is within the spawn area
            unit.y + unit.height > spawnArea.y // Check if the unit is within the spawn area
        );
    }

    isUnitAtEnemySpawnLocation(units) {
        const spawnArea = { x: 1700, y: 850, width: 110, height: 150 }; // Define the enemy spawn area
        return units.some(unit => // Check if any unit is at the enemy spawn location
            unit.unitType !== 'base' && // Ensure the base is not checked here
            unit.x < spawnArea.x + spawnArea.width && // Check if the unit is within the spawn area
            unit.x + unit.width > spawnArea.x && // Check if the unit is within the spawn area
            unit.y < spawnArea.y + spawnArea.height && // Check if the unit is within the spawn area
            unit.y + unit.height > spawnArea.y // Check if the unit is within the spawn area
        );
    }

    spawnUnit(unitType) {
        if (this.isUnitAtSpawnLocation(this.playerEntities)) { // Check if a unit is at the spawn location
            return; // Exit the function
        }
        const stats = spriteInfo.units[unitType].stats; // Get the stats from the current era's sprite information
        new PlayerUnit(
            stats.xFriendly,
            stats.y,  // Y-position (possibly different from default stats)
            stats.width,
            stats.height,
            stats.maxHealth,
            stats.speed,
            stats.attackDamage,
            stats.range,
            this.context, // Ensure context is passed correctly
            stats.timeBetweenAttacks,
            stats.unitType
        );
    }

    addToSpawnQueue(unitType) {
        if (this.spawnQueue.length < this.maxQueueSize) { // Check if the spawn queue is not full
            const color = unitType === 'soldier' ? 'blue' : unitType === 'ranger' ? 'green' : 'purple'; // Set the color based on the unit type
            this.spawnQueue.push({ type: unitType, color: color }); // Add the unit to the spawn queue
        } else {
            console.log('Spawn queue is full'); // Log a message if the spawn queue is full
        }
    }

    updateGold(deltaTime) {
        this.timeSinceLastReceivedGold += deltaTime; // Update the time since last received gold
        if (this.timeSinceLastReceivedGold >= this.goldInterval) { // Check if it's time to receive gold
            this.gold += 20; // Add gold to the player's total
            this.timeSinceLastReceivedGold = 0; // Reset the time since last received gold
            console.log(`Gold earned. Total: ${this.gold}`); // Log the total gold
        }

        this.timeSinceLastEnemyGold += deltaTime; // Update the time since last enemy received gold
        if (this.timeSinceLastEnemyGold >= this.enemyGoldInterval) { // Check if it's time for the enemy to receive gold
            this.enemy.earnCurrency(20); // Add currency to the enemy's total
            this.timeSinceLastEnemyGold = 0; // Reset the time since last enemy received gold
            this.enemy.randomSpawn(); // Randomly spawn an enemy unit
        }
    }

    loop(currentTime) {
        if (this.gameOver) return; // Exit the function if the game is over

        const deltaTime = currentTime - this.lastTime; // Calculate the time since the last frame in milliseconds
        this.lastTime = currentTime; // Update the last time

        this.updateGold(deltaTime); // Update the gold

        this.context.clearRect(0, 0, this.canvas.width, this.canvas.height); // Clear the canvas
        background.src = spriteInfo.backgroundImage; // Use the correct background image from spriteInfo
        this.context.drawImage(background, 0, 0, this.canvas.width, this.canvas.height); // Draw the background

        // Update all player entities
        this.playerEntities.forEach(unit => {
            unit.update(deltaTime); // Update each player unit
        });

        // Update all enemy entities
        this.enemyEntities.forEach(unit => {
            unit.update(deltaTime); // Update each enemy unit
        });

        this.drawPlayerCurrency(); // Draw the player's currency
        this.updateSpawnQueue(deltaTime); // Update the spawn queue
        this.drawSpawnQueue(); // Draw the spawn queue

        this.enemy.updateSpawnQueue(deltaTime); // Update the enemy spawn queue
        this.drawEnemySpawnQueue(); // Draw the enemy spawn queue

        // Check if enemy base is destroyed
        if (enemyBase.health <= 0) { // Check if the enemy base's health is zero or less
            if (enemyBase.era === 2) { // Check if the enemy base is in the undead era
                alert("Congratulations");
                location.reload();
                return; // Exit the function
            }
            this.gameOver = true; // Set the game over flag
            requestNextLevel();
            return; // Exit the function
        }

        if (playerBase.health <= 0) { // Check if the player base's health is zero or less
            this.gameOver = true; // Set the game over flag
            alert("u noob kekw");
            window.location.reload();

            return; // Exit the function
        }

        requestAnimationFrame(this.loop); // Request the next animation frame
    }

    requestNextLevel() {
        if (currentLevel === 2) {
            alert("Congratulations");
            location.reload();
            return; // Do not proceed if in era 2
        }

        const endTime = Date.now();
        const timeTaken = (endTime - this.startTime) / 1000;
        setCookie('level1Time', timeTaken, 7);

        // Reset game state for the next level
        this.enemyEntities = [];
        this.playerEntities = [];
        this.clearSpawnQueue();
        this.gold = 175;
        this.timeSinceLastReceivedGold = 0;
        this.timeSinceLastEnemyGold = 0;
        this.gameOver = false;

        // Increment level and switch sprites
        currentLevel++;
        if (currentLevel >= futures.length) {
            currentLevel = futures.length - 1;
        }
        if (currentLevel === 0) {
            spriteInfo = switchToFuture(futures[currentLevel]);
        } else if (currentLevel === 1) {
            spriteInfo = switchToSamurai(futures[currentLevel]);
        } else if (currentLevel === 2) {
            spriteInfo = switchToUndead(futures[currentLevel]);
        }

        // Recreate bases
        playerBase = new PlayerBase(15, 840, 200, 200, this.context);
        enemyBase = new EnemyBase(1700, 840, 200, 200, this.context);

        // Recreate unit buttons
        createUnitButtons();

        // Restart the game loop
        requestAnimationFrame(this.loop.bind(this));
    }
}

function requestNextLevel() {
    document.getElementById('nextEraButton').style.display = 'block';
}

function checkGameState() {
    if (enemyBase.era === 2) {
        alert("Congrats bro :P");
        location.reload();
    }
}