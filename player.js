class Player {
    constructor(playerCurrency = 175) {
        this.playerCurrency = playerCurrency;
    }

    earnCurrency(amount) {
        this.playerCurrency += amount;
        console.log(`Player earned ${amount} currency. Total: ${this.playerCurrency}`);
    }
}