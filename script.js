// Применяем сохранённую тему сразу, чтобы страница не мигала
if (localStorage.getItem('theme') === 'dark') {
    document.documentElement.classList.add('dark');
}

document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;

    const root = document.documentElement;
    const updateIcon = () => {
        toggle.textContent = root.classList.contains('dark') ? '☀️' : '🌙';
    };

    updateIcon();

    toggle.addEventListener('click', () => {
        root.classList.toggle('dark');
        localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light');
        updateIcon();
    });
});