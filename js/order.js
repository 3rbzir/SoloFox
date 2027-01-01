export function initOrder() {
    const orderButtonsContainer = document.querySelector('#orderButtonsContainer');
    const orderButtons = orderButtonsContainer.querySelectorAll('button');

    orderButtons[0].classList.add('order__form-aside-button-active');

    orderButtonsContainer.addEventListener('click', event => {
        const button = event.target.closest('button');
        const buttonName = button.dataset.service;


        if (!button) return;

        changeServiceTo(buttonName);

        orderButtons.forEach(btn => {
            btn.classList.remove('order__form-aside-button-active');
        })

        button.classList.add('order__form-aside-button-active');
    })
}


function changeServiceTo(serviceName) {
    const order = document.querySelector('#order');
    const orderForm = order.querySelector('.order__form-body');
    const orderIcon = order.querySelector('#orderIcon');
    const orderTitle = order.querySelector('#orderTitle');
    const orderDescription = order.querySelector('#orderDescription');
    const orderUsernameLabel = order.querySelector('#orderUsernameLabel');
    const orderRadioLabel = order.querySelector('#orderRadioLabel');
    const orderUsername = order.querySelector('#username');

    orderForm.classList.toggle('order-form-rot');

    const service = allServices[serviceName];

    orderIcon.src = `./assets/images/3d-services-icons/${service.img}`;
    orderTitle.textContent = `سفارش ${service.persianName}`;
    orderDescription.textContent = service.description;
    orderUsernameLabel.textContent = `${service.inputLabel} خود را وارد کنید:`;
    orderRadioLabel.textContent = `تعداد ${service.persianName} درخواستی را انتخاب کنید:`;
    orderUsername.placeholder = service.placeholder;
}

const allServices = {
    follower: {
        persianName: 'فالوور',
        img: 'follower-3d.webp',
        description: 'با وارد کردن آیدی اینستاگرام و تعداد فالوور مورد نظر، درخواست خود را ثبت کنید',
        inputLabel: 'نام کاربری',
        placeholder: 'username'
    },
    like: {
        persianName: 'لایک',
        img: 'like-3d.webp',
        description: 'با وارد کردن لینک پست و تعداد لایک مورد نظر، درخواست خود را ثبت کنید',
        inputLabel: 'لینک پست',
        placeholder: 'post address'
    },
    comment: {
        persianName: 'کامنت',
        img: 'comment-3d.webp',
        description: 'با وارد کردن لینک پست و تعداد کامنت مورد نظر، درخواست خود را ثبت کنید',
        inputLabel: 'لینک پست',
        placeholder: 'post address'
    },
    view: {
        persianName: 'بازدید',
        img: 'view-3d.webp',
        description: 'با وارد کردن لینک پست و تعداد بازدید مورد نظر، درخواست خود را ثبت کنید',
        inputLabel: 'لینک پست',
        placeholder: 'post address'
    }
}