/**
 * Building Database
 * 
 * To add a new building:
 * 1. Add a new object to the BUILDING_DATABASE array
 * 2. Include: id, name, imagePath, fallbackSymbol, description, costs, and buildingType
 * 3. Place the building image in the 'images/buildings/' folder
 * 
 * Building types: 'military', 'economic', 'utility'
 * Image naming convention: use the building ID + .png/.jpg
 * 
 * To add an effect on build (e.g., add housing):
 * 4. Add an 'onBuildEffects' array to the building object.
 *    - { type: 'add_resource', resource: 'workers', amount: 5 }
 *    - { type: 'add_housing', amount: 10 }
 */

const BUILDING_DATABASE = [
    // Military Buildings
    {
        id: 'Remote Fortification',
        name: 'Remote Fortification',
        imagePath: 'images/buildings/mil1.png',
        fallbackSymbol: '🗼',
        buildingType: 'military',
        description: '+50% Tower Vision Range. +5 Housing',
        costs: [
            { type: 'coins', amount: 300000, icon: '🪵'},
            { type: 'crimson', amount: 75, icon: '🪨' },
            { type: 'workers', amount: 3, icon: '⚙️' }
        ],
        onBuildEffects: [
            { type: 'add_housing', amount: 5 }
        ]
    },
    {
        id: 'barracks',
        name: 'Barracks',
        imagePath: 'images/buildings/mil2.png',
        fallbackSymbol: '🏰',
        buildingType: 'military',
        description: '+15 Housing.',
        costs: [
            
            { type: 'crimson', amount: 50, icon: '🪨' },
            { type: 'verisium', amount: 25, icon: '⚙️' },
            { type: 'coins', amount: 175, icon: '🪵', highlight: true },
            { type: 'workers', amount: 5, icon: '⚙️' }
        ],
        onBuildEffects: [
            { type: 'add_housing', amount: 15 }
        ]
    },
    {
        id: 'archery-range',
        name: 'Archery Range',
        imagePath: 'images/buildings/mil3.png',
        fallbackSymbol: '🏹',
        buildingType: 'military',
        description: '+2 Workers each Income Phase. 10% increased Physical Damage in tower-effected Regions.',
        costs: [
            
            { type: 'richore', amount: 30, icon: '🦴' },
            { type: 'verisium', amount: 15, icon: '⚙️' },
            { type: 'coins', amount: 300, icon: '🪵', highlight: true },
            { type: 'workers', amount: 6, icon: '⚙️' }
        ]
    },
    {
        id: 'guardtower',
        name: 'Guard Tower',
        imagePath: 'images/buildings/mil4.png',
        fallbackSymbol: '🧱',
        buildingType: 'military',
        description: 'Reveal the nearest unrevealed Citadel.',
        costs: [
            { type: 'coins', amount: 250000, icon: '🪵'},
            { type: 'crimson', amount: 200, icon: '🪨' },
            { type: 'verisium', amount: 100, icon: '⚙️' },
            { type: 'workers', amount: 2, icon: '⚙️' }
        ]
    },
    {
        id: 'blacksmith',
        name: 'Blacksmith',
        imagePath: 'images/buildings/mil5.png',
        fallbackSymbol: '⚒️',
        buildingType: 'military',
        description: '+20 Crimson Ore each Income Phase.',
        costs: [
            
            { type: 'richore', amount: 100, icon: '🪨' },
            { type: 'verisium', amount: 100, icon: '⚙️' },
            { type: 'coins', amount: 250, icon: '🪵', highlight: true },
            { type: 'workers', amount: 1, icon: '⚙️' }
        ]
    },
        {
        id: 'guardpost',
        name: 'Guard Post',
        imagePath: 'images/buildings/mil6.png',
        description: 'dfsaf.',
        costs: [
            { type: 'coins', amount: 60, icon: '🪵' },
            { type: 'crimson', amount: 80, icon: '🪨' },
            { type: 'verisium', amount: 50, icon: '⚙️' },
          
        ]
    },


    // Economic Buildings
    {
        id: 'farm',
        name: 'Farm',
        imagePath: 'images/buildings/econ1.png',
        fallbackSymbol: '🌾',
        buildingType: 'economic',
        description: '+1 Worker each Income Phase.',
        costs: [
            { type: 'verisium', amount: 30, icon: '🪵' },
            { type: 'coins', amount: 300, icon: '🌱', highlight:true },
            { type: 'workers', amount: 2, icon: '⚙️' }
        ]
    },
    {
        id: 'tavern',
        name: 'Tavern',
        imagePath: 'images/buildings/econ2.png',
        fallbackSymbol: '🏭',
        buildingType: 'economic',
        description: '+5 Workers. +12 Housing. +100 Coins each Income Phase.',
        costs: [
            

            { type: 'coins', amount: 400000, icon: '🪵' },
            { type: 'verisium', amount: 40, icon: '⚙️' },
            { type: 'richore', amount: 100, icon: '🪵' },

          
            
        ],
        onBuildEffects: [
            { type: 'add_resource', resource: 'workers', amount: 10 },
            { type: 'add_housing', amount: 10 }
        ]
    },
    {
        id: 'digsite',
        name: 'Dig Site',
        imagePath: 'images/buildings/econ3.png',
        fallbackSymbol: '⛏️',
        buildingType: 'economic',
        description: '+10 Petrified Amber each Income Phase.',
        costs: [
            
            { type: 'verisium', amount: 75, icon: '⚙️' },
            { type: 'coins', amount: 175, icon: '🪵', highlight: true },
            { type: 'workers', amount: 18, icon: '⚙️' }
        ]
    },
    {
        id: 'market',
        name: 'Market',
        imagePath: 'images/buildings/econ4.png',
        fallbackSymbol: '🏪',
        buildingType: 'economic',
        description: '+1000 Coins each Income Phase.',
        costs: [
            
            { type: 'crimson', amount: 100, icon: '⚙️' },
            { type: 'verisium', amount: 100, icon: '⚙️' },
            { type: 'petamber', amount: 100, icon: '💰' },
            { type: 'richore', amount: 100, icon: '⚙️' },
            { type: 'starite', amount: 100, icon: '💰' },
            { type: 'workers', amount: 20, icon: '⚙️' }
        ]
    },
    {
        id: 'stone_cutter',
        name: 'Stone Cutter',
        imagePath: 'images/buildings/econ5.png',
        fallbackSymbol: '🏬',
        buildingType: 'economic',
        description: 'Convert 10 Crimson Ore into 50 Sand each Income Phase.',
        costs: [

            { type: 'petamber', amount: 60, icon: '🪨' },
            { type: 'richore', amount: 30, icon: '🪨' },
            { type: 'coins', amount: 80, icon: '🪵', highlight: true },
            { type: 'workers', amount: 4, icon: '⚙️' }
        ]
    },
        {
        id: 'simpleshack',
        name: 'Simple Shack',
        imagePath: 'images/buildings/econ6.png',
        fallbackSymbol: '🏬',
        buildingType: 'economic',
        description: '+3 Housing',
        costs: [
            { type: 'coins', amount: 20000, icon: '🪵' },
            { type: 'crimson', amount: 25, icon: '🪨' }
        ],
        onBuildEffects: [
            { type: 'add_housing', amount: 3 }
        ]
    },


    // Utility Buildings
    {
        id: 'mage-tower',
        name: 'Mage Tower',
        imagePath: 'images/buildings/util5.png',
        fallbackSymbol: '🔮',
        buildingType: 'utility',
        description: 'Gain a random sacrifical item each Income Phase.',
        costs: [
            { type: 'richore', amount: 200, icon: '🪨' },
            { type: 'starite', amount: 100, icon: '💎' },
            { type: 'petamber', amount: 200, icon: '💰', highlight: true },
            { type: 'workers', amount: 1, icon: '⚙️' }
        
        ]
    },
    {
        id: 'fortune-teller',
        name: 'Fortune Teller Hut',
        imagePath: 'images/buildings/util2.png',
        fallbackSymbol: '⚒️',
        buildingType: 'utility',
        description: 'Produces 10 Starite each Income Phase.',
        costs: [
            { type: 'coins', amount: 400000, icon: '🪨' },
            { type: 'richore', amount: 100, icon: '⚙️' },
            { type: 'coins', amount: 2500, icon: '⚫', highlight: true },
            { type: 'workers', amount: 1, icon: '⚙️' }
        
        ]
    },
    {
        id: 'temple',
        name: 'Temple',
        imagePath: 'images/buildings/util3.png',
        fallbackSymbol: '⛪',
        buildingType: 'utility',
        description: 'Maps in every affected Region are randomly set to a single selection from you Map Pool.',
        costs: [

            { type: 'coins', amount: 100000, icon: '⚙️' },
            { type: 'crimson', amount: 200, icon: '🪨' },
            { type: 'petamber', amount: 100, icon: '💰' },
            { type: 'starite', amount: 25, icon: '💎' },
            { type: 'workers', amount: 2, icon: '⚙️' } 

        ]
    },
    {
        id: 'library',
        name: 'Library',
        imagePath: 'images/buildings/util4.png',
        fallbackSymbol: '📚',
        buildingType: 'utility',
        description: 'Establish a Teleportation Link to the closest unrevealed Teleporter.',
        costs: [
            { type: 'coins', amount: 500000, icon: '🪵' },
            { type: 'petamber', amount: 30, icon: '💰' },
            { type: 'starite', amount: 45, icon: '💎' },
            { type: 'workers', amount: 1, icon: '⚙️' }
        ]
    },
//     {
//         id: 'stable',
//         name: 'Stable',
//         imagePath: 'images/buildings/util5.png',
//         fallbackSymbol: '🐎',
//         buildingType: 'utility',
//         description: 'Housing for horses and cavalry units. Enables mounted unit recruitment and improves their speed.',
//         costs: [
//             { type: 'coins', amount: 100, icon: '🪵' },
//             { type: 'leather', amount: 50, icon: '🦴' },
//             { type: 'petamber', amount: 60, icon: '💰' }
//         ]
//     }
];

/**
 * Add your new buildings here following the same format:
 * 
 * {
 *     id: 'unique-building-id',
 *     name: 'Display Name',
 *     imagePath: 'images/buildings/your-image.png',
 *     fallbackSymbol: '🏠', // Emoji shown if image fails to load
 *     buildingType: 'military', // 'military', 'economic', or 'utility'
 *     description: 'Detailed description of what this building does and its benefits.',
 *     costs: [
 *         { type: 'resource-type', amount: 50, icon: '🪵' },
 *         { type: 'another-resource', amount: 25, icon: '🪨', highlight: true } // Add highlight: true to make the cost red
 *     ]
 * }
 */