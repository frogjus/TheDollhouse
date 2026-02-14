// Main Game Scene for THE DOLLHOUSE: LAST CALL

class NightScene extends Phaser.Scene {
    constructor() {
        super({ key: 'NightScene' });
    }

    create() {
        // === CORE STATE ===
        this.gameState = window.GAME_STATE;
        this.visitorQueue = ['host', 'poupee', 'regular'];
        this.currentVisitorIndex = 0;
        this.visitorState = 'arrival'; // arrival, ordering, mixing, drinking, responding, leaving
        this.currentDrink = [];
        this.shakerContents = [];
        this.glassContents = [];
        this.servingGlass = null;
        this.isWiping = false;
        this.wipeProgress = 0;
        this.nightPhase = 'open'; // open, visitor, between, close
        this.timeUntilClose = 100;

        // === CREATE LAYERS ===
        this.createVenueLayer();
        this.createBarLayer();
        this.createHandsLayer();
        this.createUI();

        // === SYSTEMS ===
        this.createDrinkSystem();
        this.createVisitorSystem();
        this.createOverhearSystem();
        this.createWipeSystem();
        this.createEventSystem();

        // === START NIGHT ===
        this.startNight();

        // === TIMERS ===
        this.time.addEvent({
            delay: 5000,
            callback: this.updateVenue,
            callbackScope: this,
            loop: true
        });

        this.time.addEvent({
            delay: 3000,
            callback: this.updateOverhear,
            callbackScope: this,
            loop: true
        });

        // Debug: Press D to skip to end night
        this.input.keyboard.on('keydown-D', () => {
            this.endNight();
        });
    }

    // === THREE-LAYER SCREEN ===

    createVenueLayer() {
        // Background - dark gradient
        this.venueBg = this.add.image(160, 90, 'venue_bg');

        // Stage area (top 60%)
        this.stage = this.add.image(160, 40, 'stage');

        // Display case (left)
        this.displayCase = this.add.image(40, 55, 'display_case');

        // VIP door (right)
        this.vipDoor = this.add.image(280, 35, 'vip_door');

        // Ambient particles - floating dust
        this.dustParticles = [];
        for (let i = 0; i < 8; i++) {
            const x = Phaser.Math.Between(20, 300);
            const y = Phaser.Math.Between(20, 120);
            const dust = this.add.circle(x, y, 1, 0xff69b4, 0.3);
            this.dustParticles.push({
                sprite: dust,
                speed: Phaser.Math.FloatBetween(0.1, 0.3),
                amp: Phaser.Math.Between(5, 15)
            });
        }

        // Stage lights pulse effect
        this.stageLight = this.add.circle(160, 40, 60, 0xff69b4, 0.1);
    }

    createBarLayer() {
        // Bar surface (bottom 30%)
        this.barSurface = this.add.image(160, 144, 'bar_surface');

        // Bar counter (polished area)
        this.barCounter = this.add.image(160, 155, 'bar_counter');

        // Visitor seat position
        this.visitorSeat = this.add.image(60, 140, 'visitor_seat');
        this.visitorSprite = null;

        // Reflection zone (appears when wiping)
        this.reflection = this.add.image(220, 152, 'reflection');
        this.reflection.setVisible(false);
    }

    createHandsLayer() {
        // Easy's hands (bottom 10%)
        this.hands = this.add.sprite(160, 175, 'hands_default');
        this.hands.setDepth(10);

        // Expression state
        this.currentExpression = 'NEUTRAL';
    }

