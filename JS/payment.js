document.addEventListener('DOMContentLoaded', function() {
    const makePaymentBtn = document.getElementById('makePaymentBtn');
    const makePaymentBtn1 = document.getElementById('makePaymentBtn1');
    const thankYouPopup = document.getElementById('thankYouPopup');
    const backToHomeBtn = document.querySelector('.btn-back-to-home');

    if (makePaymentBtn && thankYouPopup) {
        makePaymentBtn.addEventListener('click', function(event) {
            event.preventDefault(); // Prevent actual form submission for now
            showThankYouPopup();
        });
    }
     if (makePaymentBtn1 && thankYouPopup) {
        makePaymentBtn1.addEventListener('click', function(event) {
            event.preventDefault(); // Prevent actual form submission for now
            showThankYouPopup();
        });
    }

    if (backToHomeBtn) {
        backToHomeBtn.addEventListener('click', function() {
            // This will redirect to index.html as set in the HTML
        });
    }
});

function showThankYouPopup() {
    const thankYouPopup = document.getElementById('thankYouPopup');
    if (thankYouPopup) {
        thankYouPopup.classList.add('show');

        // Optional: Close popup after a few seconds or when clicked outside
        // setTimeout(() => {
        //     thankYouPopup.classList.remove('show');
        // }, 5000); // Closes after 5 seconds
    }
}