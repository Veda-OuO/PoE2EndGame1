/**
 * Resource Manager System
 * Handles resource tracking, updates, and animations
 */

class ResourceManager {
    static resources = {
        coins: 692374,
        crimson: 239,
        verisium: 102,
        petamber: 194,
        richore: 78,
        starite: 41,
        sand: 15350, 
        workers: 107,
        housing: '156/158' // Stored as a string for display
    };

    // --- START: NEW IMAGE MAP ---
    /**
     * Maps resource types to their specific image filenames.
     * This solves mismatches between resource names and file names.
     */
    static resourceImageMap = {
        coins: 'coins.png',
        crimson: 'crimsoniron.png',
        verisium: 'veris.png',
        petamber: 'petrifiedamber.png',
        richore: 'stuff.png',
        starite: 'special.png',
        sand: 'sand.png',
        workers: 'workers.png',
        housing: 'housing.png'
    };
    // --- END: NEW IMAGE MAP ---

    /**
     * Initialize the resource manager
     */
    static initialize() {
        this.updateAllResourceDisplays();
    }

    /**
     * Get current amount of a resource
     */
    static getResource(resourceType) {
        return this.resources[resourceType] || 0;
    }

    /**
     * Set a resource to a specific amount
     */
    static setResource(resourceType, amount) {
        if (this.resources.hasOwnProperty(resourceType)) {
            const oldAmount = this.resources[resourceType];
            this.resources[resourceType] = Math.max(0, amount);
            this.updateResourceDisplay(resourceType, oldAmount);
        }
    }

    /**
     * Add resources (can be positive or negative for subtraction)
     */
    static addResource(resourceType, amount) {
        // Prevent math on string-based resources
        if (typeof this.resources[resourceType] === 'string') return;

        if (this.resources.hasOwnProperty(resourceType)) {
            const oldAmount = this.resources[resourceType];
            this.resources[resourceType] = Math.max(0, this.resources[resourceType] + amount);
            this.updateResourceDisplay(resourceType, oldAmount, amount > 0);
        }
    }

    /**
     * Remove resources (always subtracts)
     */
    static removeResource(resourceType, amount) {
        // Prevent math on string-based resources
        if (typeof this.resources[resourceType] === 'string') return;

        if (this.resources.hasOwnProperty(resourceType)) {
            const oldAmount = this.resources[resourceType];
            this.resources[resourceType] = Math.max(0, this.resources[resourceType] - amount);
            this.updateResourceDisplay(resourceType, oldAmount, this.resources[resourceType]);
        }
    }

    // --- START: NEW HOUSING FUNCTION ---
    /**
     * Specifically handles increasing the maximum housing capacity.
     * @param {number} amount - The amount to increase max housing by.
     */
    static addHousingCapacity(amount) {
        const housingString = this.resources.housing;
        if (typeof housingString !== 'string' || !housingString.includes('/')) return;

        let [current, max] = housingString.split('/').map(Number);
        max += amount;
        this.resources.housing = `${current}/${max}`;
        this.updateResourceDisplay('housing'); // Update display without animation
    }
    // --- END: NEW HOUSING FUNCTION ---

    // --- START: NEW METHODS ---
    /**
     * Checks if the player has enough resources for a given list of costs.
     * @param {Array} costs - An array of cost objects, e.g., [{ type: 'coins', amount: 50 }, { type: 'crimson', amount: 25 }]
     * @returns {boolean} - True if all costs can be met, false otherwise.
     */
    static hasResources(costs) {
        return costs.every(cost => {
            const resourceType = cost.type;
            const requiredAmount = cost.amount;
            return this.resources[resourceType] >= requiredAmount;
        });
    }

    /**
     * Spends a list of resources. Assumes hasResources check has already passed.
     * @param {Array} costs - An array of cost objects to spend.
     */
    static spendResources(costs) {
        costs.forEach(cost => {
            this.removeResource(cost.type, cost.amount);
        });
    }
    // --- END: NEW METHODS ---

    // --- START: NEW IMAGE PATH FUNCTION ---
    /**
     * Gets the full image path for a given resource type.
     * @param {string} resourceType - The type of the resource (e.g., 'crimson').
     * @returns {string} - The full path to the resource image.
     */
    static getResourceImagePath(resourceType) {
        const filename = this.resourceImageMap[resourceType] || 'default.png'; // Fallback to a default if not found
        return `images/resources/${filename}`;
    }
    // --- END: NEW IMAGE PATH FUNCTION ---