    createUI() {
        // Dialogue panel (bottom of screen, above hands)
        this.dialoguePanel = this.add.image(160, 195, 'dialogue_panel');
        this.dialoguePanel.setDepth(20);

        // Visitor portrait
        this.visitorPortrait = this.add.image(30, 195, 'portrait_host');
        this.visitorPortrait.setDepth(21);
        this.visitorPortrait.setVisible(false);

        // Dialogue text
        this.dialogueText = this.add.text(50, 182, '', {
            fontFamily: 'VT323',
            fontSize: '14px',
            fill: '#ffffff',
            wordWrap: { width: 240 }
        });
        this.dialogueText.setDepth(21);

        // Speaker name
        this.speakerName = this.add.text(50, 168, '', {
            fontFamily: 'VT323',
            fontSize: '12px',
            fill: '#ff69b4'
        });
        this.speakerName.setDepth(21);

        // Expression buttons
        this.expressionButtons = [];
        const expressions = [
            { key: 'NEUTRAL', label: 'Silence', sprite: 'hands_default' },
            { key: 'WIPE', label: 'The Smirk', sprite: 'hands_wipe' },
            { key: 'LEAN', label: 'The Look', sprite: 'hands_lean' },
            { key: 'CRACK', label: 'The Crack', sprite: 'hands_deep' }
        ];

        expressions.forEach((expr, i) => {
            const btn = this.add.text(200 + i * 55, 180, expr.label, {
                fontFamily: 'VT323',
                fontSize: '10px',
                fill: '#aaaaaa',
                backgroundColor: '#1a0a24',
                padding: { x: 4, y: 2 }
            });
            btn.setDepth(21);
            btn.setInteractive({ useHandCursor: true });
            btn.setData('expression', expr.key);

            btn.on('pointerover', () => btn.setFill('#ff69b4'));
            btn.on('pointerout', () => btn.setFill('#aaaaaa'));
            btn.on('pointerdown', () => this.selectExpression(expr.key, expr.sprite));

            this.expressionButtons.push(btn);
        });

        // Overhear panel (very bottom)
        this.overhearPanel = this.add.image(160, 215, 'overhear_panel');
        this.overhearPanel.setDepth(22);
        this.overhearText = this.add.text(10, 208, '', {
            fontFamily: 'VT323',
            fontSize: '12px',
            fill: '#4a2c6a'
        });
        this.overhearText.setDepth(23);

        // Time/Progress indicator
        this.timeText = this.add.text(290, 5, 'Night 1', {
            fontFamily: 'VT323',
            fontSize: '14px',
            fill: '#ff69b4'
        }).setOrigin(1, 0);

        // Credits indicator
        this.creditsText = this.add.text(290, 20, 'Credits: 0', {
            fontFamily: 'VT323',
            fontSize: '12px',
            fill: '#ffd700'
        }).setOrigin(1, 0);
    }

    // === DRINK MIXING SYSTEM ===

    createDrinkSystem() {
        // Ingredient shelf (back of bar)
        this.ingredients = [];
        const ingredientKeys = ['standard', 'honey', 'bitter', 'velvet', 'null', 'spark'];

        ingredientKeys.forEach((key, i) => {
            const x = 30 + i * 45;
            const bottle = this.add.sprite(x, 115, `bottle_${key}`);
            bottle.setInteractive({ draggable: true });
            bottle.setData('ingredient', key);
            bottle.setDepth(5);

            // Label
            const label = this.add.text(x, 105, key.toUpperCase(), {
                fontFamily: 'VT323',
                fontSize: '8px',
                fill: '#aaaaaa'
            }).setOrigin(0.5).setDepth(5);

            this.ingredients.push({ sprite: bottle, label, key });
        });

        // Drop zones
        this.createDropZones();

        // Drag events
        this.input.on('drag', (pointer, gameObject, dragX, dragY) => {
            gameObject.x = dragX;
            gameObject.y = dragY;
        });

        this.input.on('dragend', (pointer, gameObject) => {
            // Handle glass serving
            if (gameObject === this.glassSprite && this.currentDrink) {
                this.handleGlassServe(gameObject);
                return;
            }
            // Handle ingredient bottles
            if (gameObject.getData('ingredient')) {
                this.handleIngredientDrop(gameObject);
            }
        });
    }

