/**
 * Sacrifice Module System
 * Handles polyomino items, drag & drop, and sacrifice effects
 */

class SacrificeModule {
    // --- START: FIX ---
    // Initialize the inventory with all items from the database.
    static inventory = [...POLYOMINO_DATABASE]; 
    // --- END: FIX ---
    static appliedEffects = [];
    static isInventoryOpen = false;
    static globalTooltip = null;
    // --- START: NEW COUNTER VARIABLES ---
    static allowedSacrifices = 1;
    static sacrificesMade = 0;
    // --- END: NEW COUNTER VARIABLES ---

    static initialize() {
        this.globalTooltip = document.getElementById('polyominoGlobalTooltip');
        // --- START: FIX ---
        // We only need to call updateInventoryDisplay now.
        // this.populateInventory(); // This is no longer needed.
        this.updateInventoryDisplay(); 
        // --- END: FIX ---
        this.setupInventoryEvents();
        this.setupSacrificeEvents();
        this.updateEffectsList();
        this.updateSacrificeCounterDisplay(); // Add this call
        console.log('Sacrifice Module initialized');
    }

    // This function is now redundant and can be removed, but we'll leave it for now.
    static populateInventory() {
        const inventoryGrid = document.getElementById('inventoryGrid');
        if (!inventoryGrid) return;
        inventoryGrid.innerHTML = ''; // Clear existing items

        POLYOMINO_DATABASE.forEach(item => {
            const itemElement = document.createElement('div');
            itemElement.className = 'polyomino-item';
            itemElement.dataset.itemId = item.id;
            itemElement.draggable = true;

            const img = document.createElement('img');
            img.src = item.image;
            img.alt = item.name;
            // If image fails, show a simple placeholder border
            img.onerror = () => {
                itemElement.classList.add('image-failed');
                img.style.display = 'none'; // Hide the broken image icon
            };

            itemElement.appendChild(img);
            inventoryGrid.appendChild(itemElement);
        });
    }

    static setupInventoryEvents() {
        const inventoryButton = document.getElementById('inventoryButton');
        const inventoryPanel = document.getElementById('inventoryPanel');
        const closeInventory = document.getElementById('closeInventory');

        if (inventoryButton) {
            inventoryButton.addEventListener('click', () => {
                this.toggleInventory();
            });
        }

        if (closeInventory) {
            closeInventory.addEventListener('click', () => {
                this.closeInventory();
            });
        }

        // Close inventory when clicking outside
        document.addEventListener('click', (e) => {
            if (this.isInventoryOpen && 
                !e.target.closest('#inventoryPanel') && 
                !e.target.closest('#inventoryButton')) {
                this.closeInventory();
            }
        });
    }

    static updateInventoryDisplay() {
        const inventoryGrid = document.getElementById('inventoryGrid');
        if (!inventoryGrid) return;

        inventoryGrid.innerHTML = '';

        // This will now correctly loop through the initialized inventory.
        this.inventory.forEach((item) => {
            const itemElement = document.createElement('div');
            itemElement.className = 'polyomino-item';
            itemElement.draggable = true;
            itemElement.dataset.itemId = item.id;

            const img = document.createElement('img');
            img.src = item.image;
            img.alt = item.name;
            img.onerror = () => itemElement.classList.add('image-failed');

            // Tooltip events
            itemElement.addEventListener('mouseenter', () => this.showGlobalTooltip(item, itemElement));
            itemElement.addEventListener('mouseleave', () => this.hideGlobalTooltip());

            itemElement.appendChild(img);

            itemElement.addEventListener('dragstart', (e) => {
                this.hideGlobalTooltip();
                e.dataTransfer.setData('text/plain', item.id);
                itemElement.classList.add('dragging');
            });

            itemElement.addEventListener('dragend', () => {
                itemElement.classList.remove('dragging');
            });

            inventoryGrid.appendChild(itemElement);
        });

        console.log(`Updated inventory display with ${this.inventory.length} items`);
    }
    
