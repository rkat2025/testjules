document.addEventListener('DOMContentLoaded', () => {
    const menuToggle = document.getElementById('menu-toggle');
    const nav = document.querySelector('nav');

    menuToggle.addEventListener('click', () => {
        nav.classList.toggle('active');
    });

    const form = document.getElementById('join-form');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Thank you for joining LLM Advocates!');
        form.reset();
    });
});