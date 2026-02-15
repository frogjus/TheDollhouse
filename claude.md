# THE DOLLHOUSE: LAST CALL

## What This Is

A perverse dystopia. A bartending game set in a venue called The Dollhouse where dolls perform, serve, and are served. You play as **Easy**, a bartender. You mix drinks, read people, wipe the bar, and witness what happens in the venue around you.

## Core Philosophy: Complicity

The Dollhouse is about complicity. The player is not the hero. Not the villain. They're the bartender — they pour drinks for the system. They serve the people who consume the dolls, and the dolls who are being consumed. They wipe the bar and the night continues. Their role is maintenance: they keep the machine running smoothly.

**The player walks away feeling they participated.** They kept the Dollhouse running. They can't pretend they didn't enjoy parts of it. The game doesn't need a cutscene to say "you're complicit" — the act of dragging a bottle to a shaker and handing it to someone who trusts you IS the statement.

## Design Decisions

### Dolls Are Mirrors

Dolls are the performers, the regulars, the ones who live inside the Dollhouse. They are beautiful. They are objects of desire and subjects of sympathy. The tension between those two things is the entire game.

**Every doll reflects the player's choices back.** One shows you your tenderness. One shows you your cruelty. One shows you your indifference. Not through branching narrative — through how they respond to the drink you chose and the face you made while serving it.

### Sexuality Is Economy, Not Content

The Dollhouse runs on desire. But the game doesn't show you sex — it shows you the economy around sex. The anticipation. The transaction. The aftermath. A hand that lingers. A door that opens to the VIP room and closes.

**What you don't see is louder than what you see.**

Sexy means charged, not graphic. Implication, tension, gesture. A slow sip. A look that lingers. The way someone says "don't stop."

### The Bar Is a Confessional

People tell bartenders things. They order a drink that says something about who they are. The drink isn't really about mixing ingredients — it's about reading a person and deciding what to give them. A kindness, a confrontation, a numbing. The bar counter is the boundary between you and the world, and every interaction crosses it or doesn't.

### The Bar Needs Reconceptualization (Open)

The bar itself is not just furniture. Ideas being explored:
- **The bar is alive** — the counter is skin, the bottles are organs, wiping is touching, the Dollhouse is a body and you're inside it
- **You ARE the bar** — Easy isn't a person behind a counter, Easy is the interface, dolls approach and you dispense, the perversion is that furniture has feelings
- **Bar as ritual space** — every action is ritualistic, pouring is anointing, mixing is alchemy, serving is communion, the bar is an altar

The conventional game says: you're a person in a place. The perverse game says: the boundary between you, the place, and the people is not where you think it is.

**This is still being decided.**

### Tight, Not Big

The game doesn't need to be big. It needs to be tight. A few dolls, a few ingredients, a few nights. Every piece echoing off every other piece. Every system earns its place. If a feature cannot justify itself in one sentence, it does not belong.

### Relationality

Nothing exists in isolation. Every design choice is defined by what it touches:
- A drink is meaningless without the person drinking it
- An expression is meaningless without the visitor reacting to it
- A venue event is meaningless without the overhear fragments contextualising it
- The bar wipe is meaningless without the reflection it reveals

When adding anything, ask: **what does this relate to? What changes because this exists?**

## Technical Decisions

- **Engine**: Phaser 3 — best for pixel art + custom sprite pipeline, handles sprite sheet loading, frame animation, crisp nearest-neighbor scaling, pixelArt mode
- **Sprite pipeline**: Start procedural, swap in real art later — real sprites at native resolution, Phaser scales everything up clean
- **No build step**: Browser-based, vanilla JS
- **Palette**: Dark purples, hot pinks, golds, deep blacks. Neon through smoke. Lo-fi cabaret.

## Open Questions

- **Resolution**: 320x180 was the prototype default, but not yet decided for the rebuild. Options discussed: 320x180 (every pixel precious, forces economy), 480x270 (more room for detail), 384x216 (middle ground)
- **Opening moment**: What does the player see first? Options discussed: the empty bar (you're already inside, no title screen), title then bar, or a slow reveal (black, pink light bleeding in, the bar materialises around you)
- **What the bar actually IS**: See "The Bar Needs Reconceptualization" above

## When Making Changes

1. **Justify it.** What does this add to the experience? What does it relate to?
2. **Keep it small.** One new thing per change. No feature creep.
3. **Make it look good.** If it doesn't serve the visual mood, rethink it.
4. **Test the feel.** Does it feel like a night at The Dollhouse? Smoky, intimate, slightly wrong?
5. **Respect the palette.** New colours must have a reason.
