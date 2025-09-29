function toggleDropdown() {
    document.getElementById("levelDropdownMenu").classList.toggle("show");
    // Change the icon when opened/closed
    const icon = document.querySelector('.dropdown-icon');
    if (document.getElementById("levelDropdownMenu").classList.contains("show")) {
        icon.textContent = '▲';
    } else {
        icon.textContent = '▼';
    }
}

function selectLevel(element, level) {
    // Update the button text
    document.getElementById("selectedLevel").textContent = level;
    
    // You would add logic here to filter the roles grid based on the 'level' variable
    // Example: filterRoles(level);
    
    // Close the dropdown after selection
    toggleDropdown(); 
}

// Close the dropdown if the user clicks outside of it
window.onclick = function(event) {
    if (!event.target.matches('.btn-level-dropdown') && !event.target.matches('.dropdown-selected-text') && !event.target.matches('.dropdown-icon')) {
        const dropdown = document.getElementById("levelDropdownMenu");
        const icon = document.querySelector('.dropdown-icon');
        
        if (dropdown.classList.contains('show')) {
            dropdown.classList.remove('show');
            icon.textContent = '▼';
        }
    }
}