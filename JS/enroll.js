// --- Enrollment Popup Functions ---

function openEnrollPopup(courseName, provider, price) {
    // 1. Populate the dynamic content
    document.getElementById('popupCourseName').textContent = courseName;
    document.getElementById('popupProvider').textContent = `by ${provider}`;
    document.getElementById('popupPriceValue').textContent = price;

    // Optional: Update provider logo based on provider name
    // You'll need images named ibm-logo.png, meta-logo.png, etc.
    const logoImg = document.getElementById('popupProviderLogo');
    if (provider.toLowerCase().includes('ibm')) {
        logoImg.src = 'images/it.jpg';
    } else if (provider.toLowerCase().includes('meta')) {
        logoImg.src = 'images/it.jpg';
    } else {
        logoImg.src = 'images/it.jpg'; // Fallback
    }

    // 2. Show the popup
    document.getElementById('enrollmentDetailsPopup').style.display = 'flex';
}

function closeEnrollPopup() {
    document.getElementById('enrollmentDetailsPopup').style.display = 'none';
}

function proceedToCheckout() {
    // In a real application, you would capture the selected course data here.
    // For this example, we simply redirect to the checkout page.
    window.location.href = 'Payment.html'; 
    // Make sure you have a checkout.html file (from previous requests)
}


// 3. Attach the event listener to ALL "Enroll Now" buttons
document.addEventListener('DOMContentLoaded', () => {
    const enrollButtons = document.querySelectorAll('.btn-enroll');

    enrollButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Find the parent certificate block for context
            const block = button.closest('.professional-certificate-block');
            
            // Extract the data from the block
            const name = block.querySelector('.cert-provider-name').textContent.trim();
            
            // Assuming the structure is always "Provider Name Professional Certificate"
            let provider = name.split(' ')[0]; 
            let courseTitle = name;

            // Simple price placeholder (you may need to adjust this if price is dynamic)
            const price = '₹4,975/month (₹14,925 total)'; 

            openEnrollPopup(courseTitle, provider, price);
        });
    });
});

// Optional: Close popup if user clicks outside the box
window.onclick = function(event) {
    const popupOverlay = document.getElementById('enrollmentDetailsPopup');
    if (event.target == popupOverlay) {
        closeEnrollPopup();
    }
}

// ------------------------------------------------------------------
// (Keep your existing toggleCredentialsDropdown and selectCredentialsLevel functions below this)
// ------------------------------------------------------------------