    // --- START: NEW HELPER FUNCTION ---
    /**
     * Formats an effect object into a human-readable string.
     * @param {object} effect - The effect object from the database.
     * @returns {string} A descriptive string for the effect.
     */
    static formatEffectToString(effect) {
        if (typeof effect !== 'object' || effect === null) {
            return String(effect); // Return as-is if it's already a string or invalid
        }

        // Helper to format names like 'attack_speed' into 'Attack Speed'
        const formatName = (name) => name.replace(/_/g, ' ').replace(/\b\w/g, l => l.toUpperCase());

        switch (effect.type) {
            case 'add_resource':
                return `Grants ${effect.amount} ${formatName(effect.resource)}`;
            case 'temp_buff':
                return `+${effect.value * 100}% ${formatName(effect.buff)} for ${effect.duration}s`;
            case 'permanent_buff':
                return `+${(effect.value * 100).toFixed(0)}% permanent ${formatName(effect.buff)}`;
            case 'unlock_slot':
                return `Unlocks Building Slot #${effect.slotId}`;
            // --- START: NEW CASES ---
            case 'unlock_slots_by_type':
                return `Unlocks ${effect.count} ${formatName(effect.slotType)} building slot(s)`;
            case 'flavor_text':
                return effect.text;
            // --- END: NEW CASES ---
            case 'increase_sacrifice_limit':
                return `Increases sacrifice limit by ${effect.amount}`;
            case 'unlock_building':
                return `Unlocks a new building option`;
            default:
                return 'Unknown effect';
        }
    }
    // --- END: NEW HELPER FUNCTION ---

    static showGlobalTooltip(item, element) {
        if (!this.globalTooltip) return;

        // 1. Populate the tooltip content
        this.globalTooltip.innerHTML = `
            <div class="polyomino-tooltip-title">${item.name}</div>
            <ul class="polyomino-tooltip-effects">
                ${item.effects.map(effect => `<li>${this.formatEffectToString(effect)}</li>`).join('')}
            </ul>
        `;

        // 2. Position the tooltip
        const rect = element.getBoundingClientRect();
        const tooltipRect = this.globalTooltip.getBoundingClientRect();
        const spacing = 15;

        this.globalTooltip.classList.remove('edge-left');
        let left = rect.left - tooltipRect.width - spacing;

        if (left < 10) {
            left = rect.right + spacing;
            this.globalTooltip.classList.add('edge-left');
        }

        let top = rect.top + (rect.height / 2) - (tooltipRect.height / 2);
        top = Math.max(10, Math.min(top, window.innerHeight - tooltipRect.height - 10));

        this.globalTooltip.style.left = `${left}px`;
        this.globalTooltip.style.top = `${top}px`;

        // 3. Show the tooltip
        this.globalTooltip.classList.add('show');
    }

    static hideGlobalTooltip() {
        if (!this.globalTooltip) return;
        this.globalTooltip.classList.remove('show');
    }

    static setupSacrificeEvents() {
        const sacrificeBox = document.getElementById('sacrificeBox');
        if (!sacrificeBox) return;

        // Drag over events
        sacrificeBox.addEventListener('dragover', (e) => {
            e.preventDefault();
            sacrificeBox.classList.add('drag-over');
        });

        sacrificeBox.addEventListener('dragleave', (e) => {
            if (!sacrificeBox.contains(e.relatedTarget)) {
                sacrificeBox.classList.remove('drag-over');
            }
        });

        // Drop event
        sacrificeBox.addEventListener('drop', (e) => {
            e.preventDefault();
            sacrificeBox.classList.remove('drag-over');
            
            const itemId = e.dataTransfer.getData('text/plain');
            this.sacrificeItem(itemId);
        });

        // Click to sacrifice (mobile support)
        sacrificeBox.addEventListener('click', () => {
            if (this.inventory.length > 0) {
                const randomItem = this.inventory[Math.floor(Math.random() * this.inventory.length)];
                this.sacrificeItem(randomItem.id);
            }
        });
    }

