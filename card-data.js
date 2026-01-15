/**
 * Card Database - Image Pool System
 * 
 * To add new cards:
 * 1. Place your card image in the 'images/cards/' folder
 * 2. Add the filename to the CARD_IMAGE_POOL array below
 * 3. The system will automatically assign random effects
 * 
 * Image requirements:
 * - Format: PNG, JPG, or GIF
 * - Recommended size: 300x400px or similar aspect ratio
 * - Name your files descriptively (e.g., "fire-dragon.png", "ice-castle.jpg")
 */

const CARD_IMAGE_POOL = [
    // Add your card image filenames here
    
    'desert-maxresfire.png',
    'desert-mf.png',
    'desert-moveattack.png',
    'forest-regen.png',
    'forest-spelldamage.png',
    'forest-stun.png',
    'grass-density.png',
    // --- START: FILE REMOVAL ---
    // 'grass-petamber.png', // This file does not exist and causes errors.
    // --- END: FILE REMOVAL ---
    'grass-physdmg.png',
    'mountain-chaos.png',
    'mountain-maxlife.png',
    'mountain-move.png', 
  
];

/**
 * Card Effects Pool - Random effects assigned to images
 */
const CARD_EFFECTS_POOL = [
    // Combat Effects
    'Deals 3 damage to target enemy',
    'Heals 2 HP to all allies', 
    'Grants +2 attack for 3 turns',
    'Provides +1 armor permanently',
    'Stuns target for 1 turn',
    'Inflicts poison (1 damage/turn for 3 turns)',
    'Burns target for 2 fire damage/turn',
    'Freezes target, skipping their next turn',
    'Reflects next attack back at attacker',
    'Grants immunity to next spell',
    
    // Movement Effects
    'Teleports unit to any tile',
    'Pushes all enemies back 2 spaces',
    'Grants flight for 2 turns',
    'Increases movement by +1 permanently',
    'Swaps positions with target unit',
    'Creates a bridge over water/gaps',
    'Allows movement through enemies',
    'Doubles movement speed this turn',
    
    // Resource Effects
    '+10 petamber income per turn',
    '+5 coins production boost',
    '+3 crimson quarrying bonus',
    '+2 richore generation increase',
    '+1 starite mining yield',
    'Reduces all building costs by 15%',
    'Generates random resource bundle',
    'Converts 1 resource type to another',
    
    // Building Effects
    'Unlocks next building slot',
    'Upgrades random building +1 level',
    'Buildings produce 25% faster',
    'Defensive structures gain +1 range',
    'Economic buildings generate +2 resources',
    'Reduces construction time by half',
    'Buildings become immune to damage',
    'Spawns temporary defensive tower',
    
    // Envverisiummental Effects
    'Changes terrain type in 3x3 area',
    'Creates forest: +1 coins/turn',
    'Forms mountain: blocks enemy movement',
    'Generates lake: provides water source',
    'Summons fog: reduces enemy vision',
    'Clear weather: +1 to all production',
    'Earthquake: 1 damage to all ground units',
    'Blessing: all units gain +1 to all stats',
    
    // Magical Effects
    'Casts random spell on random target',
    'Summons elemental ally for 5 turns',
    'Creates magical barrier (blocks 3 attacks)',
    'Enchants weapons: +1 magic damage',
    'Dispels all magical effects in area',
    'Opens portal for instant reinforcements',
    'Time magic: gain extra turn',
    'Reveals all hidden enemy units',
    
    // Special Terrain Effects
    'Volcanic eruption: 2 damage in large area',
    'Ice age: freezes all water tiles',
    'Sandstorm: reduces visibility and movement',
    'Aurora: doubles mana regeneration',
    'Meteor shower: random damage across map',
    'Earthquake: creates new mountain ranges',
    'Flood: converts land to water temporarily',
    'Drought: reduces richore production for 5 turns'
];

/**
 * Card Name Generator - Creates names based on image filename
 */
