/* filepath: c:\Users\gregw\Desktop\TowerReworkWebsite\terrain-popup.js */
/**
 * Terrain Card Popup System
 * Handles hover popups for detailed card images
 */

class TerrainPopup {
    static activePopup = null;
    static hoverTimeouts = {};
    static isMouseOverTrigger = {};
    static isMouseOverPopup = {};

    // --- START: NEW POSITIONING CONFIG ---
    /**
     * Configuration for the popup's position.
     * offsetX: Horizontal shift in pixels (positive moves right, negative moves left).
     * offsetY: Vertical shift in pixels (positive moves down, negative moves up).
     */
    static config = {
        offsetX: 0,
        offsetY: 0,
    };

    /**
     * Sets the pixel offset for the popup's position.
     * @param {number} x - The horizontal offset in pixels.
     * @param {number} y - The vertical offset in pixels.
     */
    static setPositionOffset(x, y) {
        this.config.offsetX = x;
        this.config.offsetY = y;
        console.log(`Popup offset set to: X=${x}px, Y=${y}px`);
    }
    // --- END: NEW POSITIONING CONFIG ---

    static initialize() {
        this.setupHoverTriggers();
        this.setupClickOutside();
        console.log('✅ Terrain Popup system initialized');
        
        // Debug: Check if triggers exist
        const triggers = document.querySelectorAll('.card-hover-trigger');
        console.log(`Found ${triggers.length} hover triggers`);
        
        // Debug: Check if popups exist
        const popups = document.querySelectorAll('.card-popup');
        console.log(`Found ${popups.length} popups`);
    }

    static setupHoverTriggers() {
        const triggers = document.querySelectorAll('.card-hover-trigger');
        
        triggers.forEach(trigger => {
            const cardId = trigger.getAttribute('data-card-id');
            console.log(`Setting up trigger for card ${cardId}`);
            
            // Mouse enter trigger - show popup after delay
            trigger.addEventListener('mouseenter', () => {
                console.log(`🖱️ Mouse entered trigger for card ${cardId}`);
                this.isMouseOverTrigger[cardId] = true;
                
                // Clear any existing timeout
                if (this.hoverTimeouts[cardId]) {
                    clearTimeout(this.hoverTimeouts[cardId]);
                }
                
                // Show popup after delay
                this.hoverTimeouts[cardId] = setTimeout(() => {
                    this.showPopup(cardId);
                }, 300);
            });
            
            // Mouse leave trigger
            trigger.addEventListener('mouseleave', () => {
                console.log(`🖱️ Mouse left trigger for card ${cardId}`);
                this.isMouseOverTrigger[cardId] = false;
                
                // Clear show timeout
                if (this.hoverTimeouts[cardId]) {
                    clearTimeout(this.hoverTimeouts[cardId]);
                    delete this.hoverTimeouts[cardId];
                }
                
                // Hide popup after a delay if not hovering over popup
                setTimeout(() => {
                    if (!this.isMouseOverPopup[cardId] && !this.isMouseOverTrigger[cardId]) {
                        this.hidePopup(cardId);
                    }
                }, 100);
            });
        });

        // Setup popup hover events
        const popups = document.querySelectorAll('.card-popup');
        popups.forEach(popup => {
            const cardId = popup.id.replace('popup', '');
            
            popup.addEventListener('mouseenter', () => {
                console.log(`🖱️ Mouse entered popup for card ${cardId}`);
                this.isMouseOverPopup[cardId] = true;
            });
            
            popup.addEventListener('mouseleave', () => {
                console.log(`🖱️ Mouse left popup for card ${cardId}`);
                this.isMouseOverPopup[cardId] = false;
                
                // Hide popup after delay if not hovering over trigger
                setTimeout(() => {
                    if (!this.isMouseOverTrigger[cardId] && !this.isMouseOverPopup[cardId]) {
                        this.hidePopup(cardId);
                    }
                }, 100);
            });

            // Click anywhere on popup to close
            popup.addEventListener('click', (e) => {
                // Don't close if clicking the close button (it has its own handler)
                if (!e.target.closest('.card-popup-close')) {
                    this.hidePopup(cardId);
                }
            });
        });
    }

