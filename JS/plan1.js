 function toggleAccordion(button) {
        const content = button.nextElementSibling;
        const isExpanded = button.getAttribute('aria-expanded') === 'true';
        
        // Close all other open items
        document.querySelectorAll('.faq-question-btn[aria-expanded="true"]').forEach(btn => {
            if (btn !== button) {
                btn.setAttribute('aria-expanded', 'false');
                btn.nextElementSibling.style.maxHeight = '0';
                btn.classList.remove('active');
            }
        });

        // Toggle the clicked item
        if (isExpanded) {
            button.setAttribute('aria-expanded', 'false');
            content.style.maxHeight = '0';
            button.classList.remove('active');
        } else {
            button.setAttribute('aria-expanded', 'true');
            content.style.maxHeight = content.scrollHeight + 'px';
            button.classList.add('active');
        }
    }