    createDropZones() {
        // Shaker drop zone
        this.shakerZone = this.add.zone(200, 130, 40, 50).setRectangleDropZone(40, 50);
        this.shakerSprite = this.add.sprite(200, 135, 'shaker');
        this.shakerSprite.setDepth(3);

        // Shaker contents visualization
        this.shakerContentsGraphics = this.add.graphics();
        this.shakerContentsGraphics.setDepth(4);

        // Glass drop zone
        this.glassZone = this.add.zone(240, 135, 30, 40).setRectangleDropZone(30, 40);
        this.glassSprite = this.add.sprite(240, 140, 'glass');
        this.glassSprite.setDepth(3);

        // Glass contents
        this.glassContentsGraphics = this.add.graphics();
        this.glassContentsGraphics.setDepth(4);

        // Shake button
        this.shakeBtn = this.add.text(200, 160, 'SHAKE', {
            fontFamily: 'VT323',
            fontSize: '10px',
            fill: '#ffffff',
            backgroundColor: '#4a2c6a',
            padding: { x: 4, y: 2 }
        }).setOrigin(0.5).setDepth(6);
        this.shakeBtn.setInteractive({ useHandCursor: true });
        this.shakeBtn.on('pointerdown', () => this.shake());

        // Serve instruction
        this.serveHint = this.add.text(240, 160, 'DRAG TO SERVE', {
            fontFamily: 'VT323',
            fontSize: '8px',
            fill: '#666666'
        }).setOrigin(0.5).setDepth(6);
    }

    handleIngredientDrop(bottle) {
        const ingredient = bottle.getData('ingredient');

        // Check if dropped on shaker
        if (Phaser.Geom.Rectangle.ContainsPoint(
            this.shakerZone.getBounds(),
            new Phaser.Math.Vector2(bottle.x, bottle.y)
        )) {
            this.addToShaker(ingredient);
            this.tweens.add({
                targets: bottle,
                x: 30 + this.ingredients.findIndex(i => i.key === ingredient) * 45,
                y: 115,
                duration: 200,
                ease: 'Power2'
            });
            return;
        }

        // Return to shelf
        this.tweens.add({
            targets: bottle,
            x: 30 + this.ingredients.findIndex(i => i.key === ingredient) * 45,
            y: 115,
            duration: 200,
            ease: 'Power2'
        });
    }

    handleGlassServe(glass) {
        // Check if glass is near visitor (serving zone at x < 100)
        if (glass.x < 100) {
            // Serve the drink
            this.advanceVisitorState();
        }

        // Return glass to position
        this.tweens.add({
            targets: glass,
            x: 240,
            y: 140,
            duration: 200,
            ease: 'Power2'
        });
    }

    addToShaker(ingredient) {
        if (this.shakerContents.length >= 3) {
            this.showFloatingText('SHAKER FULL', 200, 120, 0xff0000);
            return;
        }

        this.shakerContents.push(ingredient);
        this.updateShakerVisuals();
        this.showFloatingText('+', 200, 125, 0xffffff);
    }

    updateShakerVisuals() {
        this.shakerContentsGraphics.clear();

        if (this.shakerContents.length === 0) return;

        const color = blendColors(this.shakerContents);
        this.shakerContentsGraphics.fillStyle(color, 0.7);
        this.shakerContentsGraphics.fillRect(192, 138, 16, 20);

        // Add sparkle if mixed
        if (this.shakerContents.length > 1) {
            this.shakerContentsGraphics.fillStyle(0xffffff, 0.5);
            this.shakerContentsGraphics.fillRect(195, 140, 2, 2);
            this.shakerContentsGraphics.fillRect(202, 145, 2, 2);
        }
    }

    shake() {
        if (this.shakerContents.length < 1) {
            this.showFloatingText('EMPTY', 200, 120, 0xff0000);
            return;
        }

        // Shake animation
        this.tweens.add({
            targets: this.shakerSprite,
            x: 195,
            duration: 50,
            yoyo: true,
            repeat: 5
        });

        // Detect recipe
        const recipe = detectRecipe(this.shakerContents);

        // Fill glass
        this.time.delayedCall(300, () => {
            this.fillGlass(recipe);
        });
    }

