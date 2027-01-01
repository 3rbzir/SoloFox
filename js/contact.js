export function initContact() {
    const socialMediaContainer = document.querySelector('.contact-main');
    const socialMediaBtns = socialMediaContainer.querySelectorAll('span');
    
    socialMediaBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            window.location.href = btn.dataset.social;
        })
    })
}