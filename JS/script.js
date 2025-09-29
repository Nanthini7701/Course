const autoCarousel = document.getElementById('autoScrollCarousel');
let scrollAmount = 0;
const scrollSpeed = 1; // Pixels per interval

function autoScroll() {
    // 1. Update scroll position
    scrollAmount += scrollSpeed;
    
    // 2. Check if we reached the end
    if (scrollAmount >= autoCarousel.scrollWidth - autoCarousel.clientWidth) {
        // Reset scroll position to create the looping effect
        scrollAmount = 0; 
    }
    
    // 3. Apply the scroll
    autoCarousel.scrollLeft = scrollAmount;
    
    // 4. Request next frame for smooth animation
    requestAnimationFrame(autoScroll);
}

// Start the scrolling only when the page loads
// You might also want to pause this on hover/focus for accessibility
// setTimeout(() => { requestAnimationFrame(autoScroll); }, 3000); // Optional delay
requestAnimationFrame(autoScroll);