    fillGlass(recipe) {
        const color = blendColors(this.shakerContents);

        this.glassContentsGraphics.clear();
        this.glassContentsGraphics.fillStyle(color, 0.8);
        this.glassContentsGraphics.fillRect(236, 142, 8, 14);

        this.currentDrink = {
            ingredients: [...this.shakerContents],
            recipe: recipe
        };

        this.showFloatingText(recipe.name.toUpperCase(), 240, 125, color);

        // Make glass draggable for serving
        this.glassSprite.setInteractive({ draggable: true });
        this.glassSprite.setData('drink', this.currentDrink);

        // Clear shaker
        this.shakerContents = [];
        this.updateShakerVisuals();
    }

    // === VISITOR SYSTEM ===

    createVisitorSystem() {
        // Visitor queue management handled in state machine
    }

    startNight() {
        this.nightPhase = 'visitor';
        this.currentVisitorIndex = 0;
        this.spawnVisitor();
    }

    spawnVisitor() {
        if (this.currentVisitorIndex >= this.visitorQueue.length) {
            this.endNight();
            return;
        }

        const visitorId = this.visitorQueue[this.currentVisitorIndex];
        const visitorData = VISITORS[visitorId];

        // Update portrait
        this.visitorPortrait.setTexture(visitorData.portrait);
        this.visitorPortrait.setVisible(true);
        this.speakerName.setText(visitorData.name);
        this.dialogueText.setText(visitorData.greeting);

        this.currentVisitor = visitorData;
        this.visitorState = 'arrival';

        // Show visitor sprite
        if (this.visitorSprite) this.visitorSprite.destroy();
        this.visitorSprite = this.add.sprite(60, 130, 'visitor_seat');
        this.visitorSprite.setDepth(2);
    }

    advanceVisitorState() {
        const states = ['arrival', 'ordering', 'mixing', 'drinking', 'responding', 'leaving'];
        const currentIndex = states.indexOf(this.visitorState);
        const nextState = states[currentIndex + 1];

        if (!nextState) {
            this.visitorLeaving();
            return;
        }

        this.visitorState = nextState;

        // Get appropriate dialogue
        const drinkEffect = this.currentDrink.recipe ? this.currentDrink.recipe.effect : null;
        const dialogue = getDialogue(this.currentVisitor.id, nextState, drinkEffect);

        this.dialogueText.setText(Phaser.Utils.Array.GetRandom(dialogue));

        // Handle specific states
        if (nextState === 'ordering') {
            this.dialogueText.setText(this.currentVisitor.order);
        } else if (nextState === 'mixing') {
            // Player's turn to make drink
        } else if (nextState === 'drinking') {
            this.serveDrink();
        } else if (nextState === 'leaving') {
            this.visitorLeaving();
        }
    }

    serveDrink() {
        if (!this.currentDrink || !this.currentDrink.recipe) {
            this.showFloatingText('NO DRINK', 60, 125, 0xff0000);
            this.dialogueText.setText("Where's my drink?");
            return;
        }

        const rating = rateDrink(this.currentVisitor.id, this.currentDrink.recipe.effect, this.currentDrink.ingredients);
        const tip = Math.floor(rating / 10);

        this.gameState.credits += tip + 5;
        this.creditsText.setText(`Credits: ${this.gameState.credits}`);

        this.showFloatingText(`+${tip + 5}`, 60, 110, 0xffd700);

        // Clear glass
        this.glassContentsGraphics.clear();
        this.currentDrink = [];
    }

    visitorLeaving() {
        const dialogue = getDialogue(this.currentVisitor.id, 'leaving');
        this.dialogueText.setText(Phaser.Utils.Array.GetRandom(dialogue));

        // Next visitor after delay
        this.time.delayedCall(3000, () => {
            this.currentVisitorIndex++;
            if (this.currentVisitorIndex < this.visitorQueue.length) {
                this.nightPhase = 'between';
                this.dialogueText.setText('...');
                this.time.delayedCall(2000, () => {
                    this.nightPhase = 'visitor';
                    this.spawnVisitor();
                });
            } else {
                this.endNight();
            }
        });
    }

