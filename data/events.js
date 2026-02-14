// Background Events for THE DOLLHOUSE: LAST CALL

const VENUE_EVENTS = {
    lacey_serves: {
        id: 'lacey_serves',
        title: 'Lacey at the Stage',
        description: 'Lacey serves a new customer on the main stage. Classic routine.',
        location: 'stage',
        visual: {
            color: 0xff69b4,
            sprite: null,
            animation: 'pulse'
        },
        dialogue: [
            "Lacey's got a new one tonight. Watch and learn.",
            "She makes it look so easy. Years of practice.",
            "The customers love her. Who wouldn't?"
        ],
        clickable: true,
        rarity: 0.3
    },

    modification: {
        id: 'modification',
        title: 'Modification Show',
        description: 'Someone gets a modification on stage. The crowd watches in silence.',
        location: 'stage',
        visual: {
            color: 0x00ffff,
            sprite: null,
            animation: 'flash'
        },
        dialogue: [
            "A modification. Painful but beautiful.",
            "They say it doesn't hurt after the first few times.",
            "This is what we do. We change. We improve."
        ],
        clickable: true,
        rarity: 0.2
    },

    pretty_fingers: {
        id: 'pretty_fingers',
        title: "Pretty's Fingers",
        description: "Pretty taps her fingers on the bar. A rhythm only she knows.",
        location: 'display',
        visual: {
            color: 0xffd700,
            sprite: null,
            animation: 'tap'
        },
        dialogue: [
            "Pretty's nervous. That tapping means something's up.",
            "She counts the seconds. Always counting.",
            "Fingers tell stories. Learn to read them."
        ],
        clickable: true,
        rarity: 0.25
    },

    doll_walks: {
        id: 'doll_walks',
        title: 'Evening Stroll',
        description: 'A doll walks past, heading to the VIP room.',
        location: 'background',
        visual: {
            color: 0xffffff,
            sprite: null,
            animation: 'walk'
        },
        dialogue: [
            "Going to the VIP room. Private show.",
            "They always come back different. Always.",
            "Don't stare. It's rude."
        ],
        clickable: false,
        rarity: 0.4
    },

    lights_flicker: {
        id: 'lights_flicker',
        title: 'Power Fluctuation',
        description: 'The lights flicker briefly. Someone curses in the dark.',
        location: 'all',
        visual: {
            color: 0xffff00,
            sprite: null,
            animation: 'flicker'
        },
        dialogue: [
            "Power's unstable tonight. Happens sometimes.",
            "Don't worry. It'll pass.",
            "The generators are old. But they work."
        ],
        clickable: false,
        rarity: 0.5
    },

    quiet_corner: {
        id: 'quiet_corner',
        title: 'Quiet in the Corner',
        description: 'Two dolls sit in silence in the corner booth.',
        location: 'background',
        visual: {
            color: 0x888888,
            sprite: null,
            animation: 'still'
        },
        dialogue: [
            "Some conversations don't need words.",
            "They've been through a lot together. You can tell.",
            "The quiet ones know the most."
        ],
        clickable: true,
        rarity: 0.35
    },

    drunk_customer: {
        id: 'drunk_customer',
        title: 'One Too Many',
        description: 'A customer stumbles, caught by a nearby doll.',
        location: 'background',
        visual: {
            color: 0xff0000,
            sprite: null,
            animation: 'stumble'
        },
        dialogue: [
            "Too much too fast. Never learn.",
            "Someone's had a long night.",
            "Get them some water. And a napkin."
        ],
        clickable: true,
        rarity: 0.25
    },

    vip_door_opens: {
        id: 'vip_door_opens',
        title: 'VIP Door',
        description: 'The VIP room door opens. A glimpse of what lies within.',
        location: 'vip',
        visual: {
            color: 0xff1493,
            sprite: null,
            animation: 'glow'
        },
        dialogue: [
            "VIP room. Where the real business happens.",
            "They pay extra for privacy. And pain.",
            "Some doors shouldn't be opened. But we do anyway."
        ],
        clickable: true,
        rarity: 0.15
    }
};

// Get random event (weighted by rarity)
function getRandomEvent() {
    const events = Object.values(VENUE_EVENTS);
    const roll = Math.random();

    // Filter by rarity threshold
    const available = events.filter(e => e.rarity >= roll);
    if (available.length === 0) return null;

    return available[Math.floor(Math.random() * available.length)];
}

// Get all events for a specific location
function getEventsByLocation(location) {
    return Object.values(VENUE_EVENTS).filter(e => e.location === location || e.location === 'all');
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { VENUE_EVENTS, getRandomEvent, getEventsByLocation };
}
