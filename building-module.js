/**
 * Building Module System
 * Handles building slots, menu display, and building selection
 */

class BuildingModule {
    static builtBuildings = {}; // { slotNumber: buildingData }
    static currentSlot = null;

    /**
     * Initialize the building module
     */
    static initialize() {
        this.setupEventListeners();
        this.updateAllBuildingSlots();
        console.log('Building Module Initialized');
    }

    /**
     * Set up event listeners for the building module
     */
    static setupEventListeners() {
        const buildingMenu = document.getElementById('buildingMenu');
        const closeButton = document.getElementById('closeBuildingMenu');

        if (closeButton) {
            closeButton.addEventListener('click', () => this.closeBuildingMenu());
        }

        // Add event listeners to all unlocked building slots
        document.querySelectorAll('.building-slot.unlocked').forEach(slot => {
            slot.addEventListener('click', () => {
                const slotNumber = slot.dataset.slot;
                this.openBuildingMenu(slotNumber);
            });
        });
    }

    /**
     * Open building menu for a specific slot
     */
    static openBuildingMenu(slotNumber) {
        this.currentSlot = slotNumber;
        const menu = document.getElementById('buildingMenu');
        const title = document.getElementById('buildingMenuTitle');
        const slot = document.querySelector(`.building-slot[data-slot='${slotNumber}']`);
        const slotType = slot.dataset.type;
        const typeLabel = slotType.charAt(0).toUpperCase() + slotType.slice(1);

        title.textContent = `Select ${typeLabel} Building`;
        this.populateBuildingMenu(slotType); // This is the correct function to call
        menu.classList.add('open');
    }

    /**
     * Close building menu
     */
    static closeBuildingMenu() {
        const menu = document.getElementById('buildingMenu');
        menu.classList.remove('open');
        this.currentSlot = null;
    }

    // --- START: NEW UNLOCK BY TYPE FUNCTION ---
    /**
     * Unlocks a specified number of building slots of a certain type.
     * @param {string} slotType - The type of slot to unlock ('military', 'economic', 'utility').
     * @param {number} count - The number of slots to unlock.
     */
    static unlockSlotsByType(slotType, count) {
        const availableSlots = document.querySelectorAll(`.building-slot.locked[data-type='${slotType}']`);
        
        for (let i = 0; i < count && i < availableSlots.length; i++) {
            const slotToUnlock = availableSlots[i];
            const slotNumber = slotToUnlock.dataset.slot;
            this.unlockSlot(slotNumber);
        }
    }
    // --- END: NEW UNLOCK BY TYPE FUNCTION ---

    /**
     * Unlocks a specific building slot.
     * @param {number | string} slotNumber - The number of the slot to unlock.
     */
    static unlockSlot(slotNumber) {
        const slot = document.querySelector(`.building-slot[data-slot='${slotNumber}']`);
        if (slot && slot.classList.contains('locked')) {
            slot.classList.remove('locked');
            slot.classList.add('unlocked');

            // Re-run the setup for this specific slot to make it clickable
            slot.addEventListener('click', () => {
                this.openBuildingMenu(slotNumber);
            });

            // Update the slot's appearance (changes icon from 🔒 to the placeholder)
            this.updateBuildingSlot(slotNumber, null);

            console.log(`Building slot ${slotNumber} has been unlocked!`);
        }
    }

    /**
     * Render the list of available buildings filtered by type
     */
    static populateBuildingMenu(slotType) {
        const buildingList = document.getElementById('buildingList');
        if (!buildingList) return;

        const availableBuildings = BUILDING_DATABASE.filter(b => b.buildingType === slotType);

        if (availableBuildings.length === 0) {
            buildingList.innerHTML = '<p style="text-align: center; color: #999;">No buildings available for this slot type.</p>';
            return;
        }

                // This generates the list of building options with the correct image icons
        buildingList.innerHTML = availableBuildings.map(building => {
            const costHtml = building.costs.map(cost => {
                // Use the centralized function to get the correct image path
                const resourceImgSrc = ResourceManager.getResourceImagePath(cost.type);
                const highlightClass = cost.highlight ? 'highlighted' : ''; // Check for the highlight property
                return `
                    <div class="cost-item ${highlightClass}" title="${cost.type}">
                        <img src="${resourceImgSrc}" class="cost-icon" alt="${cost.type}">
                        <span>${cost.amount}</span>
                    </div>
                `;
            }).join('');

            return `
                <div class="building-option" data-building-id="${building.id}">
                    <div class="building-image">
                        <img src="${building.imagePath}" alt="${building.name}">
                    </div>
                    <div class="building-info">
                        <div class="building-name">${building.name}</div>
                        <div class="building-description">${building.description}</div>
                        <div class="building-cost">${costHtml}</div>
                    </div>
                </div>
            `;
        }).join('');

        // Add event listeners to the newly created building options
        buildingList.querySelectorAll('.building-option').forEach(option => {
            option.addEventListener('click', () => {
                this.selectBuilding(option.dataset.buildingId);
            });
        });
    }