    // === OVERHEAR SYSTEM ===

    createOverhearSystem() {
        this.overhearQueue = [];
        this.updateOverhear();
    }

    updateOverhear() {
        const text = getRandomOverhear();
        this.overhearText.setText(formatOverhear(text));

        this.tweens.add({
            targets: this.overhearText,
            alpha: { from: 0, to: 1 },
            duration: 500
        });
    }

    // === WIPE SYSTEM ===

    createWipeSystem() {
        // Rag sprite
        this.rag = this.add.sprite(160, 150, 'rag');
        this.rag.setDepth(15);
        this.rag.setVisible(false);

        // Wipe zone (bar counter area)
        this.wipeZone = this.add.zone(160, 155, 280, 30).setRectangleDropZone(280, 30);

        // Wipe instruction
        this.wipeHint = this.add.text(160, 175, '[WIPE THE BAR]', {
            fontFamily: 'VT323',
            fontSize: '12px',
            fill: '#666666',
            backgroundColor: '#0a0612',
            padding: { x: 4, y: 2 }
        }).setOrigin(0.5).setDepth(25);

        // Make rag draggable when visible
        this.input.on('dragstart', (pointer, gameObject) => {
            if (gameObject === this.rag) {
                this.isWiping = true;
            }
        });

        this.input.on('drag', (pointer, gameObject, dragX, dragY) => {
            if (gameObject === this.rag && this.isWiping) {
                gameObject.x = dragX;
                gameObject.y = dragY;

                // Check if in wipe zone
                if (Phaser.Geom.Rectangle.ContainsPoint(
                    this.wipeZone.getBounds(),
                    new Phaser.Math.Vector2(dragX, dragY)
                )) {
                    this.wipeProgress += 0.5;
                    this.updateWipeVisuals();
                }
            }
        });

        this.input.on('dragend', (pointer, gameObject) => {
            if (gameObject === this.rag) {
                this.isWiping = false;
                gameObject.setVisible(false);
                gameObject.x = 160;
                gameObject.y = 150;
            }
        });
    }

    showRag() {
        this.rag.setVisible(true);
        this.rag.setInteractive({ draggable: true });
        this.wipeHint.setVisible(true);
    }

    hideRag() {
        this.rag.setVisible(false);
        this.wipeHint.setVisible(false);
    }

    updateWipeVisuals() {
        // Visual feedback as wiping happens
        const alpha = this.wipeProgress / 100;

        // Show reflection briefly
        if (this.wipeProgress > 50 && this.wipeProgress < 80) {
            this.reflection.setVisible(true);
            this.reflection.setAlpha((this.wipeProgress - 50) / 30);
        }

        if (this.wipeProgress >= 100) {
            this.completeWipe();
        }
    }

    completeWipe() {
        this.hideRag();
        this.wipeProgress = 0;
        this.reflection.setVisible(false);

        // Time advances
        this.timeUntilClose -= 10;
        this.gameState.wipeCount++;

        // Show Easy's reflection
        this.showFloatingText('...', 220, 145, 0xffc0cb);

        // Advance visitor if needed
        if (this.visitorState === 'mixing') {
            this.advanceVisitorState();
        }

        // Random event check
        if (Math.random() < 0.3) {
            this.triggerRandomEvent();
        }
    }

    // === EVENT SYSTEM ===

    createEventSystem() {
        this.currentEvent = null;
        this.eventIndicator = null;
    }

    updateVenue() {
        // Ambient animations
        this.dustParticles.forEach(p => {
            p.sprite.y -= p.speed;
            p.sprite.x += Math.sin(this.time.now / 1000 + p.amp) * 0.1;

            if (p.sprite.y < 0) {
                p.sprite.y = 130;
                p.sprite.x = Phaser.Math.Between(20, 300);
            }
        });

        // Stage light pulse
        const pulse = 0.05 + Math.sin(this.time.now / 500) * 0.05;
        this.stageLight.setAlpha(pulse);
    }

