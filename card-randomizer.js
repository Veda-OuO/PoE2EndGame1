/**
 * Card Randomizer System
 * Handles all randomization logic and UI updates
 */

class CardRandomizer {
    static currentCards = [];
    static isRolling = false;
    static rerollCost = 1000; // Initial reroll cost
    // --- START: NEW STATE VARIABLES ---
    static isCardSelected = false;
    static selectedCardIndex = null;
    // --- END: NEW STATE VARIABLES ---

    // Pool of effect images - add your image filenames here
    static effectImagePool = [
        // --- START: FILENAME FIX ---
        'rc-gold.png', // Corrected from 'rc-petamber.png'
        // --- END: FILENAME FIX ---
        'rc-barracks.png',
        'rc-bowl.png',
        'rc-housing.png',
        'rc-nocost.png',
        'rc-removeaugury.png',
        'rc-sage.png',
        'rc-sand.png',
        'rc-skull.png',
        'rc-workers.png',
    ];

    static initialize() {
        this.rerollCards(true); // Initial reroll is free
        this.updateRerollButton(); // Set initial button text
        this.setupSelectionEvents(); // Add this call
        console.log('Card Randomizer initialized');
    }

    // --- START: NEW SELECTION LOGIC ---
    static setupSelectionEvents() {
        document.querySelectorAll('.card-slot').forEach(slot => {
            slot.addEventListener('click', () => {
                if (this.isRolling || this.isCardSelected) return;
                
                const cardIndex = parseInt(slot.dataset.index, 10);
                this.selectCard(cardIndex);
            });
        });
    }

    static selectCard(cardIndex) {
        this.isCardSelected = true;
        this.selectedCardIndex = cardIndex;

        const terrainModule = document.querySelector('.terrain-module');
        const allSlots = document.querySelectorAll('.card-slot');

        terrainModule.classList.add('card-selected');

        allSlots.forEach(slot => {
            const currentIndex = parseInt(slot.dataset.index, 10);
            if (currentIndex === cardIndex) {
                slot.classList.add('selected');
            } else {
                slot.classList.add('unselected');
            }
        });

        console.log(`Card ${cardIndex} selected.`);
    }
    // --- END: NEW SELECTION LOGIC ---

    static rerollCards(isFree = false) {
        if (this.isRolling || this.isCardSelected) return; // Prevent reroll if card is selected

        // --- START: COST CHECK ---
        if (!isFree) {
            if (ResourceManager.getResource('sand') < this.rerollCost) {
                console.log('Not enough sand to reroll.');
                // Optionally, add a visual indicator that the button can't be used
                const rerollButton = document.getElementById('rerollBtn');
                if (rerollButton) {
                    rerollButton.classList.add('no-funds');
                    setTimeout(() => rerollButton.classList.remove('no-funds'), 500);
                }
                return;
            }
            // Consume the sand
            ResourceManager.removeResource('sand', this.rerollCost);
        }
        // --- END: COST CHECK ---
        
        this.isRolling = true;
        const rerollButton = document.getElementById('rerollBtn');
        if (rerollButton) {
            rerollButton.disabled = true;
            rerollButton.textContent = 'ROLLING...';
        }

        // Add flipping animation
        for (let i = 1; i <= 3; i++) {
            const card = document.getElementById(`card${i}`);
            const infoBox = document.getElementById(`info${i}`);
            
            if (card) card.classList.add('flipping');
            if (infoBox) infoBox.classList.add('updating');
        }

        // Wait for animation, then update cards
        setTimeout(() => {
            this.updateAllCards();
            
            // Remove animations
            for (let i = 1; i <= 3; i++) {
                const card = document.getElementById(`card${i}`);
                const infoBox = document.getElementById(`info${i}`);
                
                if (card) card.classList.remove('flipping');
                if (infoBox) infoBox.classList.remove('updating');
            }
            
            this.isRolling = false;
            
            // --- START: UPDATE COST ---
            if (!isFree) {
                // Double the cost for the next reroll
                this.rerollCost *= 2;
            }
            this.updateRerollButton();
            // --- END: UPDATE COST ---

        }, 600);
    }

    static updateAllCards() {
        // Get 3 random cards from database
        const shuffledCards = [...CARD_DATABASE].sort(() => 0.5 - Math.random());
        this.currentCards = shuffledCards.slice(0, 3);

        // Update each card
        this.currentCards.forEach((card, index) => {
            this.updateCard(index + 1, card);
            this.updateEffectImage(index + 1);
        });

        console.log('Rerolled cards:', this.currentCards.map(card => card.name));
        console.log('Current card details:', this.currentCards);
    }

    static updateCard(cardNumber, cardData) {
        const cardElement = document.getElementById(`card${cardNumber}`);
        const imageElement = document.getElementById(`card${cardNumber}-img`);
        const placeholderElement = document.getElementById(`card${cardNumber}-placeholder`);
        const nameElement = document.getElementById(`card${cardNumber}-name`);

        if (!cardElement) return;

        // Update card name (if still visible)
        if (nameElement) {
            nameElement.textContent = cardData.name;
        }

        // Update card image
        if (imageElement && placeholderElement) {
            imageElement.src = cardData.imagePath;
            imageElement.style.display = 'block';
            placeholderElement.style.display = 'none';

            // Handle image load error
            imageElement.onerror = () => {
                imageElement.style.display = 'none';
                placeholderElement.style.display = 'block';
                placeholderElement.textContent = cardData.fallbackSymbol || '🎴';
            };
        }
    }

    static updateEffectImage(cardNumber) {
        const infoBox = document.getElementById(`info${cardNumber}`);
        if (!infoBox) return;

        // Get random effect image from pool
        const randomEffectImage = this.effectImagePool[Math.floor(Math.random() * this.effectImagePool.length)];
        
        // Update background image
        infoBox.style.backgroundImage = `url('images/cards/${randomEffectImage}')`;
        
        console.log(`Card ${cardNumber} effect image: ${randomEffectImage}`);
    }

    static updateRerollButton() {
        const rerollButton = document.getElementById('rerollBtn');
        if (rerollButton) {
            rerollButton.disabled = false;
            // --- START: MODIFIED LINE ---
            // Display only the cost number and the sand icon
            rerollButton.innerHTML = `${this.rerollCost} <img src="images/resources/sand.png" class="cost-icon">`;
            // --- END: MODIFIED LINE ---
        }
    }

    static getRandomCard() {
        return CARD_DATABASE[Math.floor(Math.random() * CARD_DATABASE.length)];
    }

    static getCurrentCards() {
        return this.currentCards;
    }
}

// Initialize when the page loads
window.addEventListener('load', () => {
    CardRandomizer.initialize();
});