    static sacrificeItem(itemId) {
        // --- START: NEW LIMIT CHECK ---
        if (this.sacrificesMade >= this.allowedSacrifices) {
            alert("You have no more sacrifices remaining.");
            this.showSacrificeNotification({ name: "Limit Reached", effects: [{type: 'none', text: 'No more sacrifices allowed.'}] });
            return;
        }
        // --- END: NEW LIMIT CHECK ---

        const item = this.inventory.find(i => i.id === itemId);
        if (!item) {
            console.log(`Item ${itemId} not found in inventory`);
            return;
        }

        // --- START: EFFECT PROCESSING LOGIC ---
        // Process effects immediately
        item.effects.forEach(effect => {
            switch (effect.type) {
                case 'add_resource':
                    ResourceManager.addResource(effect.resource, effect.amount);
                    break;
                case 'unlock_slot':
                    BuildingModule.unlockSlot(effect.slotId);
                    break;
                // --- START: NEW CASES ---
                case 'unlock_slots_by_type':
                    BuildingModule.unlockSlotsByType(effect.slotType, effect.count);
                    break;
                case 'flavor_text':
                    // No game logic, it's just for display. It will be logged automatically.
                    break;
                // --- END: NEW CASES ---
                case 'increase_sacrifice_limit':
                    this.allowedSacrifices += effect.amount;
                    break;
            }
        });
        // --- END: EFFECT PROCESSING LOGIC ---

        // Only consume a charge if the item is not marked as free
        if (!item.doesNotConsumeCharge) {
            this.sacrificesMade++; // Increment after a successful sacrifice
        }

        // Remove item from inventory
        this.inventory = this.inventory.filter(i => i.id !== itemId);

        // Add buffs to the appliedEffects list (for display)
        const effectsToLog = item.effects.filter(effect => effect.showInLog !== false);
        this.appliedEffects.push(...effectsToLog.map(effect => ({
            source: item.name,
            effect: effect,
            timestamp: Date.now()
        })));

        // Update displays
        this.updateInventoryDisplay();
        this.updateEffectsList();
        this.updateSacrificeCounterDisplay(); // Add this call

        // Show notification
        this.showSacrificeNotification(item);

        console.log(`Sacrificed ${item.name}, applied ${item.effects.length} effects`);
    }

    static showSacrificeNotification(item) {
        const notification = document.getElementById('effectNotification');
        if (!notification) return;

        // Use the new formatter here
        const effectsText = item.effects.map(effect => this.formatEffectToString(effect)).join('<br>');

        notification.innerHTML = `
            <strong>🔥 ${item.name} Sacrificed!</strong><br>
            <small>${effectsText}</small>
        `;
        
        notification.classList.add('show');
        
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }

    // --- START: NEW DISPLAY UPDATE FUNCTION ---
    static updateSacrificeCounterDisplay() {
        const counterElement = document.getElementById('sacrificeCounter');
        if (counterElement) {
            counterElement.textContent = `Sacrifices: ${this.sacrificesMade} / ${this.allowedSacrifices}`;
        }
    }
    // --- END: NEW DISPLAY UPDATE FUNCTION ---

    static updateEffectsList() {
        const effectsContainer = document.getElementById('effectsContainer');
        if (!effectsContainer) return;

        if (this.appliedEffects.length === 0) {
            effectsContainer.innerHTML = '<div class="no-effects">No active effects</div>';
            return;
        }

        effectsContainer.innerHTML = this.appliedEffects
            .map(effectData => `
                <div class="effect-item">
                    <strong>${effectData.source}:</strong> ${this.formatEffectToString(effectData.effect)}
                </div>
            `).join('');
    }

    static toggleInventory() {
        const inventoryPanel = document.getElementById('inventoryPanel');
        if (!inventoryPanel) return;

        this.isInventoryOpen = !this.isInventoryOpen;
        inventoryPanel.classList.toggle('open', this.isInventoryOpen);
        
        console.log(`Inventory ${this.isInventoryOpen ? 'opened' : 'closed'}`);
    }

    static closeInventory() {
        const inventoryPanel = document.getElementById('inventoryPanel');
        if (!inventoryPanel) return;

        this.isInventoryOpen = false;
        inventoryPanel.classList.remove('open');
    }

    static darkenColor(color, factor) {
        const hex = color.replace('#', '');
        const r = parseInt(hex.substr(0, 2), 16);
        const g = parseInt(hex.substr(2, 2), 16);
        const b = parseInt(hex.substr(4, 2), 16);
        
        return `#${Math.floor(r * (1 - factor)).toString(16).padStart(2, '0')}${Math.floor(g * (1 - factor)).toString(16).padStart(2, '0')}${Math.floor(b * (1 - factor)).toString(16).padStart(2, '0')}`;
    }

    static getAppliedEffects() {
        return this.appliedEffects;
    }

    static clearAllEffects() {
        this.appliedEffects = [];
        this.updateEffectsList();
        console.log('Cleared all applied effects');
    }
}

// Initialize when the page loads
window.addEventListener('load', () => {
    SacrificeModule.initialize();
});