    triggerRandomEvent() {
        const event = getRandomEvent();
        if (!event) return;

        this.currentEvent = event;

        // Show event indicator
        if (this.eventIndicator) this.eventIndicator.destroy();

        const indicatorX = event.location === 'vip' ? 280 : (event.location === 'stage' ? 160 : 40);
        const indicatorY = event.location === 'all' ? 90 : 50;

        this.eventIndicator = this.add.circle(indicatorX, indicatorY, 8, event.visual.color, 0.8);
        this.eventIndicator.setDepth(8);
        this.eventIndicator.setInteractive({ useHandCursor: true });

        this.eventIndicator.on('pointerdown', () => {
            this.showEventDetail(event);
        });

        // Auto-remove after time
        this.time.delayedCall(8000, () => {
            if (this.eventIndicator) {
                this.eventIndicator.destroy();
                this.eventIndicator = null;
            }
        });
    }

    showEventDetail(event) {
        // Create overlay
        const overlay = this.add.rectangle(160, 90, 280, 100, 0x1a0a24, 0.95);
        overlay.setDepth(30);

        const title = this.add.text(160, 50, event.title, {
            fontFamily: 'VT323',
            fontSize: '18px',
            fill: '#ff69b4'
        }).setOrigin(0.5).setDepth(31);

        const desc = this.add.text(160, 75, event.description, {
            fontFamily: 'VT323',
            fontSize: '12px',
            fill: '#ffffff',
            align: 'center',
            wordWrap: { width: 250 }
        }).setOrigin(0.5).setDepth(31);

        // Random dialogue
        const dialogue = Phaser.Utils.Array.GetRandom(event.dialogue);
        const dialText = this.add.text(160, 110, dialogue, {
            fontFamily: 'VT323',
            fontSize: '11px',
            fill: '#aaaaaa',
            fontStyle: 'italic'
        }).setOrigin(0.5).setDepth(31);

        // Close button
        const closeBtn = this.add.text(160, 140, '[CLOSE]', {
            fontFamily: 'VT323',
            fontSize: '12px',
            fill: '#ff69b4',
            backgroundColor: '#2d1b3d',
            padding: { x: 8, y: 4 }
        }).setOrigin(0.5).setDepth(31);
        closeBtn.setInteractive({ useHandCursor: true });
        closeBtn.on('pointerdown', () => {
            overlay.destroy();
            title.destroy();
            desc.destroy();
            dialText.destroy();
            closeBtn.destroy();
            if (this.eventIndicator) {
                this.eventIndicator.destroy();
                this.eventIndicator = null;
            }
        });

        // Track discovery
        if (!this.gameState.discoveries.includes(event.id)) {
            this.gameState.discoveries.push(event.id);
        }
    }

    // === EXPRESSION SYSTEM ===

    selectExpression(expression, sprite) {
        this.currentExpression = expression;
        this.gameState.expression = expression;

        // Update hands sprite
        this.hands.setTexture(sprite);

        // Highlight selected button
        this.expressionButtons.forEach(btn => {
            if (btn.getData('expression') === expression) {
                btn.setFill('#ff69b4');
            } else {
                btn.setFill('#aaaaaa');
            }
        });

        // If visitor is responding, advance state with expression
        if (this.visitorState === 'responding') {
            this.time.delayedCall(500, () => {
                this.advanceVisitorState();
            });
        }
    }

    // === UTILITY ===

    showFloatingText(text, x, y, color) {
        const txt = this.add.text(x, y, text, {
            fontFamily: 'VT323',
            fontSize: '14px',
            fill: '#' + color.toString(16).padStart(6, '0')
        }).setOrigin(0.5).setDepth(25);

        this.tweens.add({
            targets: txt,
            y: y - 30,
            alpha: 0,
            duration: 1500,
            ease: 'Power2',
            onComplete: () => txt.destroy()
        });
    }

    // === END NIGHT ===

    endNight() {
        this.scene.start('EndNightScene');
    }
}
