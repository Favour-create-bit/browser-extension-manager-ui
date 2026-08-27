const themeToggleBtn = document.getElementById('theme-toggle');

themeToggleBtn.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
});



const stateButtons = document.querySelectorAll('.state-btn');

const extensionCards = document.querySelectorAll('[class*="extension-"]');

stateButtons.forEach(button => {
    button.addEventListener('click', () => {
        const filterType = button.textContent.replace(/[^a-zA-Z]/g, '').trim();

        extensionCards.forEach(card => {
            const toggle = card.querySelector('.switch input');

            if (!toggle) {
                console.warn("Could not find '.switch input' inside:", card);
                return;
            }

            const isActive = toggle.checked;
            let shouldHide = false;

            if (filterType === 'Active') {
                shouldHide = !isActive;
            } else if (filterType === 'Inactive') {
                shouldHide = isActive;
            } else if (filterType === 'All') {
                shouldHide = false;
            }

            if (shouldHide) {
                card.classList.add('is-hidden');
            } else {
                card.classList.remove('is-hidden');
            }
        });
    });
});