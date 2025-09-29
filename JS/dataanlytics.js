function toggleCredentialsDropdown() {
    document.getElementById("credentialsDropdownMenu").classList.toggle("show");
    const arrow = document.querySelector('.credentials-level-dropdown .dropdown-arrow');
    if (document.getElementById("credentialsDropdownMenu").classList.contains("show")) {
        arrow.textContent = '▲'; // Up arrow
    } else {
        arrow.textContent = '▼'; // Down arrow
    }
}

function selectCredentialsLevel(element, level) {
    document.getElementById("selectedCredentialsLevel").textContent = level;
    // You would add filtering logic here based on the 'level'
    // For example: filterCredentialsByLevel(level);
    toggleCredentialsDropdown(); // Close dropdown
}

// Close the dropdown if the user clicks outside of it
window.addEventListener('click', function(event) {
    if (!event.target.matches('.btn-credentials-dropdown') && !event.target.matches('.credentials-level-dropdown .dropdown-arrow') && !event.target.matches('#selectedCredentialsLevel')) {
        const dropdown = document.getElementById("credentialsDropdownMenu");
        const arrow = document.querySelector('.credentials-level-dropdown .dropdown-arrow');
        if (dropdown.classList.contains('show')) {
            dropdown.classList.remove('show');
            arrow.textContent = '▼';
        }
    }
});