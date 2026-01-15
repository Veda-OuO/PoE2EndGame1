class Homepage {
    static initialize() {
        this.setupHotspots();
        this.setupImageLoading();
    }

    static setupHotspots() {
        const hotspots = document.querySelectorAll('.hotspot');
        
        hotspots.forEach(hotspot => {
            hotspot.addEventListener('click', (e) => {
                e.preventDefault();
                const project = hotspot.getAttribute('data-project');
                this.navigateToProject(project);
            });

            // Add touch support for mobile
            hotspot.addEventListener('touchstart', (e) => {
                e.preventDefault();
                hotspot.classList.add('touch-active');
            });

            hotspot.addEventListener('touchend', (e) => {
                e.preventDefault();
                hotspot.classList.remove('touch-active');
                const project = hotspot.getAttribute('data-project');
                this.navigateToProject(project);
            });
        });
    }

    static navigateToProject(project) {
        // Add a nice transition effect
        document.body.style.transition = 'opacity 0.5s ease-out';
        document.body.style.opacity = '0';

        setTimeout(() => {
            switch(project) {
                case 'randomizer':
                    window.location.href = 'towerrework.html';
                    break;
                case 'other':
                    window.location.href = 'other-project.html'; // Create this file for your second project
                    break;
                default:
                    console.log('Unknown project:', project);
            }
        }, 500);
    }

    static setupImageLoading() {
        const mapImage = document.querySelector('.homepage-map');
        
        // Ensure image is loaded before showing
        if (mapImage.complete) {
            this.onImageLoaded();
        } else {
            mapImage.addEventListener('load', () => {
                this.onImageLoaded();
            });
        }
    }

    static onImageLoaded() {
        // Image is loaded, enable interactions
        const mapContainer = document.querySelector('.map-container');
        mapContainer.classList.add('loaded');
        
        // Optional: Add a subtle entrance animation for hotspots
        setTimeout(() => {
            const hotspots = document.querySelectorAll('.hotspot');
            hotspots.forEach((hotspot, index) => {
                setTimeout(() => {
                    hotspot.style.animation = 'fadeIn 0.5s ease-out forwards';
                }, index * 200);
            });
        }, 500);
    }
}

// Initialize when page loads
window.addEventListener('load', () => {
    Homepage.initialize();
});

// Add some keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === '1') {
        Homepage.navigateToProject('randomizer');
    } else if (e.key === '2') {
        Homepage.navigateToProject('other');
    }
});

document.addEventListener('DOMContentLoaded', () => {
    // Existing logic for project hotspots
    document.querySelectorAll('.hotspot').forEach(hotspot => {
        hotspot.addEventListener('click', () => {
            const project = hotspot.dataset.project;
            if (project === 'randomizer') {
                window.location.href = 'towerrework.html';
            }
            // Add other project links here in the future
        });
    });

    // --- START: NEW LOGIC FOR CLEARING HOTSPOTS ---
    document.querySelectorAll('.clearing-hotspot').forEach(hotspot => {
        hotspot.addEventListener('click', () => {
            // Check if already revealed
            if (hotspot.classList.contains('revealed')) {
                return;
            }

            const cost = parseInt(hotspot.dataset.cost, 10);
            const currentWorkers = ResourceManager.getResource('workers');

            if (currentWorkers >= cost) {
                // Subtract resources
                ResourceManager.removeResource('workers', cost);

                // Reveal the image
                hotspot.classList.add('revealed');
                console.log(`Cleared area ${hotspot.id}, cost ${cost} workers.`);
            } else {
                // Not enough workers
                alert(`You need ${cost} workers to clear this area!`);
            }
        });
    });
    // --- END: NEW LOGIC FOR CLEARING HOTSPOTS ---
});