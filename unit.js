class Unit {
    timeSinceLastAttack = 0;
    spaceBetweenUnits = 70;

    constructor(x, y, width, height, maxHealth, speed, damage, range, ctx, timeBetweenAttacks, unitType) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.speed = speed;
        this.movementSpeed = speed;
        this.damage = damage;
        this.timeBetweenAttacks = timeBetweenAttacks || 5000;
        this.range = range;
        this.ctx = ctx;
        this.maxHealth = maxHealth;
        this.health = maxHealth;
        this.unitType = unitType;

        this.state = "idle";
        this.currentFrame = 0;
        this.frameTime = 0;
        this.isFlipped = false;
    }

    updateSprite() {
        const sprite = spriteInfo['units'][this.unitType]['states'][this.state];  // Get the sprite for the current state
        if (sprite == this.sprite || sprite == undefined)
            return;

        this.sprite = sprite;
        this.currentFrame = 0;
    }

    update(deltaTime) {
        this.timeSinceLastAttack += deltaTime;
        this.frameTime += deltaTime / 1000;  // Convert deltaTime to seconds
        this.draw();

        if (this.health > 0) {
            this.drawHealthBar();
        }

        this.updateSprite();

        if (this.frameTime < 1 / this.sprite.frameRate)  // Check if it's time to change frame
            return;

        this.currentFrame = (this.currentFrame + 1) % this.sprite.frameCount; // Loop through frames
        this.frameTime = 0;
    }

    drawHealthBar() {
        const healthBarWidth = 100;
        const healthBarHeight = 10;
        const healthBarX = this.x + (this.width / 2) - (healthBarWidth / 2);
        const healthBarY = this.y - 20;

        this.ctx.fillStyle = 'red';
        this.ctx.fillRect(healthBarX, healthBarY, healthBarWidth, healthBarHeight);

        const currentHealthWidth = (this.health / this.maxHealth) * healthBarWidth;
        this.ctx.fillStyle = 'green';
        this.ctx.fillRect(healthBarX, healthBarY, currentHealthWidth, healthBarHeight);

        this.ctx.fillStyle = 'white';
        this.ctx.font = '12px Arial';
        this.ctx.fillText(`${this.health}/${this.maxHealth}`, healthBarX + (healthBarWidth / 2) - 30, healthBarY);
    }

    draw() {
        const sprite = this.sprite;
        if (!sprite) {
            return;
        }

        const frameWidth = sprite.image.width / sprite.frameCount;
        this.ctx.save();

        const scale = this.isFlipped ? -1 : 1;
        const spriteX = this.isFlipped ? -this.x - this.width : this.x;

        this.ctx.scale(scale, 1);
        this.ctx.drawImage(sprite.image, this.currentFrame * frameWidth, 0, frameWidth, sprite.image.height, spriteX, this.y, this.width, this.height);
        this.ctx.restore();
    }

    isColliding(newX, unit) {
        return (
            newX > unit.x - this.spaceBetweenUnits &&
            newX < unit.x + this.spaceBetweenUnits
        );
    }

    takeDamage(amount) {
        this.health -= amount;
        if (this.health <= 0) {
            this.die();
        }
    }

    die() {
        if (this instanceof PlayerUnit) {
            game.gold += unitCosts[this.unitType].drop;
            console.log(`Player earned ${unitCosts[this.unitType].drop} gold. Total: ${game.gold}`);
        }
    }

    getNearEnemy() {
        const enemyList = this.isFlipped ? game.playerEntities : game.enemyEntities;
        for (let i = 0; i < enemyList.length; i++) {
            const enemy = enemyList[i];
            const distance = Math.abs(this.x - enemy.x);

            if (distance <= this.range) {
                return enemy;
            }
        }
        return null;
    }

    attack(enemy) {
        enemy.takeDamage(this.damage);
        this.timeSinceLastAttack = 0;
    }

    pop() {
        this.isAlive = false;
    }
}

class AttackingUnit extends Unit {
    move(deltaTime) {
        if (this instanceof Base)
            return;
        const movement = this.speed * (deltaTime / 1000) * (this.isFlipped ? -1 : 1);
        const newX = this.x + movement;

        const unitsInFront = this.isFlipped ? game.enemyEntities : game.playerEntities;
        for (let i = 0; i < unitsInFront.length; i++) {
            const unit = unitsInFront[i];
            if (unit.unitType !== "base" && unit !== this && this.isColliding(newX, unit)) {
                return false;
            }
        }

        this.x = newX;
        return true;
    }

    update(deltaTime) {
        super.update(deltaTime);
        const nearEnemy = this.getNearEnemy();

        this.speed = this.movementSpeed;
        this.state = "idle";

        if (nearEnemy) {
            this.speed = 0;
            if (this.timeSinceLastAttack >= this.timeBetweenAttacks) {
                this.attack(nearEnemy);
            }
            this.state = "attack";
        } else if (this.move(deltaTime)) {
            this.state = "walk";
        }
    }
}

class PlayerUnit extends AttackingUnit {
    constructor(x, y, width, height, maxHealth, speed, damage, range, ctx, timeBetweenAttacks, unitType) {
        super(x, y, width, height, maxHealth, speed, damage, range, ctx, timeBetweenAttacks, unitType);
        game.playerEntities.push(this);
    }

    die() {
        const index = game.playerEntities.indexOf(this);
        game.playerEntities.splice(index, 1);
    }
}

class EnemyUnit extends AttackingUnit {
    constructor(x, y, width, height, maxHealth, speed, damage, range, ctx, timeBetweenAttacks, unitType) {
        super(x, y, width, height, maxHealth, speed, damage, range, ctx, timeBetweenAttacks, unitType);
        this.isFlipped = true;
        game.enemyEntities.push(this);
    }

    die() {
        const index = game.enemyEntities.indexOf(this);
        game.enemyEntities.splice(index, 1);
        game.gold += unitCosts[this.unitType].drop;
        console.log(`Player earned ${unitCosts[this.unitType].drop} gold. Total: ${game.gold}`);
    }
}

class Base extends Unit {
    constructor(x, y, width, height, ctx, unitType) {
        const stats = spriteInfo.units[unitType].stats;
        super(x, y, width, height, stats.maxHealth, 0, 0, 0, ctx, 0, unitType);
    }
}

class PlayerBase extends Base {
    constructor(x, y, width, height, ctx) {
        super(x, y, width, height, ctx, 'base');
        game.playerBase = this;
        game.playerEntities.push(this);
    }

    die() {
        super.die();
        game.playerBase.pop(this);
    }
}

class EnemyBase extends Base {
    constructor(x, y, width, height, ctx) {
        super(x, y, width, height, ctx, 'base');
        this.isFlipped = true;
        game.enemyBase = this;
        this.unitType = 'base';
        game.enemyEntities.push(this);
    }

    die() {
        super.die();
        const index = game.enemyEntities.indexOf(this);
        if (index > -1) {
            game.enemyEntities.splice(index, 1);
        }
    }
}