const manualCarousel = document.getElementById('manualScrollCarousel');
let isDown = false;
let startX;
let scrollLeft;

manualCarousel.addEventListener('mousedown', (e) => {
    isDown = true;
    manualCarousel.classList.add('active-drag'); // Optional CSS class for cursor
    startX = e.pageX - manualCarousel.offsetLeft;
    scrollLeft = manualCarousel.scrollLeft;
});

manualCarousel.addEventListener('mouseleave', () => {
    isDown = false;
    manualCarousel.classList.remove('active-drag');
});

manualCarousel.addEventListener('mouseup', () => {
    isDown = false;
    manualCarousel.classList.remove('active-drag');
});

manualCarousel.addEventListener('mousemove', (e) => {
    if(!isDown) return; // Stop the function if mouse is not down
    e.preventDefault(); // Prevents selection
    const x = e.pageX - manualCarousel.offsetLeft;
    const walk = (x - startX) * 2; // Multiplier for faster scroll
    manualCarousel.scrollLeft = scrollLeft - walk;
});