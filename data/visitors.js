// Night 1 Visitor Scripts for THE DOLLHOUSE: LAST CALL

const VISITORS = {
    host: {
        id: 'host',
        name: 'The Host',
        portrait: 'portrait_host',
        description: 'Your manager. Always watching.',
        greeting: "Welcome to your first shift, Easy. Try not to break anything.",
        order: "I'll have the usual. Standard. You can't mess that up.",
        dialogue: {
            arrival: [
                "The night is young. Let's see what you've got.",
                "Remember: the customers aren't always right. But they're always here.",
                "Quiet tonight. Don't get used to it."
            ],
            mixing: [
                "Take your time. Rush jobs show.",
                "The shaker's on the left. Glass on the right.",
                "Any drink works for me. Keep it simple."
            ],
            drinking: [
                "Not bad. For a first try.",
                "The baseline. Reliable. You'll need that.",
                "We all start somewhere."
            ],
            leaving: [
                "Shift's over. Go home, get rest.",
                "Tomorrow's another night. Try not to burn the place down.",
                "See you next time, Easy."
            ]
        },
        preferences: {
            liked: ['standard', 'honey+standard'],
            disliked: ['null+spark'],
            special: []
        }
    },

    poupee: {
        id: 'poupee',
        name: 'Poupée',
        portrait: 'portrait_poupee',
        description: 'A regular. Something is always wrong.',
        greeting: "...",
        order: "Surprise me. I trust your... judgment.",
        dialogue: {
            arrival: [
                "They told me you'd be here tonight.",
                "I wasn't going to come. But... here I am.",
                "Do I know you? I feel like I should know you."
            ],
            mixing: [
                "Whatever you're making... make it strong.",
                "I can watch you all night. You're interesting.",
                "Don't mess it up. Please."
            ],
            drinking: {
                // Based on drink effect
                open_up: [
                    "Oh. That's... that's nice. Thank you.",
                    "I didn't expect... this. Thank you, bartender.",
                    "You actually listened. Not many do."
                ],
                warm: [
                    "It's warm. Like... like before.",
                    "This taste. I remember this taste.",
                    "Sweet. Too sweet. But thank you."
                ],
                intimate: [
                    "*She takes a slow sip* You know what I needed.",
                    "How did you know? No, don't answer.",
                    "*Her hand touches yours briefly* Just... don't stop."
                ],
                confront: [
                    "What is THIS? Too much. Too much!",
                    "*She pushes the glass away* Are you trying to hurt me?",
                    "Why? Why would you give me this?"
                ],
                quiet: [
                    "*She drinks in silence* That's what I needed.",
                    "Thank you. Just... thank you.",
                    "*Nods slowly* Yes. This is fine."
                ],
                default: [
                    "It's fine. Just... fine.",
                    "Thank you. That's all.",
                    "Adequate. You can go now."
                ]
            },
            leaving: [
                "I'll see you again. I know I will.",
                "You're different. Different isn't bad.",
                "Don't forget me. Please."
            ]
        },
        preferences: {
            liked: ['velvet+velvet', 'honey+velvet', 'velvet+spark'],
            disliked: ['bitter+spark', 'null+bitter'],
            special: ['open_up', 'warm', 'intimate']
        }
    },

    regular: {
        id: 'regular',
        name: 'Client #7',
        portrait: 'portrait_regular',
        description: 'A paying customer. Wants what he wants.',
        greeting: "Hey, new guy. Let's see what you've got.",
        order: "I'll have... something with a kick. Make it fast.",
        dialogue: {
            arrival: [
                "Finally! I've been waiting all day for a drink.",
                "You the new bartender? About time they replaced the last one.",
                "Don't waste my time with small talk. Just pour."
            ],
            mixing: [
                "Hey! Hurry up! I ain't got all night!",
                "Is that how you shake? My grandmother shakes better than that!",
                "More alcohol! That's all that matters!"
            ],
            drinking: {
                // Based on drink effect
                energy: [
                    "NOW we're talking! That's the good stuff!",
                    "Ha! You can actually make a drink! My bad, bartender.",
                    "Perfect. Just what I needed. Keep 'em coming!"
                ],
                confront: [
                    "Whoa! What's in THIS? Too spicy!",
                    "What the— are you trying to start something?",
                    "Takes no prisoners, eh? I respect that!"
                ],
                warm: [
                    "Hmm. Not bad. A little sweet for my taste but... okay.",
                    "You went easy on me? Thanks, I guess.",
                    "It's fine. Could use more kick though."
                ],
                quiet: [
                    "*Drinks silently* ...That's it?",
                    "Weak. But it'll do.",
                    "I guess that'll work. Whatever."
                ],
                intimate: [
                    "What IS this? Too fancy for me!",
                    "Are you trying to flirt or something? Cut it out.",
                    "Weird drink. I don't get it. But I'll drink it."
                ],
                default: [
                    "Acceptable. You'll do.",
                    "Not terrible. Not great. Fine.",
                    "One down. Next!"
                ]
            },
            leaving: [
                "Same time tomorrow. Don't be late!",
                "You're alright, new guy. See you around.",
                "Finally! Now I can actually enjoy my night!"
            ]
        },
        preferences: {
            liked: ['bitter+spark', 'spark+spark', 'bitter+velvet'],
            disliked: ['null+standard', 'velvet+velvet'],
            special: ['energy', 'confront']
        }
    }
};

// Get dialogue based on visitor, stage, and drink effect
function getDialogue(visitorId, stage, drinkEffect = null) {
    const visitor = VISITORS[visitorId];
    if (!visitor) return ["..."];

    const dialogues = visitor.dialogue[stage];
    if (!dialogues) return ["..."];

    // If it's the drinking stage, check for effect-specific dialogue
    if (stage === 'drinking' && drinkEffect && dialogues[drinkEffect]) {
        return dialogues[drinkEffect];
    }

    // If it's an array, pick random
    if (Array.isArray(dialogues)) {
        return dialogues;
    }

    // Default drinking response
    if (stage === 'drinking') {
        return dialogues.default || ["It's fine."];
    }

    return dialogues;
}

// Calculate how much the visitor liked the drink
function rateDrink(visitorId, drinkEffect, drinkIngredients) {
    const visitor = VISITORS[visitorId];
    if (!visitor) return 0;

    const ingredientsStr = drinkIngredients.sort().join('+');

    // Check exact liked/disliked
    if (visitor.preferences.liked.includes(ingredientsStr)) return 100;
    if (visitor.preferences.liked.includes(drinkEffect)) return 90;
    if (visitor.preferences.disliked.includes(ingredientsStr)) return 10;
    if (visitor.preferences.disliked.includes(drinkEffect)) return 20;
    if (visitor.preferences.special.includes(drinkEffect)) return 95;

    // Default rating based on vibe match
    return 50;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { VISITORS, getDialogue, rateDrink };
}
