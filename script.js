document.addEventListener('DOMContentLoaded', function() {
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');

    burger.addEventListener('click', () => {
        nav.classList.toggle('active');
        burger.classList.toggle('active');
    });

    document.querySelectorAll('.nav__link').forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('active');
            burger.classList.remove('active');
        });
    });

    const scrollBtn = document.getElementById('scrollToServices');
    if (scrollBtn) {
        scrollBtn.addEventListener('click', () => {
            document.getElementById('advantages').scrollIntoView({ behavior: 'smooth' });
        });
    }


    const contactForm = document.getElementById('contactForm');
    const formResult = document.getElementById('formResult');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            let valid = true;

            document.querySelectorAll('.error').forEach(el => el.textContent = '');

            const name = document.getElementById('name').value.trim();
            const email = document.getElementById('email').value.trim();
            const message = document.getElementById('message').value.trim();

            if (name.length < 2) {
                document.getElementById('nameError').textContent = 'Имя должно содержать минимум 2 символа';
                valid = false;
            }

            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                document.getElementById('emailError').textContent = 'Введите корректный email';
                valid = false;
            }

            if (message.length < 10) {
                document.getElementById('messageError').textContent = 'Сообщение должно быть не короче 10 символов';
                valid = false;
            }

            if (valid) {
                formResult.textContent = 'Спасибо! Ваше сообщение отправлено.';
                formResult.className = 'form-result success';
                formResult.style.display = 'block';
                contactForm.reset();
            } else {
                formResult.textContent = 'Пожалуйста, исправьте ошибки в форме.';
                formResult.className = 'form-result error';
                formResult.style.display = 'block';
            }
        });
    }

    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav__link').forEach(link => {
        if (link.getAttribute('href') === currentPage) {
            link.classList.add('active');
        }
    });
});