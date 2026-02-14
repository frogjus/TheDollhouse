// End Night Scene - Shift Report for THE DOLLHOUSE: LAST CALL

class EndNightScene extends Phaser.Scene {
    constructor() {
        super({ key: 'EndNightScene' });
    }

    create() {
        const state = window.GAME_STATE;

        // Background
        this.add.rectangle(160, 90, 320, 180, 0x0a0612);
        this.add.rectangle(160, 90, 318, 178, 0x1a0a24, 0.5);

        // Title
        this.add.text(160, 20, '=== SHIFT REPORT ===', {
            fontFamily: 'VT323',
            fontSize: '20px',
            fill: '#ff69b4'
        }).setOrigin(0.5);

        this.add.text(160, 40, `Night ${state.currentNight} Complete`, {
            fontFamily: 'VT323',
            fontSize: '14px',
            fill: '#ffffff'
        }).setOrigin(0.5);

        // Stats
        const statsY = 70;
        this.add.text(40, statsY, 'CREDITS EARNED:', {
            fontFamily: 'VT323',
            fontSize: '14px',
            fill: '#ffd700'
        });
        this.add.text(200, statsY, `${state.credits}`, {
            fontFamily: 'VT323',
            fontSize: '14px',
            fill: '#ffffff'
        }).setOrigin(1, 0);

        this.add.text(40, statsY + 20, 'WALL INTEGRITY:', {
            fontFamily: 'VT323',
            fontSize: '14px',
            fill: state.wallIntegrity > 50 ? '#00ff00' : '#ff0000'
        });
        this.add.text(200, statsY + 20, `${state.wallIntegrity}%`, {
            fontFamily: 'VT323',
            fontSize: '14px',
            fill: '#ffffff'
        }).setOrigin(1, 0);

        this.add.text(40, statsY + 40, 'DRINKS SERVED:', {
            fontFamily: 'VT323',
            fontSize: '14px',
            fill: '#ff69b4'
        });
        this.add.text(200, statsY + 40, `${state.currentVisitor}`, {
            fontFamily: 'VT323',
            fontSize: '14px',
            fill: '#ffffff'
        }).setOrigin(1, 0);

        this.add.text(40, statsY + 60, 'BAR WIPES:', {
            fontFamily: 'VT323',
            fontSize: '14px',
            fill: '#aaaaaa'
        });
        this.add.text(200, statsY + 60, `${state.wipeCount}`, {
            fontFamily: 'VT323',
            fontSize: '14px',
            fill: '#ffffff'
        }).setOrigin(1, 0);

        // Discoveries
        this.add.text(40, statsY + 90, 'DISCOVERIES:', {
            fontFamily: 'VT323',
            fontSize: '14px',
            fill: '#00bfff'
        });

        if (state.discoveries && state.discoveries.length > 0) {
            state.discoveries.forEach((d, i) => {
                this.add.text(50, statsY + 105 + i * 12, `• ${d}`, {
                    fontFamily: 'VT323',
                    fontSize: '11px',
                    fill: '#aaaaaa'
                });
            });
        } else {
            this.add.text(50, statsY + 105, 'None', {
                fontFamily: 'VT323',
                fontSize: '11px',
                fill: '#666666'
            });
        }

        // Notes
        const notes = this.generateNotes(state);
        this.add.text(40, 155, notes, {
            fontFamily: 'VT323',
            fontSize: '11px',
            fill: '#ff69b4',
            fontStyle: 'italic'
        });

        // Continue prompt
        const continueText = this.add.text(160, 170, '[Press any key to continue]', {
            fontFamily: 'VT323',
            fontSize: '12px',
            fill: '#ffffff',
            backgroundColor: '#2d1b3d',
            padding: { x: 8, y: 4 }
        }).setOrigin(0.5);

        this.tweens.add({
            targets: continueText,
            alpha: { from: 1, to: 0.3 },
            duration: 800,
            yoyo: true,
            repeat: -1
        });

        // Save state
        this.saveGame(state);

        // Input
        this.input.keyboard.on('keydown', () => {
            this.scene.start('NightScene');
        });

        this.input.on('pointerdown', () => {
            this.scene.start('NightScene');
        });
    }

    generateNotes(state) {
        const notes = [];

        if (state.credits >= 20) {
            notes.push("The Host seems pleased with your work.");
        } else if (state.credits < 10) {
            notes.push("The Host frowns. 'Do better tomorrow.'");
        }

        if (state.discoveries.length >= 3) {
            notes.push("You're starting to understand this place.");
        }

        if (state.wipeCount > 5) {
            notes.push("The bar gleams. A rare sight here.");
        }

        return notes.join(' ');
    }

    saveGame(state) {
        try {
            localStorage.setItem('dollhouse_save', JSON.stringify(state));
        } catch (e) {
            console.warn('Could not save game state');
        }
    }
}
