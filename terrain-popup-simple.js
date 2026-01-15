/* filepath: c:\Users\gregw\Desktop\TowerReworkWebsite\terrain-popup-simple.js */
/**
 * Simplified Terrain Card Popup System for Testing
 */

class TerrainPopupSimple {
    static activePopup = null;

    static initialize() {
        console.log('🔧 Initializing Simplified Popup System');
        this.setupHoverTriggers();
        this.setupClickOutside();
        
        // Debug info
        const triggers = document.querySelectorAll('.card-hover-trigger');
        const popups = document.querySelectorAll('.card-popup');
        console.log(`Found ${triggers.length} triggers and ${popups.length} popups`);
    }

    static setupHoverTriggers() {
        const triggers = document.querySelectorAll('.card-hover-trigger');
        
        triggers.forEach(trigger => {
            const cardId = trigger.getAttribute('data-card-id');
            
            trigger.addEventListener('mouseenter', () => {
                console.log(`🖱️ Hover started on card ${cardId}`);
                this.showPopup(cardId);
            });
            
            trigger.addEventListener('mouseleave', () => {
                console.log(`🖱️ Hover ended on card ${cardId}`);
                setTimeout(() => this.hidePopup(cardId), 100);
            });
        });

        // Popup hover handling
        const popups = document.querySelectorAll('.card-popup');
        popups.forEach(popup => {
            popup.addEventListener('mouseleave', () => {
                const cardId = popup.id.replace('popup', '');
                this.hidePopup(cardId);
            });
            
            popup.addEventListener('click', () => {
                const cardId = popup.id.replace('popup', '');
                this.hidePopup(cardId);
            });
        });
    }

    static showPopup(cardId) {
        console.log(`🎯 Showing popup for card ${cardId}`);
        
        const popup = document.getElementById(`popup${cardId}`);
        const title = document.getElementById(`popup${cardId}-title`);
        const image = document.getElementById(`popup${cardId}-image`);
        
        if (!popup) {
            console.error(`❌ Popup element not found: popup${cardId}`);
            return;
        }

        // Get terrain module bounds
        const terrainModule = document.querySelector('.terrain-module');
        if (terrainModule) {
            const rect = terrainModule.getBoundingClientRect();
            
            // Position popup to cover terrain module
            popup.style.position = 'fixed';
            popup.style.top = `${rect.top}px`;
            popup.style.left = `${rect.left}px`;
            popup.style.width = `${rect.width}px`;
            popup.style.height = `${rect.height}px`;
            
            console.log(`📐 Popup positioned: ${rect.width}x${rect.height} at (${rect.left}, ${rect.top})`);
        }

        // Get card data
        const currentCards = CardRandomizer?.getCurrentCards();
        if (!currentCards || !currentCards[cardId - 1]) {
            console.error(`❌ No card data for card ${cardId}`);
            return;
        }

        const currentCard = currentCards[cardId - 1];
        console.log(`📋 Card data:`, currentCard);

        // Update title
        if (title) {
            title.textContent = `${currentCard.name} - Detail View`;
        }
        
        // Update image
        if (image) {
            const detailImagePath = currentCard.detailImagePath || currentCard.imagePath;
            console.log(`🖼️ Loading image: ${detailImagePath}`);
            
            // Test image loading
            const testImg = new Image();
            testImg.onload = () => {
                console.log(`✅ Image loaded successfully`);
                image.style.backgroundImage = `url('${detailImagePath}')`;
            };
            testImg.onerror = () => {
                console.error(`❌ Image failed to load: ${detailImagePath}`);
                console.log(`🔄 Falling back to card image: ${currentCard.imagePath}`);
                image.style.backgroundImage = `url('${currentCard.imagePath}')`;
            };
            testImg.src = detailImagePath;
        }

        // Show popup
        popup.classList.add('show');
        this.activePopup = cardId;
        
        console.log(`✅ Popup should now be visible for card ${cardId}`);
    }

    static hidePopup(cardId) {
        console.log(`🚫 Hiding popup for card ${cardId}`);
        
        const popup = document.getElementById(`popup${cardId}`);
        if (!popup) return;

        popup.classList.remove('show');
        
        // Reset positioning
        popup.style.position = '';
        popup.style.top = '';
        popup.style.left = '';
        popup.style.width = '';
        popup.style.height = '';
        
        if (this.activePopup === cardId) {
            this.activePopup = null;
        }
    }

    static setupClickOutside() {
        document.addEventListener('click', (e) => {
            if (this.activePopup && !e.target.closest('.card-popup') && !e.target.closest('.card-hover-trigger')) {
                this.hidePopup(this.activePopup);
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.activePopup) {
                this.hidePopup(this.activePopup);
            }
        });
    }
}

// Replace the old popup system
window.addEventListener('load', () => {
    setTimeout(() => {
        TerrainPopupSimple.initialize();
    }, 600);
});