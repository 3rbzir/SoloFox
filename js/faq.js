export function initFaq() {
    const faqContainer = document.querySelector('.faq-main');

    faqContainer.addEventListener('click', e => {
        const faqItem = e.target.closest('.faq-item');

        if (!faqItem || !faqContainer.contains(faqItem)) return;

        const question = faqItem.querySelector('.question-btns');
        const svg = faqItem.querySelector('.question-btns img');
        const answer = faqItem.querySelector('.answers');

        const answerIsOpen = answer.classList.contains('answers-show');

        if (!answerIsOpen) {

            document.querySelectorAll('.faq-item').forEach(faqItem => {
                faqItem.querySelector('.answers').classList.remove('answers-show');
                faqItem.querySelector('.question-btns img').classList.remove('question-btns-rot');
            })

            svg.classList.add('question-btns-rot');
            answer.classList.add('answers-show');
        } else {
            svg.classList.remove('question-btns-rot');
            answer.classList.remove('answers-show');
        }

    })
}