// Overhear Text Fragments for THE DOLLHOUSE: LAST CALL

const OVERHEAR_FRAGMENTS = {
    stream_chat: [
        ">> anyone catch the show last night?",
        ">> lacey looked AMAZING tonight",
        ">> i heard there's a new bartender",
        ">> can someone tell me what time it is",
        ">> the vibes in here are immaculate",
        ">> does anyone else feel weird tonight",
        ">> i've been coming here for years",
        ">> this place hasn't changed at all",
        ">> best Dollhouse in the district",
        ">> has anyone seen Pretty lately",
        ">> the modifications are getting crazy",
        ">> i just want to forget tonight",
        ">> don't talk to me, just pour",
        ">> anyone going to the VIP later",
        ">> this song reminds me of someone"
    ],

    conversation: [
        "—tell me you didn't—",
        "—I swear I saw it—",
        "—don't let them know—",
        "—it's always been this way—",
        "—they'll find out soon—",
        "—I can't believe—",
        "—not after what happened—",
        "—the new one seems okay—",
        "—don't trust anyone here—",
        "—it's in the VIP room—",
        "—did you see her face—",
        "—they're watching us—",
        "—I used to be like you—",
        "—the bar keeps secrets—",
        "—nothing lasts forever—"
    ],

    announcements: [
        "[The Host: Last call in one hour]",
        "[System: VIP room now open]",
        "[System: Stage show in ten minutes]",
        "[The Host: behave or get out]",
        "[System: Credits accepted at all bars]",
        "[The Host: No refunds, no exceptions]",
        "[System: Enjoy your evening]",
        "[The Host: Remember the rules]",
        "[System: Modification bay available]",
        "[The Host: We open at dusk]"
    ],

    ambient: [
        "...",
        "*distant glass clinking*",
        "*muffled music from stage*",
        "*soft footsteps*",
        "*a sigh*",
        "*someone counting*",
        "*a door closing*",
        "*whispered words*",
        "*laughter fading*",
        "*the hum of the venue*",
        "*something breaking*",
        "*a chair scraping*",
        "*quiet weeping*",
        "*breathing in the dark*"
    ]
};

// Get random fragment from a category
function getFragment(category) {
    const fragments = OVERHEAR_FRAGMENTS[category];
    if (!fragments) return "...";
    return fragments[Math.floor(Math.random() * fragments.length)];
}

// Get random from all categories
function getRandomOverhear() {
    const categories = Object.keys(OVERHEAR_FRAGMENTS);
    const category = categories[Math.floor(Math.random() * categories.length)];
    return getFragment(category);
}

// Generate overhear text with proper prefix
function formatOverhear(text) {
    if (text.startsWith(">>")) return `[CHAT] ${text}`;
    if (text.startsWith("—")) return text;
    if (text.startsWith("[")) return text;
    if (text.startsWith("*")) return text;
    return text;
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = { OVERHEAR_FRAGMENTS, getFragment, getRandomOverhear, formatOverhear };
}
