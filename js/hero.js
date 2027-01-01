export function initHero() {
    const heroBtns = document.querySelectorAll('.hero-btns');

    heroBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const target = document.getElementById(btn.dataset.link);
            target.scrollIntoView();
        })
    })
}