    static showPopup(cardId) {
        console.log(`🎯 Attempting to show popup for card ${cardId}`);
        
        if (this.activePopup && this.activePopup !== cardId) {
            this.hidePopup(this.activePopup);
        }

        const popup = document.getElementById(`popup${cardId}`);
        const title = document.getElementById(`popup${cardId}-title`);
        const image = document.getElementById(`popup${cardId}-image`);
        
        if (!popup) {
            console.error(`❌ Popup element not found: popup${cardId}`);
            return;
        }

        const terrainModule = document.querySelector('.terrain-module');
        if (terrainModule) {
            const rect = terrainModule.getBoundingClientRect();
            
            // --- START: APPLY POSITIONING OFFSET ---
            // Position popup to cover entire terrain module, applying the configured offset.
            popup.style.position = 'fixed';
            popup.style.top = `${rect.top + this.config.offsetY}px`;
            popup.style.left = `${rect.left + this.config.offsetX}px`;
            popup.style.width = `${rect.width}px`;
            popup.style.height = `${rect.height}px`;
            // --- END: APPLY POSITIONING OFFSET ---
            
            console.log(`📐 Positioned popup: ${rect.width}x${rect.height} at (${popup.style.left}, ${popup.style.top})`);
        }

        // Get card data
        const currentCards = CardRandomizer.getCurrentCards();
        const currentCard = currentCards[cardId - 1];
        
        if (!currentCard) {
            console.error(`❌ No card data found for card slot ${cardId}`);
            return;
        }

        console.log(`📋 Card data for slot ${cardId}:`, currentCard);

        // Update title
        if (title) {
            title.textContent = currentCard.name;
            console.log(`✅ Set title to: ${currentCard.name}`);
        }
        
        // Update image
        if (image) {
            const detailImagePath = currentCard.detailImagePath || currentCard.imagePath;
            console.log(`🖼️ Loading image: ${detailImagePath}`);
            
            // Test image loading
            const tempImg = new Image();
            tempImg.onload = () => {
                console.log(`✅ Image loaded successfully: ${detailImagePath}`);
                image.style.backgroundImage = `url('${detailImagePath}')`;
            };
            tempImg.onerror = () => {
                console.error(`❌ Detail image failed to load: ${detailImagePath}`);
                console.log(`🔄 Falling back to card image: ${currentCard.imagePath}`);
                image.style.backgroundImage = `url('${currentCard.imagePath}')`;
            };
            tempImg.src = detailImagePath;
        }

        // Show popup with a slight delay to ensure positioning is set
        setTimeout(() => {
            popup.classList.add('show');
            this.activePopup = cardId;
            console.log(`✅ Popup now visible for card ${cardId}`);
        }, 50);
    }

    static hidePopup(cardId) {
        if (!cardId) return;
        console.log(`🚫 Hiding popup for card ${cardId}`);
        
        const popup = document.getElementById(`popup${cardId}`);
        if (!popup) return;

        popup.classList.remove('show');
        
        if (this.activePopup === cardId) {
            this.activePopup = null;
        }
        
        // Clear hover state
        this.isMouseOverPopup[cardId] = false;
        this.isMouseOverTrigger[cardId] = false;
    }

    static setupClickOutside() {
        // ESC key to close
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.activePopup) {
                this.hidePopup(this.activePopup);
            }
        });

        // Handle window resize - reposition popup if active
        window.addEventListener('resize', () => {
            if (this.activePopup) {
                const popup = document.getElementById(`popup${this.activePopup}`);
                const terrainModule = document.querySelector('.terrain-module');
                if (popup && terrainModule) {
                    const rect = terrainModule.getBoundingClientRect();
                    popup.style.top = `${rect.top}px`;
                    popup.style.left = `${rect.left}px`;
                    popup.style.width = `${rect.width}px`;
                    popup.style.height = `${rect.height}px`;
                }
            }
        });
    }
}

// Initialize when the page loads - AFTER CardRandomizer loads
window.addEventListener('load', () => {
    setTimeout(() => {
        TerrainPopup.initialize();

           // --- EXAMPLE: Move popup down and to the left ---
        TerrainPopup.setPositionOffset(-660, -300);


    }, 700);
});