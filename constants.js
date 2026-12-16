const FutureSprites = { 
    // Background image source
    backgroundImage: './assets/images/future_Background.png',
    
    units: {
        soldier: {
            stats: {
                xFriendly: 90,
                xEnemy: 1700,
                y: 850,
                width: 150,
                height: 150,
                maxHealth: 100,
                speed: 85,
                attackDamage: 15,
                range: 40,
                timeBetweenAttacks: 930,
                unitType: 'soldier'
            },
            states: {
                attack: { image: new Image(), frameCount: 4, frameRate: 5, imgSrc: './assets/sprites/Future_sprites/soldier/Attack_1.png'}, 
                walk: { image: new Image(), frameCount: 8, frameRate: 10, imgSrc: './assets/sprites/Future_sprites/soldier/Walk.png' }, 
                idle: { image: new Image(), frameCount: 5, frameRate: 10, imgSrc: './assets/sprites/Future_sprites/soldier/Idle.png' }
            }
        },
        ranger: {
            stats: {
                xFriendly: 90,
                xEnemy: 1700,
                y: 850,
                width: 150,
                height: 150,
                maxHealth: 60,
                speed: 85,
                attackDamage: 65,
                range: 125,
                timeBetweenAttacks: 1300,
                unitType: 'ranger'
            },
            states: {
                attack: { image: new Image(), frameCount: 11, frameRate: 10, imgSrc: './assets/sprites/Future_sprites/ranger/Shot_1.png' }, 
                walk: { image: new Image(), frameCount: 6, frameRate: 10, imgSrc: './assets/sprites/Future_sprites/ranger/Walk.png' }, 
                idle: { image: new Image(), frameCount: 6, frameRate: 10, imgSrc: './assets/sprites/Future_sprites/ranger/Idle.png' }
            }
        },
        tank: {
            stats: {
                xFriendly: 90,
                xEnemy: 1700,
                y: 850,
                width: 150,
                height: 150,
                maxHealth: 250,
                speed: 85,
                attackDamage: 40,
                range: 45,
                timeBetweenAttacks: 1800,
                unitType: 'tank'
            },
            states: {
                attack: { image: new Image(), frameCount: 4, frameRate: 3, imgSrc: './assets/sprites/Future_sprites/tank/Attack_1.png' }, 
                walk: { image: new Image(), frameCount: 8, frameRate: 10, imgSrc: './assets/sprites/Future_sprites/tank/Walk.png' }, 
                idle: { image: new Image(), frameCount: 5, frameRate: 10, imgSrc: './assets/sprites/Future_sprites/tank/Idle.png' }
            }
        },
        base: { 
            stats: {
                x: 0,
                y: 0,
                width: 300,
                height: 300,
                maxHealth: 1000,
                unitType: 'base'
            },
            states: {
                idle: { image: new Image(), frameCount: 1, frameRate: 1, imgSrc: './assets/sprites/Future_sprites/future_Base.png' }
            }
        }
    }
};

var FUTURE_ICONS = {
    soldier: './assets/images/soldier_Icon.png',
    ranger: './assets/images/ranger_Icon.png',
    tank: './assets/images/tank_Icon.png'
};

const SamuraiSprites = { 
    // Background image source
    backgroundImage: './assets/images/samurai_Background.png', 

    units: {
        soldier: { 
            stats: {
                xFriendly: 90,
                y: 850,
                xEnemy: 1700,
                width: 150,
                height: 150,
                maxHealth: 150,
                speed: 85,
                attackDamage: 30,
                range: 50,
                timeBetweenAttacks: 1000,
                unitType: 'soldier'
            },
            states: {
                attack: { image: new Image(), frameCount: 5, frameRate: 5, imgSrc: './assets/sprites/Samurai_sprites/Samurai_Soldier/Attack_2.png' },
                walk: { image: new Image(), frameCount: 9, frameRate: 10, imgSrc: './assets/sprites/Samurai_sprites/Samurai_Soldier/Walk.png' }, 
                idle: { image: new Image(), frameCount: 6, frameRate: 10, imgSrc: './assets/sprites/Samurai_sprites/Samurai_Soldier/Idle.png' }
            }
        },
        ranger: { 
            stats: {
                xFriendly: 90,
                xEnemy: 1700,
                y: 850,
                width: 150,
                height: 150,
                maxHealth: 90,
                speed: 85,
                attackDamage: 65,
                range: 225,
                timeBetweenAttacks: 1900,
                unitType: 'ranger'
            },
            states: {
                attack: { image: new Image(), frameCount: 14, frameRate: 6, imgSrc: './assets/sprites/Samurai_sprites/Samurai_Ranger/Shot.png' }, 
                walk: { image: new Image(), frameCount: 8, frameRate: 10, imgSrc: './assets/sprites/Samurai_sprites/Samurai_Ranger/Walk.png' }, 
                idle: { image: new Image(), frameCount: 9, frameRate: 10, imgSrc: './assets/sprites/Samurai_sprites/Samurai_Ranger/Idle.png' } 
            }
        },
        tank: { 
            stats: {
                xFriendly: 90,
                xEnemy: 1700,
                y: 850,
                width: 150,
                height: 150,
                maxHealth: 400,
                speed: 85,
                attackDamage: 30,
                range: 55,
                timeBetweenAttacks: 1900,
                unitType: 'tank'
            },
            states: {
                attack: { image: new Image(), frameCount: 4, frameRate: 4, imgSrc: './assets/sprites/Samurai_sprites/Samurai_Tank/Attack_3.png' }, 
                walk: { image: new Image(), frameCount: 9, frameRate: 8, imgSrc: './assets/sprites/Samurai_sprites/Samurai_Tank/Walk.png' }, 
                idle: { image: new Image(), frameCount: 5, frameRate: 10, imgSrc: './assets/sprites/Samurai_sprites/Samurai_Tank/Idle.png' } 
            }
        },
        base: { 
            stats: {
                x: 0,
                y: 0,
                width: 300,
                height: 300,
                maxHealth: 2500,
                unitType: 'base'
            },
            states: {
                idle: { image: new Image(), frameCount: 1, frameRate: 1, imgSrc: './assets/sprites/Samurai_sprites/samurai_base.png' } 
            }
        }
    }
};

