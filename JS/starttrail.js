document.addEventListener('DOMContentLoaded', () => {
    // Buttons that open the payment modal
    const heroTrailBtn = document.querySelector('.hero-btn');
    const plansTrailBtn = document.getElementById('startTrailBtn');
    
    const paymentModal = document.getElementById('paymentModal');
    const closeBtn = paymentModal.querySelector('.modal-close-btn');

    // Function to open the modal
    function openPaymentModal() {
        paymentModal.classList.remove('hidden');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }

    // Function to close the modal
    function closePaymentModal() {
        paymentModal.classList.add('hidden');
        document.body.style.overflow = ''; // Restore scrolling
    }

    // Event listeners to open the modal
    if (heroTrailBtn) {
        heroTrailBtn.addEventListener('click', openPaymentModal);
    }
    if (plansTrailBtn) {
        plansTrailBtn.addEventListener('click', openPaymentModal);
    }

    // Close modal listeners
    if (closeBtn) {
        closeBtn.addEventListener('click', closePaymentModal);
    }

    // Close modal when clicking outside the content (on the overlay)
    paymentModal.addEventListener('click', (e) => {
        if (e.target === paymentModal) {
            closePaymentModal();
        }
    });

    // Prevent form submission from closing the modal (optional: for testing)
    const paymentForm = document.querySelector('.payment-form');
    if (paymentForm) {
        paymentForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Payment details submitted! Trial started.');
            closePaymentModal();
        });
    }
});