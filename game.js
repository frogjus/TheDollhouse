const config = {
    type: Phaser.AUTO,
    width: 1280,
    height: 720,
    resolution: 4,
    pixelArt: true,
    parent: 'game-container',
    backgroundColor: '#0a0612',
    scene: [
        'BootScene',
        'NightScene',
        'EndNightScene'
    ],
    physics: {
        default: 'arcade',
        arcade: {
            debug: false
        }
    }
};

const game = new Phaser.Game(config);

// Global game state
window.GAME_STATE = {
    credits: 0,
    wallIntegrity: 100,
    discoveries: [],
    currentNight: 1,
    currentVisitor: 0,
    expression: 'NEUTRAL',
    currentDrink: [],
    wipeCount: 0,
    lastSave: null
};
