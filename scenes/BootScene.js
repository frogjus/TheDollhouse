class BootScene extends Phaser.Scene {
    constructor() {
        super({ key: 'BootScene' });
    }

    preload() {
        // Create placeholder graphics programmatically
        this.createPlaceholderTextures();

        // Loading bar
        const width = this.cameras.main.width;
        const height = this.cameras.main.height;

        const progressBar = this.add.graphics();
        const progressBox = this.add.graphics();

        progressBox.fillStyle(0x1a0a24, 0.8);
        progressBox.fillRect(width / 2 - 160, height / 2 - 25, 320, 50);

        const loadingText = this.add.text(width / 2, height / 2 - 40, 'LOADING...', {
            fontFamily: 'VT323',
            fontSize: '24px',
            fill: '#ff69b4'
        }).setOrigin(0.5);

        this.load.on('progress', (value) => {
            progressBar.clear();
            progressBar.fillStyle(0xff69b4, 1);
            progressBar.fillRect(width / 2 - 150, height / 2 - 15, 300 * value, 30);
        });
    }

    create() {
        this.scene.start('NightScene');
    }

    createPlaceholderTextures() {
        // Create graphics object for generating textures
        const graphics = this.make.graphics({ x: 0, y: 0, add: false });

        // === VENUE BACKGROUND ===
        // Dark purple/pink gradient background
        graphics.fillGradientStyle(0x1a0a24, 0x1a0a24, 0x2d1b3d, 0x2d1b3d, 1);
        graphics.fillRect(0, 0, 320, 180);
        graphics.generateTexture('venue_bg', 320, 180);
        graphics.clear();

        // Stage area
        graphics.fillStyle(0x3d2255, 1);
        graphics.fillRect(0, 0, 320, 80);
        graphics.fillStyle(0xff69b4, 0.3);
        graphics.fillRect(80, 10, 160, 60);
        graphics.generateTexture('stage', 320, 80);
        graphics.clear();

        // Display case
        graphics.fillStyle(0x4a2c6a, 1);
        graphics.fillRect(0, 0, 80, 60);
        graphics.fillStyle(0xff69b4, 0.2);
        graphics.fillRect(5, 5, 70, 50);
        graphics.generateTexture('display_case', 80, 60);
        graphics.clear();

        // VIP room door
        graphics.fillStyle(0x2d1b3d, 1);
        graphics.fillRect(0, 0, 40, 70);
        graphics.fillStyle(0xff1493, 0.4);
        graphics.fillRect(5, 5, 30, 60);
        graphics.generateTexture('vip_door', 40, 70);
        graphics.clear();

        // === BAR SURFACE ===
        graphics.fillStyle(0x1a0a24, 1);
        graphics.fillRect(0, 0, 320, 54);
        graphics.fillStyle(0x3d2255, 1);
        graphics.fillRect(0, 0, 320, 4);
        graphics.generateTexture('bar_surface', 320, 54);
        graphics.clear();

        // Bar counter (polished)
        graphics.fillStyle(0x2d1b3d, 1);
        graphics.fillRect(0, 0, 320, 20);
        graphics.fillStyle(0xff69b4, 0.1);
        graphics.fillRect(0, 0, 320, 2);
        graphics.generateTexture('bar_counter', 320, 20);
        graphics.clear();

        // === INGREDIENT BOTTLES ===
        const bottleColors = {
            'bottle_standard': 0xFFFFFF,
            'bottle_honey': 0xFFD700,
            'bottle_bitter': 0x8B0000,
            'bottle_velvet': 0xFF69B4,
            'bottle_null': 0x333333,
            'bottle_spark': 0x00BFFF
        };

        for (const [name, color] of Object.entries(bottleColors)) {
            graphics.fillStyle(0x4a2c6a, 1);
            graphics.fillRect(0, 0, 16, 24);
            graphics.fillStyle(color, 1);
            graphics.fillRect(2, 4, 12, 16);
            graphics.fillStyle(0x2d1b3d, 1);
            graphics.fillRect(5, 0, 6, 4);
            graphics.generateTexture(name, 16, 24);
            graphics.clear();
        }

        // === SHAKER ===
        graphics.fillStyle(0x888888, 1);
        graphics.fillRect(0, 0, 20, 30);
        graphics.fillStyle(0x666666, 1);
        graphics.fillRect(2, 0, 16, 6);
        graphics.generateTexture('shaker', 20, 30);
        graphics.clear();

        // Shaker contents (for blending)
        graphics.fillStyle(0x666666, 0.8);
        graphics.fillRect(0, 0, 20, 30);
        graphics.generateTexture('shaker_contents', 20, 30);
        graphics.clear();

        // === GLASS ===
        graphics.fillStyle(0xaaaaaa, 0.5);
        graphics.fillRect(0, 0, 14, 20);
        graphics.fillStyle(0xffffff, 0.3);
        graphics.fillRect(1, 1, 12, 18);
        graphics.generateTexture('glass', 14, 20);
        graphics.clear();

        // === HANDS SPRITES ===
        // Default (still)
        graphics.fillStyle(0xffc0cb, 1);
        graphics.fillEllipse(10, 8, 16, 12);
        graphics.fillEllipse(20, 8, 16, 12);
        graphics.fillStyle(0x1a0a24, 1);
        graphics.fillEllipse(10, 6, 4, 4);
        graphics.fillEllipse(20, 6, 4, 4);
        graphics.generateTexture('hands_default', 30, 16);
        graphics.clear();

        // Wiping
        graphics.fillStyle(0xffc0cb, 1);
        graphics.fillEllipse(10, 10, 16, 12);
        graphics.fillEllipse(20, 10, 16, 12);
        graphics.fillStyle(0xaaaaaa, 0.5);
        graphics.fillRect(0, 12, 30, 4);
        graphics.generateTexture('hands_wipe', 30, 16);
        graphics.clear();

        // Leaning
        graphics.fillStyle(0xffc0cb, 1);
        graphics.fillEllipse(15, 6, 16, 12);
        graphics.fillEllipse(25, 6, 16, 12);
        graphics.generateTexture('hands_lean', 30, 16);
        graphics.clear();

        // Deep (crack)
        graphics.fillStyle(0xffc0cb, 0.8);
        graphics.fillEllipse(10, 10, 16, 12);
        graphics.fillEllipse(20, 10, 16, 12);
        graphics.fillStyle(0x1a0a24, 1);
        graphics.fillEllipse(10, 8, 4, 4);
        graphics.fillEllipse(20, 8, 4, 4);
        graphics.generateTexture('hands_deep', 30, 16);
        graphics.clear();

        // === VISITOR SEAT ===
        graphics.fillStyle(0x4a2c6a, 1);
        graphics.fillRect(0, 0, 40, 50);
        graphics.fillStyle(0xff69b4, 0.3);
        graphics.fillRect(5, 5, 30, 40);
        graphics.generateTexture('visitor_seat', 40, 50);
        graphics.clear();

        // === DIALOGUE PANEL ===
        graphics.fillStyle(0x1a0a24, 0.95);
        graphics.fillRect(0, 0, 320, 45);
        graphics.fillStyle(0xff69b4, 1);
        graphics.fillRect(0, 0, 320, 2);
        graphics.generateTexture('dialogue_panel', 320, 45);
        graphics.clear();

        // === OVERHEAR PANEL ===
        graphics.fillStyle(0x0a0612, 0.9);
        graphics.fillRect(0, 0, 320, 18);
        graphics.fillStyle(0x4a2c6a, 1);
        graphics.fillRect(0, 0, 320, 1);
        graphics.generateTexture('overhear_panel', 320, 18);
        graphics.clear();

        // === RAG ===
        graphics.fillStyle(0xeeeeee, 0.9);
        graphics.fillRect(0, 0, 24, 12);
        graphics.generateTexture('rag', 24, 12);
        graphics.clear();

        // === VISITOR PORTRAITS ===
        // Host
        graphics.fillStyle(0xffb6c1, 1);
        graphics.fillCircle(20, 18, 16);
        graphics.fillStyle(0x4a2c6a, 1);
        graphics.fillRect(12, 6, 16, 10);
        graphics.generateTexture('portrait_host', 40, 36);
        graphics.clear();

        // Poupée
        graphics.fillStyle(0xe6e6fa, 1);
        graphics.fillCircle(20, 18, 16);
        graphics.fillStyle(0xff69b4, 1);
        graphics.fillRect(14, 8, 12, 8);
        graphics.generateTexture('portrait_poupee', 40, 36);
        graphics.clear();

        // Regular
        graphics.fillStyle(0xdda0dd, 1);
        graphics.fillCircle(20, 18, 16);
        graphics.fillStyle(0x2d1b3d, 1);
        graphics.fillRect(14, 10, 12, 6);
        graphics.generateTexture('portrait_regular', 40, 36);
        graphics.clear();

        // === BUTTONS ===
        graphics.fillStyle(0x4a2c6a, 1);
        graphics.fillRect(0, 0, 60, 20);
        graphics.fillStyle(0xff69b4, 1);
        graphics.fillRect(0, 0, 60, 2);
        graphics.generateTexture('button', 60, 20);
        graphics.clear();

        // === EVENT INDICATOR ===
        graphics.fillStyle(0xff69b4, 0.8);
        graphics.fillCircle(8, 8, 6);
        graphics.generateTexture('event_dot', 16, 16);
        graphics.clear();

        // === FLOATING NUMBER ===
        graphics.fillStyle(0xffd700, 1);
        graphics.generateTexture('floating_number', 20, 12);
        graphics.clear();

        // === REFLECTION ===
        graphics.fillStyle(0xffc0cb, 0.3);
        graphics.fillCircle(40, 15, 12);
        graphics.generateTexture('reflection', 40, 30);
        graphics.clear();

        // === PARTICLE (sparkle) ===
        graphics.fillStyle(0xffffff, 1);
        graphics.fillRect(0, 0, 2, 2);
        graphics.generateTexture('sparkle', 2, 2);
        graphics.clear();

        // === CLOSE BUTTON ===
        graphics.fillStyle(0xff1493, 1);
        graphics.fillCircle(10, 10, 8);
        graphics.fillStyle(0xffffff, 1);
        graphics.fillRect(7, 7, 6, 6);
        graphics.generateTexture('close_x', 20, 20);
        graphics.clear();
    }
}