    /**
     * Update the display for a specific resource
     */
    static updateResourceDisplay(resourceType, oldAmount = null, wasIncrease = null) {
        const element = document.getElementById(`${resourceType}-amount`);
        if (element) {
            element.textContent = this.resources[resourceType];
            
            // Add animation class based on change
            element.classList.remove('changing', 'increasing', 'decreasing');
            
            if (oldAmount !== null && oldAmount !== this.resources[resourceType]) {
                if (wasIncrease === true) {
                    element.classList.add('increasing');
                } else if (wasIncrease === false) {
                    element.classList.add('decreasing');
                } else {
                    element.classList.add('changing');
                }

                // Remove animation class after animation completes
                setTimeout(() => {
                    element.classList.remove('changing', 'increasing', 'decreasing');
                }, 500);
            }
        }
    }

    /**
     * Update all resource displays
     */
    static updateAllResourceDisplays() {
        Object.keys(this.resources).forEach(resourceType => {
            this.updateResourceDisplay(resourceType);
        });
    }

    /**
     * Get all resources as an object
     */
    static getAllResources() {
        return { ...this.resources };
    }

    /**
     * Reset all resources to default values
     */
    static resetResources() {
        this.resources = {
            coins: 100,
            crimson: 75,
            verisium: 50,
            petamber: 200,
            richore: 150,
            starite: 25,
            sand: 15350, // Changed from mana to sand
            workers: 23,
            housing: '45/57'
        };
        this.updateAllResourceDisplays();
    }

    /**
     * Show resource change notification
     */
    static showResourceNotification(changes) {
        const notification = document.getElementById('effectNotification');
        const content = document.getElementById('notificationContent');
        
        let changeText = [];
        Object.entries(changes).forEach(([resource, amount]) => {
            const icon = this.getResourceIcon(resource);
            const sign = amount > 0 ? '+' : '';
            changeText.push(`${icon} ${sign}${amount}`);
        });
        
        content.innerHTML = `
            <div style="font-size: 1.1em;">
                Resources Changed
            </div>
            <div style="font-size: 0.9em; margin-top: 5px;">
                ${changeText.join(' ')}
            </div>
        `;

        notification.classList.add('show');

        setTimeout(() => {
            notification.classList.remove('show');
        }, 2000);
    }

    /**
     * Get resource icon by type
     */
    static getResourceIcon(resourceType) {
        const icons = {
            coins: '🪵',
            crimson: '🪨',
            verisium: '⚙️',
            petamber: '💰',
            richore: '🌾',
            starite: '💎',
            sand: '⏳', // Changed from mana to sand
            workers: '👷',
            housing: '🏠'
        };
        return icons[resourceType] || '❓';
    }

    /**
     * Generate random resource income (for testing)
     */
    static generateRandomIncome() {
        const possibleGains = {
            coins: Math.floor(Math.random() * 20) + 5,
            crimson: Math.floor(Math.random() * 15) + 3,
            verisium: Math.floor(Math.random() * 10) + 2,
            petamber: Math.floor(Math.random() * 25) + 10,
            richore: Math.floor(Math.random() * 30) + 10,
            starite: Math.floor(Math.random() * 5) + 1,
            mana: Math.floor(Math.random() * 15) + 5
        };

        // Randomly select 2-4 resources to gain
        const resourceTypes = Object.keys(possibleGains);
        const selectedCount = Math.floor(Math.random() * 3) + 2; // 2-4 resources
        const selectedResources = [];
        
        for (let i = 0; i < selectedCount; i++) {
            const randomIndex = Math.floor(Math.random() * resourceTypes.length);
            const resourceType = resourceTypes.splice(randomIndex, 1)[0];
            selectedResources.push(resourceType);
        }

        const gains = {};
        selectedResources.forEach(resourceType => {
            const amount = possibleGains[resourceType];
            this.addResource(resourceType, amount);
            gains[resourceType] = amount;
        });

        this.showResourceNotification(gains);
    }
}

// Initialize when the page loads
window.addEventListener('load', () => {
    ResourceManager.initialize();
});

// Demo function to test resource changes (remove in production)
window.testResourceChange = function() {
    ResourceManager.generateRandomIncome();
};

// Make ResourceManager globally available for other modules
window.ResourceManager = ResourceManager;