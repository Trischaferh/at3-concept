'use strict';

// Pixel Palace

// Theme Toggle
const themeToggle = document.querySelector('#theme-toggle');

// Restore the saved theme preference
const savedTheme = document.documentElement.dataset.theme;

themeToggle.checked = savedTheme === 'light';

// Save theme preference when changed
themeToggle.addEventListener('change', () => {

    const selectedTheme = themeToggle.checked ? 'light' : 'dark';

    // Update the theme attribute
    if (selectedTheme === 'light') {
        document.documentElement.dataset.theme = 'light';
    } else {
        delete document.documentElement.dataset.theme;
    }

    // Save preference in a cookie for one year
    document.cookie = `pixel-palace-theme=${selectedTheme}; max-age=31536000; path=/; SameSite=Lax`;
});