/**
 * Polyomino Item Database & Effect Bank
 * 
 * ====================================================================
 *                          EFFECT BANK
 * ====================================================================
 * Copy and paste these effect objects into the 'effects' array of any
 * item below. Modify the values as needed.
 * 
 * ---
 * 
 * 1. Add or Remove a Resource:
 *    - 'resource' can be: 'coins', 'crimson', 'verisium', 'petamber', 'richore', 'starite', 'sand', 'workers'.
 *    - Use a positive 'amount' to add, and a negative 'amount' to remove.
 * 
 *    { type: 'add_resource', resource: 'sand', amount: 500 },
 *    { type: 'add_resource', resource: 'workers', amount: -10 },
 * 
 * ---
 * 
 * 2. Unlock a Specific Building Slot:
 *    - 'slotId' is the number of the building slot to unlock (e.g., 3).
 * 
 *    { type: 'unlock_slot', slotId: 3 },
 * 
 * ---
 * 
 * 3. Unlock Building Slots by Type:
 *    - 'slotType' can be: 'military', 'economic', 'utility'.
 *    - 'count' is the number of slots of that type to unlock.
 * 
 *    { type: 'unlock_slots_by_type', slotType: 'military', count: 1 },
 * 
 * ---
 * 
 * 4. Flavor Text (No direct game effect, but is logged):
 *    - 'text' is the custom message you want to display.
 * 
 *    { type: 'flavor_text', text: 'The ancient runes glow with a faint light.' },
 * 
 * ---
 * 
 * 5. Show in Log (Optional):
 *    - By default, all effects are shown in the "Active Effects" log.
 *    - To hide an effect from the log, add `showInLog: false`.
 *    - The effect will still happen, it just won't be listed permanently.
 * 
 *    { type: 'add_resource', resource: 'sand', amount: 50, showInLog: false },
 * 
 * ---
 * 
 * 6. Does Not Consume Charge (Optional):
 *    - Add `doesNotConsumeCharge: true` to the root of an item object (outside the 'effects' array).
 *    - When sacrificed, this item will not use up one of the available sacrifice charges.
 * 
 *    {
 *        id: 'free-item',
 *        name: 'Free Item',
 *        doesNotConsumeCharge: true, // Add this line
 *        effects: [ ... ]
 *    },
 * 
 * ====================================================================
 */

const POLYOMINO_DATABASE = [
    {
        id: 'bone',
        name: 'Bone',
        image: 'images/polyominoes/bone.png',
        effects: [
            { type: 'add_resource', resource: 'sand', amount: 150, showInLog: false },
            { type: 'flavor_text', text: 'Double the Terrain Card bonus.' },
        ]
    },
    {
        id: 'towereffect',
        name: 'Sandstorm Tower Effect',
        image: 'images/polyominoes/bowl.png',
        doesNotConsumeCharge: true, // This item will not use a sacrifice charge
        effects: [
            { type: 'flavor_text', text: 'Reroll costs are halved.' }
        ]
    },
    {
        id: 'leather',
        name: 'Leather',
        image: 'images/polyominoes/leather.png',
        effects: [
            { type: 'increase_sacrifice_limit', amount: 3 }
        ]
    },
    {
        id: 'paper',
        name: 'Paper',
        image: 'images/polyominoes/paper.png',
        effects: [
            { type: 'flavor_text', text: 'Convert all maps in nearby Forest Regions into: Seepage.' }
        ]
    },
    {
        id: 'rope',
        name: 'Rope',
        image: 'images/polyominoes/rope.png',
        effects: [
            { type: 'increase_sacrifice_limit', amount: 1 },
            { type: 'unlock_slots_by_type', slotType: 'military', count: 1 },
        ]
    },
    {
        id: 'sage',
        name: 'Sage',
        image: 'images/polyominoes/sageburn.png',
        effects: [
            { type: 'add_resource', resource: 'starite', amount: 100, showInLog: false }, 
            { type: 'unlock_slots_by_type', slotType: 'utility', count: 2 },
        ]
    },
    {
        id: 'skull',
        name: 'Skull',
        image: 'images/polyominoes/skull.png',
        effects: [
           { type: 'flavor_text', text: '+30% to upkeep cost for all buildings.' },
           { type: 'flavor_text', text: '+100% Housing from constructed buildings.'}
        ]
    },
    {
        id: 'heart',
        name: 'Heart',
        image: 'images/polyominoes/heart.png',
        effects: [
            { type: 'flavor_text', text: 'May construct the Mage Tower in Utility Build Sites.'}
        ]
    },
    {
        id: 'bag',
        name: 'Bag',
        image: 'images/polyominoes/bag.png',
        effects: [
            { type: 'add_resource', resource: 'coins', amount: 10000, showInLog: false }, 
            { type: 'flavor_text', text: '+100% Ore Production from Military Buildings.'}
        ]
    },
    {
        id: 'knife',
        name: 'Knife',
        image: 'images/polyominoes/knife.png',
        effects: [

            { type: 'flavor_text', text: 'Gain an Atlas Tree Skill Point.', showInLog: false}

        ]
    },
    {
        id: 'book',
        name: 'Book',
        image: 'images/polyominoes/book.png',
        effects: [
            { type: 'add_resource', resource: 'sand', amount: 300, showInLog: false },
            { type: 'flavor_text', text: '+50% Tower Vision Range.'}
        ]
    },
    {
        id: 'snake',
        name: 'Snake',
        image: 'images/polyominoes/snake.png',
        effects: [
            { type: 'flavor_text', text: '50% reduced costs for Utility Buildings.'}

        ]
    },
];

/**
 * Add your new polyomino items here following the same format:
 * 
 * {
 *     id: 'unique-item-id',
 *     name: 'Display Name',
 *     symbol: '🔥', // Keep as fallback
 *     imagePath: 'images/polyominoes/your-item.png',
 *     color: '#ff5722', // Hex color for the item background
 *     shape: [[0, 0], [0, 1], [1, 0]], // Array of [x, y] coordinates
 *     effects: [
 *         'Effect description 1',
 *         'Effect description 2',
 *         'Effect description 3'
 *     ]
 * }
 */