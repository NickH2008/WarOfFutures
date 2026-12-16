// Remove the import statement
// import { FUTURE_ICONS, SAMURAI_ICONS, UNDEAD_ICONS } from './constants.js';

const futures = [FutureSprites, SamuraiSprites, UndeadSprites]; // Array with all futures
let currentLevel = 0; // Index to keep track of the current level

let spriteInfo = {
    // Background image source
    backgroundImage: './assets/images/future_Background.png',

    units: {
        soldier: {
            stats: {
                xFriendly: 90,
                xEnemy: 1700,
                width: 150,
                height: 150,
                maxHealth: 100,
                speed: 90,
                attackDamage: 15,
                range: 40,
                timeBetweenAttacks: 1050,
                unitType: 'soldier'
            },
            states: {
                attack: { image: new Image(), frameCount: 4, frameRate: 5, imgSrc: './assets/sprites/Future_sprites/soldier/Attack_1.png' },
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
                speed: 95,
                attackDamage: 25,
                range: 125,
                timeBetweenAttacks: 1400,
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
                width: 150,
                height: 150,
                maxHealth: 225,
                speed: 85,
                attackDamage: 40,
                range: 45,
                timeBetweenAttacks: 1900,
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
let game = null; // Initialize the game variable to null
let playerBase = null; // Initialize the player base variable to null
let enemyBase = null; // Initialize the enemy base variable to null

const soldierButton = document.getElementById('spawnSoldier');  // De unit spawn knoppen
const rangerButton = document.getElementById('spawnRanger');
const tankButton = document.getElementById('spawnTank');

const canvas = document.getElementById('game'); // Get the game canvas element
const context = canvas.getContext('2d'); // Get the canvas context
const background = new Image(); // Create a new image element for the background
background.src = './assets/images/future_Background.png'; // Set the source of the background image

background.onload = () => {
    context.drawImage(background, 0, 0, canvas.width, canvas.height); // Draw the background image on the canvas when it loads
};


// ------------------ Button eventListeners ------------------
function resizeIcon(image, width, height) {
    const canvas = document.createElement('canvas'); // Create a canvas element
    const context = canvas.getContext('2d'); // Get the canvas context
    canvas.width = width; // Set the canvas width
    canvas.height = height; // Set the canvas height
    context.drawImage(image, 0, 0, width, height); // Draw the image on the canvas with the specified width and height
    const resizedImage = new Image(); // Create a new image element
    resizedImage.src = canvas.toDataURL(); // Set the source of the new image to the data URL of the canvas
    return resizedImage; // Return the resized image
}

let currentIcons = FUTURE_ICONS; // Default to future icons

function createUnitButtons() {
    // Clear existing buttons' content and reset styles
    function resetButton(button) {
        button.innerHTML = '';
        button.style.position = 'relative';
        button.style.display = 'inline-block';
        button.style.border = 'none';
        button.style.background = 'none';
        button.style.padding = '0';
    }

    resetButton(soldierButton);
    resetButton(rangerButton);
    resetButton(tankButton);

    function createButtonWithImage(button, imageSrc, unitType) {
        const img = new Image();
        img.src = imageSrc;
        img.onload = () => {
            const resizedImg = resizeIcon(img, 50, 50);
            button.appendChild(resizedImg);

            const text = document.createElement('div');
            text.style.textAlign = 'center';
            text.style.color = 'white';
            text.style.font = '16px Arial';
            text.innerText = `${unitType.charAt(0).toUpperCase() + unitType.slice(1)}: ${unitCosts[unitType].cost} Gold`;
            button.appendChild(text);

            resizedImg.addEventListener('click', () => {
                if (game.gold >= unitCosts[unitType].cost) {
                    if (game.spawnQueue.length < game.maxQueueSize) {
                        game.gold -= unitCosts[unitType].cost;
                        game.addToSpawnQueue(unitType);
                    } else {
                        console.log(`Spawn queue is full. Refunding ${unitCosts[unitType].cost} gold.`);
                    }
                } else {
                    console.log(`Not enough gold to spawn a ${unitType}`);
                }
            });
        };
    }

    createButtonWithImage(soldierButton, currentIcons.soldier, 'soldier'); // Create the soldier button with an image
    createButtonWithImage(rangerButton, currentIcons.ranger, 'ranger'); // Create the ranger button with an image
    createButtonWithImage(tankButton, currentIcons.tank, 'tank'); // Create the tank button with an image
}

function createNextEraButton() {
    const nextEraButton = document.createElement('button'); // Create the next era button
    nextEraButton.id = 'nextEraButton';
    nextEraButton.innerText = 'Next Era'; // Set the text of the next era button
    nextEraButton.style.position = 'absolute'; // Set the position of the next era button
    nextEraButton.style.left = '50%'; // Set the left position of the next era button
    nextEraButton.style.top = '50%'; // Set the top position of the next era button
    nextEraButton.style.transform = 'translate(-50%, -50%)'; // Center the next era button
    nextEraButton.style.padding = '10px 20px'; // Set the padding of the next era button
    nextEraButton.style.fontSize = '20px'; // Set the font size of the next era button
    nextEraButton.style.zIndex = '10'; // Ensure the button is on top
    nextEraButton.style.display = 'none'; // Hide the button initially
    document.body.appendChild(nextEraButton); // Add the next era button to the document

    nextEraButton.addEventListener('click', () => {
        game.requestNextLevel();
        nextEraButton.style.display = 'none';
    });
}

// ------------------ End of Button eventListeners ------------------

// ------------------ Score | Cookies ------------------
function setCookie(name, value, days) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    const expires = "expires=" + date.toUTCString();
    document.cookie = name + "=" + value + ";" + expires + ";path=/";
}

function getCookie(name) {
    const nameEQ = name + "=";
    const ca = document.cookie.split(';');
    for (let i = 0; i < ca.length; i++) {
        let c = ca[i];
        while (c.charAt(0) === ' ') c = c.substring(1, c.length);
        if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
    }
    return null;
}
// ------------------ End of Score | Cookies ------------------

// ------------------ Level switching ------------------
function switchToFuture(newInfo) {
    currentIcons = FUTURE_ICONS; // Switch to future icons
    spriteInfo.backgroundImage = newInfo.backgroundImage;
    spriteInfo.units = newInfo.units;
    spriteInfo.units.base.states.idle.image.src = spriteInfo.units.base.states.idle.imgSrc;

    // for all the different units loop
    for (const unit in spriteInfo.units) {

        // for all the different states loop
        for (const action in spriteInfo.units[unit].states) {
            spriteInfo.units[unit].states[action].image.src = spriteInfo.units[unit].states[action].imgSrc;
        }
    }
    background.src = spriteInfo.backgroundImage; // Update the background image
    return newInfo;
}

function switchToSamurai(newInfo) {
    currentIcons = SAMURAI_ICONS; // Switch to samurai icons
    spriteInfo.backgroundImage = newInfo.backgroundImage;
    spriteInfo.units = newInfo.units;
    spriteInfo.units.base.states.idle.image.src = spriteInfo.units.base.states.idle.imgSrc;

    // for all the different units loop
    for (const unit in spriteInfo.units) {
        // for all the different states loop
        for (const action in spriteInfo.units[unit].states) {
            spriteInfo.units[unit].states[action].image.src = spriteInfo.units[unit].states[action].imgSrc;
        }
    }
    background.src = spriteInfo.backgroundImage; // Update the background image
    return newInfo;
}

function switchToUndead(newInfo) {
    currentIcons = UNDEAD_ICONS; // Switch to undead icons
    spriteInfo.backgroundImage = newInfo.backgroundImage;
    spriteInfo.units = newInfo.units;
    spriteInfo.units.base.states.idle.image.src = spriteInfo.units.base.states.idle.imgSrc;

    // for all the different units loop
    for (const unit in spriteInfo.units) {
        // for all the different states loop
        for (const action in spriteInfo.units[unit].states) {
            spriteInfo.units[unit].states[action].image.src = spriteInfo.units[unit].states[action].imgSrc;
        }
    }
    background.src = spriteInfo.backgroundImage; // Update the background image
    return newInfo;
}
// ------------------ End of Level switching ------------------


function StartGame() {
    spriteInfo = switchToFuture(futures[currentLevel]); // Use the futures array and currentLevel index
    // return;
    game = new Game(); // Create a new game instance
    playerBase = new PlayerBase(15, 840, 200, 200, game.context); // Create a new player base instance
    enemyBase = new EnemyBase(1700, 840, 200, 200, game.context); // Create a new enemy base instance

    createUnitButtons(); // Create the unit buttons
    createNextEraButton(); // Create the next era button
    const backgroundMusic = document.getElementById('backgroundMusic'); // Get the background music element
    backgroundMusic.play(); // Play the background music

    // Show unit buttons
    document.getElementById('spawnSoldier').style.display = 'inline-block'; // Display the soldier button
    document.getElementById('spawnRanger').style.display = 'inline-block'; // Display the ranger button
    document.getElementById('spawnTank').style.display = 'inline-block'; // Display the tank button

    requestAnimationFrame(game.loop); // Start the game loop
}

document.getElementById('playButton').addEventListener('click', () => {
    document.getElementById('titleScreenTitle').classList.add('hidden'); // Hide the title screen title
    document.getElementById('titleScreenP').classList.add('hidden'); // Hide the title screen paragraph
    document.getElementById('spawnSoldier').style.display = 'none'; // Hide the soldier button
    document.getElementById('spawnRanger').style.display = 'none'; // Hide the ranger button
    document.getElementById('spawnTank').style.display = 'none'; // Hide the tank button
    const backgroundMusic = document.getElementById('backgroundMusic'); // Get the background music element
    backgroundMusic.play(); // Play the background music
    StartGame(); // Start the game
});

document.getElementById('instructionsButton').addEventListener('click', () => {
    const instructionsBox = document.getElementById('instructionsBox'); // Get the instructions box element
    instructionsBox.style.display = 'block'; // Display the instructions box
});

document.querySelector('#instructionsBox .closeButton').addEventListener('click', () => {
    const instructionsBox = document.getElementById('instructionsBox'); // Get the instructions box element
    instructionsBox.style.display = 'none'; // Hide the instructions box
});

document.getElementById('button').addEventListener('click', () => {
    var enemyBase = game.enemyEntities[0];
    var playerBase = game.playerEntities[0];
    game.enemyEntities = [];
    game.playerEntities = [];
    game.playerEntities.push(playerBase);
    game.enemyEntities.push(enemyBase);
    game.clearSpawnQueue();
    currentLevel++; // Increment the current level index
    if (currentLevel >= futures.length) {
        currentLevel = futures.length - 1; // Stay at the last level (Undead era)
    }
    if (currentLevel === 0) {
        spriteInfo = switchToFuture(futures[currentLevel]);
    } else if (currentLevel === 1) {
        spriteInfo = switchToSamurai(futures[currentLevel]);
    } else if (currentLevel === 2) {
        spriteInfo = switchToUndead(futures[currentLevel]);
    }
    createUnitButtons(); // Recreate unit buttons with new icons
});