    /**
     * Select a building to construct
     */
    static selectBuilding(buildingId) {
        const building = BUILDING_DATABASE.find(b => b.id === buildingId);
        if (!building || !this.currentSlot) return;

        if (ResourceManager.hasResources(building.costs)) {
            // 1. Spend the resources
            ResourceManager.spendResources(building.costs);

            // --- START: NEW ON-BUILD EFFECT LOGIC ---
            // Process any on-build effects silently
            if (building.onBuildEffects && building.onBuildEffects.length > 0) {
                building.onBuildEffects.forEach(effect => {
                    switch (effect.type) {
                        case 'add_resource':
                            ResourceManager.addResource(effect.resource, effect.amount);
                            break;
                        case 'add_housing':
                            ResourceManager.addHousingCapacity(effect.amount);
                            break;
                        // Add other on-build effect types here in the future
                    }
                });
            }
            // --- END: NEW ON-BUILD EFFECT LOGIC ---

            // --- START: FIX ---
            // 2. Store the building in the state
            this.builtBuildings[this.currentSlot] = building;

            // 3. Update the slot's appearance using the correct variables
            this.updateBuildingSlot(this.currentSlot, building);
            // --- END: FIX ---

            // Close the menu
            this.closeBuildingMenu();
            console.log(`Built ${building.name} in slot ${this.currentSlot}.`);

        } else {
            // Not enough resources, provide feedback
            console.log(`Not enough resources to build ${building.name}.`);
            const buildingOption = document.querySelector(`.building-option[data-building-id="${buildingId}"]`);
            if (buildingOption) {
                buildingOption.classList.add('cannot-afford');
                setTimeout(() => {
                    buildingOption.classList.remove('cannot-afford');
                }, 500);
            }
            alert("You don't have enough resources!");
        }
    }

    /**
     * Update a specific building slot's appearance
     */
    static updateBuildingSlot(slotNumber, buildingData) {
        const slot = document.querySelector(`.building-slot[data-slot='${slotNumber}']`);
        if (!slot) return;

        const icon = slot.querySelector('.building-icon');
        const descriptionOverlay = slot.querySelector('.building-description-overlay'); // Get the new element

        if (buildingData) {
            // A building is present in the slot
            slot.classList.add('built');
            icon.innerHTML = `<img src="${buildingData.imagePath}" alt="${buildingData.name}">`;
            descriptionOverlay.textContent = buildingData.description; // Set the description text
        } else {
            // The slot is empty
            slot.classList.remove('built');
            descriptionOverlay.textContent = ''; // Clear the description text
            const slotType = slot.dataset.type;
            let iconPath = '';
            switch (slotType) {
                case 'military':
                    iconPath = 'images/buildings/milbuildingicon.png';
                    break;
                case 'economic':
                    iconPath = 'images/buildings/econbuildingicon.png';
                    break;
                case 'utility':
                    iconPath = 'images/buildings/utilbuildingicon.png';
                    break;
                default:
                    // Fallback for locked or unknown slots
                    icon.innerHTML = '🔒';
                    return;
            }
            icon.innerHTML = `<img src="${iconPath}" alt="${slotType} building type">`;
        }
    }

    /**
     * Update all building slots
     */
    static updateAllBuildingSlots() {
        document.querySelectorAll('.building-slot').forEach(slot => {
            const slotNumber = slot.dataset.slot;
            const building = this.builtBuildings[slotNumber];
            this.updateBuildingSlot(slotNumber, building);
        });
    }
}

// Initialize when the page loads
window.addEventListener('load', () => {
    BuildingModule.initialize();
});