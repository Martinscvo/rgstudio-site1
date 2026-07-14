// ========== MENU RESPONSIVO ==========
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    navToggle.classList.toggle('active'); // Para animação (opcional)
});

// Fechar o menu ao clicar em um link
const navLinks = document.querySelectorAll('.nav-menu a');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        navToggle.classList.remove('active');
    });
});

// ========== FAQ (SANFONA) ==========
const faqQuestions = document.querySelectorAll('.faq-question');

faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
        const faqItem = question.parentElement;
        const faqAnswer = question.nextElementSibling;
        const faqIcon = question.querySelector('.faq-icon');

        // Alternar a classe active no item
        faqItem.classList.toggle('active');

        // Fechar outros itens (opcional, remova se quiser permitir múltiplos abertos)
        const allFaqItems = document.querySelectorAll('.faq-item');
        allFaqItems.forEach(item => {
            if (item !== faqItem) {
                item.classList.remove('active');
                const otherAnswer = item.querySelector('.faq-answer');
                const otherIcon = item.querySelector('.faq-icon');
                // otherAnswer.style.maxHeight = '0px'; // se usar max-height via JS
                // otherIcon.textContent = '+';
            }
        });

        // Alternar o ícone
        if (faqItem.classList.contains('active')) {
            faqIcon.textContent = '-';
            // faqAnswer.style.maxHeight = faqAnswer.scrollHeight + 'px'; // se usar max-height via JS
        } else {
            faqIcon.textContent = '+';
            // faqAnswer.style.maxHeight = '0px'; // se usar max-height via JS
        }
    });
});