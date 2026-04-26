// Function to handle scroll effects
window.onscroll = function() {
    const nav = document.querySelector('nav');
    if (window.scrollY > 50) {
        nav.classList.add('bg-white/90', 'backdrop-blur-md', 'shadow-sm', 'py-4');
        nav.classList.remove('py-6');
    } else {
        nav.classList.remove('bg-white/90', 'backdrop-blur-md', 'shadow-sm', 'py-4');
        nav.classList.add('py-6');
    }
};

// Simple Mobile Menu Toggle (Add a button with id="menu-btn" and a div with id="mobile-menu")
const menuBtn = document.querySelector('#menu-btn');
const mobileMenu = document.querySelector('#mobile-menu');

if(menuBtn) {
    menuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
    });
}