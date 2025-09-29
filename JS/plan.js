// Data store for popup details
const subscriptionData = {
    'single': {
        title: 'Single Program Details',
        content: `
            <ul>
                <li><strong>Enrollment:</strong> Enroll in one course or Specialization at a time.</li>
                <li><strong>Certificate:</strong> Receive an electronic Certificate of Completion for the program.</li>
                <li><strong>Access:</strong> Access to all course content, videos, readings, and practice quizzes within that program.</li>
                <li><strong>Cost:</strong> Price varies based on the specific course or Specialization chosen.</li>
            </ul>
        `
    },
    'monthly': {
        title: 'Coursera Plus Monthly Features',
        content: `
            <ul>
                <li><strong>Unlimited Access:</strong> Access to 10,000+ courses and Specializations.</li>
                <li><strong>Certification:</strong> Earn an unlimited number of certificates.</li>
                <li><strong>Labs & Projects:</strong> Includes 1,000+ applied projects and hands-on labs.</li>
                <li><strong>Professional Certs:</strong> Access to over 15 Professional Certificate programs.</li>
                <li><strong>Commitment:</strong> Month-to-month billing. Cancel anytime without penalty.</li>
            </ul>
        `
    },
    'annual': {
        title: 'Coursera Plus Annual Features',
        content: `
            <ul>
                <li><strong>All Monthly Features:</strong> Includes everything in the monthly plan.</li>
                <li><strong>Significant Savings:</strong> Benefit from a lower effective monthly rate by paying annually.</li>
                <li><strong>Flexibility:</strong> Best for long-term learning goals and career transition planning.</li>
                <li><strong>Guarantee:</strong> Protected by a 14-day money-back guarantee.</li>
                <li><strong>Price Lock:</strong> Lock in your rate for a full year.</li>
            </ul>
        `
    }
};

function openSubscriptionPopup(planId) {
    const data = subscriptionData[planId];
    if (!data) return;

    // Populate the popup with data
    document.getElementById('popupPlanTitle').textContent = data.title;
    document.getElementById('popupContent').innerHTML = data.content;

    // Set the final button link (optional: link to a checkout page with the planId)
    const checkoutButton = document.querySelector('.btn-final-checkout');
    checkoutButton.onclick = () => {
        alert(`Proceeding to checkout for the ${data.title}...`);
        // In a real app, this would redirect: window.location.href = `/checkout?plan=${planId}`;
        closeSubscriptionPopup();
    };

    // Show the popup
    document.getElementById('subscriptionDetailPopup').style.display = 'flex';
}

function closeSubscriptionPopup() {
    document.getElementById('subscriptionDetailPopup').style.display = 'none';
}

// Optional: Close popup when clicking outside
window.onclick = function(event) {
    const popup = document.getElementById('subscriptionDetailPopup');
    if (event.target == popup) {
        closeSubscriptionPopup();
    }
}