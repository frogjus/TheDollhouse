// Ingredient definitions for THE DOLLHOUSE: LAST CALL

const INGREDIENTS = {
    standard: {
        id: 'standard',
        name: 'Standard Fluid',
        color: 0xFFFFFF,
        hex: '#FFFFFF',
        vibe: 'neutral',
        description: 'The baseline. Safe, predictable.'
    },
    honey: {
        id: 'honey',
        name: 'Synth Honey',
        color: 0xFFD700,
        hex: '#FFD700',
        vibe: 'warmth',
        description: 'Sweetness with a synthetic aftertaste.'
    },
    bitter: {
        id: 'bitter',
        name: 'Bitter Root',
        color: 0x8B0000,
        hex: '#8B0000',
        vibe: 'edge',
        description: 'Bitter. Stings on the way down.'
    },
    velvet: {
        id: 'velvet',
        name: 'Velvet Drop',
        color: 0xFF69B4,
        hex: '#FF69B4',
        vibe: 'intimate',
        description: 'Smooth. Too smooth.'
    },
    null: {
        id: 'null',
        name: 'Null Shot',
        color: 0x333333,
        hex: '#333333',
        vibe: 'numbing',
        description: 'Takes the edge off. And everything else.'
    },
    spark: {
        id: 'spark',
        name: 'Spark Dust',
        color: 0x00BFFF,
        hex: '#00BFFF',
        vibe: 'energy',
        description: 'Buzz. Spark. Wake up.'
    }
};

// Recipe detection - returns effect string based on ingredient combo
function detectRecipe(ingredients) {
    if (!ingredients || ingredients.length === 0) {
        return { effect: 'none', vibe: 'neutral', name: 'Empty' };
    }

    // Sort to normalize order
    const sorted = [...ingredients].sort();
    const combo = sorted.join('+');

    // Recipe definitions
    const recipes = {
        // Safe mixes
        'standard+standard': { effect: 'safe', vibe: 'neutral', name: 'The Baseline' },
        'standard': { effect: 'safe', vibe: 'neutral', name: 'Straight Standard' },

        // Warm mixes
        'honey+velvet': { effect: 'open_up', vibe: 'warmth', name: 'Comfort' },
        'honey+standard': { effect: 'warm', vibe: 'warmth', name: 'Honey Standard' },

        // Edge mixes
        'bitter+spark': { effect: 'confront', vibe: 'edge', name: 'Pick Me Up' },
        'bitter+velvet': { effect: 'complicated', vibe: 'edge', name: 'Bittersweet' },
        'bitter+standard': { effect: 'bitter', vibe: 'edge', name: 'The Sting' },

        // Intimate mixes
        'velvet+velvet': { effect: 'intimate', vibe: 'intimate', name: 'Velvet Sunset' },
        'velvet+spark': { effect: 'buzz', vibe: 'energy', name: 'Party Shot' },

        // Numbing mixes
        'null+standard': { effect: 'quiet', vibe: 'numbing', name: 'Silence' },
        'null+honey': { effect: 'numb_warm', vibe: 'numbing', name: 'Fade Out' },
        'null+bitter': { effect: 'numb_edge', vibe: 'numbing', name: 'Dark Quiet' },
        'null+velvet': { effect: 'sleepy', vibe: 'numbing', name: 'Drift Off' },
        'null+spark': { effect: 'jolt', vibe: 'numbing', name: 'Bad Idea' },

        // Energy mixes
        'spark+spark': { effect: 'hyper', vibe: 'energy', name: 'Double Spark' },
        'spark+standard': { effect: 'energy', vibe: 'energy', name: 'Buzz Standard' }
    };

    // Check exact match
    if (recipes[combo]) {
        return recipes[combo];
    }

    // Fallback: use dominant vibe
    const vibes = ingredients.map(i => INGREDIENTS[i].vibe);
    const dominantVibe = vibes.sort((a, b) =>
        vibes.filter(v => v === a).length - vibes.filter(v => v === b).length
    ).pop();

    return {
        effect: 'unknown',
        vibe: dominantVibe,
        name: 'Experimental Mix'
    };
}

// Blend colors for shaker display
function blendColors(ingredients) {
    if (!ingredients || ingredients.length === 0) {
        return 0x666666;
    }

    let r = 0, g = 0, b = 0;
    ingredients.forEach(id => {
        const color = INGREDIENTS[id].color;
        r += (color >> 16) & 0xFF;
        g += (color >> 8) & 0xFF;
        b += color & 0xFF;
    });

    r = Math.floor(r / ingredients.length);
    g = Math.floor(g / ingredients.length);
    b = Math.floor(b / ingredients.length);

    return (r << 16) | (g << 8) | b;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { INGREDIENTS, detectRecipe, blendColors };
}