var SAMURAI_ICONS = {
    soldier: './assets/images/samurai_soldier_icon.png',
    ranger: './assets/images/samurai_ranger_icon.png',
    tank: './assets/images/samurai_tank_icon.png'
};

const UndeadSprites = { 
    // Background image source
    backgroundImage: './assets/images/undead_Background.png',

    units: {
        soldier: {
            stats: {
                xFriendly: 90,
                xEnemy: 1700,
                y: 850,
                width: 150,
                height: 150,
                maxHealth: 300,
                speed: 85,
                attackDamage: 55,
                range: 40,
                timeBetweenAttacks: 930,
                unitType: 'soldier'
            },
            states: {
                attack: { image: new Image(), frameCount: 4, frameRate: 5, imgSrc: './assets/sprites/Undead_sprites/Skeleton_Soldier/Attack_1.png' },
                walk: { image: new Image(), frameCount: 7, frameRate: 10, imgSrc: './assets/sprites/Undead_sprites/Skeleton_Soldier/Walk.png' }, 
                idle: { image: new Image(), frameCount: 7, frameRate: 10, imgSrc: './assets/sprites/Undead_sprites/Skeleton_Soldier/Idle.png' }
            }
        }, 
        ranger: { 
            stats: {
                xFriendly: 90,
                xEnemy: 1700,
                y: 850,
                width: 150,
                height: 150,
                maxHealth: 120,
                speed: 85,
                attackDamage: 75,
                range: 125,
                timeBetweenAttacks: 1300,
                unitType: 'ranger'
            },
            states: {
                attack: { image: new Image(), frameCount: 15, frameRate: 10, imgSrc: './assets/sprites/Undead_sprites/Skeleton_Ranger/Shot_1.png' }, 
                walk: { image: new Image(), frameCount: 8, frameRate: 10, imgSrc: './assets/sprites/Undead_sprites/Skeleton_Ranger/Walk.png' }, 
                idle: { image: new Image(), frameCount: 7, frameRate: 10, imgSrc: './assets/sprites/Undead_sprites/Skeleton_Ranger/Idle.png' } 
            }
        },
        tank: { 
            stats: {
                xFriendly: 90,
                xEnemy: 1700,
                y: 850,
                width: 150,
                height: 150,
                maxHealth: 700,
                speed: 85,
                attackDamage: 120,
                range: 45,
                timeBetweenAttacks: 1800,
                unitType: 'tank'
            },
            states: {
                attack: { image: new Image(), frameCount: 5, frameRate: 3, imgSrc: './assets/sprites/Undead_sprites/Skeleton_Tank/Attack_1.png' }, 
                walk: { image: new Image(), frameCount: 7, frameRate: 10, imgSrc: './assets/sprites/Undead_sprites/Skeleton_Tank/Walk.png' }, 
                idle: { image: new Image(), frameCount: 7, frameRate: 10, imgSrc: './assets/sprites/Undead_sprites/Skeleton_Tank/Idle.png' } 
            }
        },
        base: { 
            stats: {
                x: 0,
                y: 0, 
                width: 300,
                height: 300,
                maxHealth: 10000,
                unitType: 'base'
            },
            states: {
                idle: { image: new Image(), frameCount: 1, frameRate: 1, imgSrc: './assets/sprites/Undead_sprites/skeleton_Base.png' } 
            }
        }
    }
};

var UNDEAD_ICONS = {
    soldier: './assets/images/undead_soldier_icon.png',
    ranger: './assets/images/undead_ranger_icon.png',
    tank: './assets/images/undead_tank_icon.png'
};

const unitCosts = { // Object containing unit costs
    soldier: { 
        cost: 15, 
        drop: 25, 
        spawnRate: 1000
    },
    ranger: { 
        cost: 25, 
        drop: 40,
        spawnRate: 1700 
    },
    tank: { 
        cost: 100, 
        drop: 190, 
        spawnRate: 2200 
    }
};


