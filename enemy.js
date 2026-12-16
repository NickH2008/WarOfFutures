class Enemy {
    constructor(enemyCurrency = 300) {
        this.enemyCurrency = enemyCurrency;
        this.spawnQueue = [];
        this.maxQueueSize = 5;
        this.spawnProgress = 0;
        this.spawnRate = 1500; // time in milliseconds to spawn a unit
    }

    earnCurrency(amount) {
        this.enemyCurrency += amount;
        console.log(`Enemy earned ${amount} currency. Total: ${this.enemyCurrency}`);
    }

    addToSpawnQueue(unitType) {
        if (this.spawnQueue.length < this.maxQueueSize) {
            const color = unitType === 'soldier' ? 'blue' : unitType === 'ranger' ? 'green' : 'purple';
            this.spawnQueue.push({ type: unitType, color: color });
        } else {
            console.log('Enemy spawn queue is full');
        }
    }

    updateSpawnQueue(deltaTime) {
        if (this.spawnQueue.length > 0) {
            const unitType = this.spawnQueue[0].type;
            const unitSpawnRate = unitCosts[unitType].spawnRate;
            if (game.isUnitAtEnemySpawnLocation(game.enemyEntities)) {
                this.spawnProgress = Math.min(this.spawnProgress + deltaTime, unitSpawnRate);
                return;
            }
            this.spawnProgress += deltaTime;
            if (this.spawnProgress >= unitSpawnRate) {
                const unit = this.spawnQueue.shift();
                this.spawnProgress = 0;
                this.spawnUnit(unit.type);
            }
        }
    }

    clearQueue(){
        this.spawnQueue = [];
        this.spawnProgress = 0;
    }

    spawnUnit(unitType) {
        const stats = spriteInfo.units[unitType].stats; // Get the stats from the current era's sprite information
        new EnemyUnit(
            stats.xEnemy, 
            stats.y,
            stats.width, 
            stats.height, 
            stats.maxHealth, 
            stats.speed, 
            stats.attackDamage, 
            stats.range, 
            context, 
            stats.timeBetweenAttacks, 
            stats.unitType
        );
    }

    randomSpawn() {
        const unitTypes = ['soldier', 'ranger', 'tank'];
        const randomUnit = unitTypes[Math.floor(Math.random() * unitTypes.length)];
        if (this.enemyCurrency >= unitCosts[randomUnit].cost) {
            this.enemyCurrency -= unitCosts[randomUnit].cost;
            this.addToSpawnQueue(randomUnit);
        }
    }
}