function generateCardName(filename) {
    // Remove file extension and replace dashes/underscores with spaces
    let name = filename.replace(/\.(png|jpg|jpeg|gif)$/i, '');
    name = name.replace(/[-_]/g, ' ');
    
    // Capitalize each word
    name = name.replace(/\b\w+/g, function(word) {
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    });
    
    return name;
}

/**
 * Custom popup image mapping for cards that don't follow the standard naming pattern
 */
const CUSTOM_POPUP_MAPPING = {

    'desert-maxresfire.png': 'popoutdesert.png',
    'desert-mf.png': 'popoutdesert.png',
    'desert-moveattack.png': 'popoutdesert.png',
    'forest-regen.png': 'popoutforest.png',
    'forest-spelldamage.png': 'popoutforest.png',
    'forest-stun.png': 'popoutforest.png',
    'grass-density.png': 'popoutgrasslands.png',
    'grass-petamber.png': 'popoutgrasslands.png',
    'grass-physdmg.png': 'popoutgrasslands.png',
    'mountain-chaos.png': 'popoutmountain.png',
    'mountain-maxlife.png': 'popoutmountain.png',
    'mountain-move.png': 'popoutmountain.png',
    // Add more custom mappings here if needed
    // 'cardname.png': 'custom-popup-name.png',
};

/**
 * Generate Card Database from Image Pool
 */
function generateCardDatabase() {
    const cardDatabase = [];
    
    CARD_IMAGE_POOL.forEach((filename, index) => {
        // Check if there's a custom popup mapping
        const customPopupImage = CUSTOM_POPUP_MAPPING[filename];
        let detailImagePath;
        
        if (customPopupImage) {
            detailImagePath = `images/card-details/${customPopupImage}`;
        } else {
            // Use standard naming pattern
            detailImagePath = `images/card-details/${filename.replace(/\.(png|jpg|jpeg|gif)$/i, '')}-detail.png`;
        }
        
        const card = {
            id: `card-${index + 1}`,
            name: generateCardName(filename),
            imagePath: `images/cards/${filename}`,
            detailImagePath: detailImagePath,  // Use the custom or standard path
            fallbackSymbol: '🎴',
            filename: filename,
            type: 'terrain',
            effects: []
        };
        
        // Assign 3-5 random effects to each card
        const numEffects = Math.floor(Math.random() * 3) + 3; // 3-5 effects
        const shuffledEffects = [...CARD_EFFECTS_POOL].sort(() => 0.5 - Math.random());
        card.effects = shuffledEffects.slice(0, numEffects);
        
        cardDatabase.push(card);
    });
    
    return cardDatabase;
}

// Generate the card database from your image pool
const CARD_DATABASE = generateCardDatabase();

// Console log for debugging - shows what cards were generated
console.log(`Generated ${CARD_DATABASE.length} cards from image pool:`, CARD_DATABASE.map(card => card.name));

/**
 * Instructions for adding your own cards:
 * 
 * 1. Create the folder structure:
 *    TowerReworkWebsite/
 *    └── images/
 *        ├── cards/              (create this folder)
 *        │   ├── your-card1.png  (add your images here)
 *        │   ├── your-card2.jpg
 *        │   └── etc...
 *        └── card-details/       (create this folder for detail images)
 *            ├── deserttemplate-detail.png
 *            ├── foresttemplate-detail.png
 *            ├── mountaintemplate-detail.png
 *            └── grasstemplate-detail.png
 * 
 * 2. Update the CARD_IMAGE_POOL array above with your filenames
 * 
 * 3. The system will automatically:
 *    - Generate card names from filenames
 *    - Assign random effects to each card
 *    - Handle image loading with fallbacks
 *    - Create detail image paths for popups
 * 
 * Example:
 * If you add "fire-dragon-attack.png" to the pool,
 * it will become "Fire Dragon Attack" with random effects
 * and look for "fire-dragon-attack-detail.png" for the popup
 */