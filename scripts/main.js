// Скрипты главной страницы портфолио (index.html / pages/index.php)
(function () {
    document.documentElement.classList.add('js');

    // Год в футере
    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();

    // Мобильное меню
    const toggle = document.querySelector('.nav__toggle');
    const menu = document.getElementById('navMenu');
    if (toggle && menu) {
        toggle.addEventListener('click', () => {
            const open = menu.classList.toggle('is-open');
            toggle.setAttribute('aria-expanded', String(open));
            toggle.querySelector('i').className = open ? 'bi bi-x-lg' : 'bi bi-list';
        });
        menu.addEventListener('click', (e) => {
            if (e.target.closest('a')) {
                menu.classList.remove('is-open');
                toggle.setAttribute('aria-expanded', 'false');
                toggle.querySelector('i').className = 'bi bi-list';
            }
        });
    }

    // Плавная прокрутка по якорям (работает и при <base href>)
    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener('click', (e) => {
            const id = link.getAttribute('href');
            const target = id === '#top' ? document.body : document.querySelector(id);
            if (!target) return;
            e.preventDefault();
            target.scrollIntoView({ behavior: 'smooth' });
            history.replaceState(null, '', id);
        });
    });

    // Появление блоков при прокрутке + анимация полос навыков
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
        items.forEach((el) => el.classList.add('is-visible'));
    } else {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('is-visible');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12 });
        items.forEach((el) => io.observe(el));

        // Подсветка активного пункта меню
        const links = document.querySelectorAll('.nav__links a[href^="#"]:not(.nav__cta)');
        const spy = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                links.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === '#' + entry.target.id));
            });
        }, { rootMargin: '-45% 0px -50% 0px' });
        document.querySelectorAll('main section[id]').forEach((s) => spy.observe(s));
    }
})();
