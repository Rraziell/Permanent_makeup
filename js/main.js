const servicesData = [
    {
        cat: 'pm',
        title: 'Пудровое напыление бровей',
        price: 2300000,
        prefix: '',
        time: '2 часа',
        desc: 'Создаст совершенную естественную форму с мягкой тенью, а взгляд станет выразительнее.'
    },
    {
        cat: 'pm',
        title: 'Стрелка с растушёвкой',
        price: 2300000,
        prefix: '',
        time: '2 – 2.5 часа',
        desc: 'Подчеркнёт глаза, визуально добавит густоты ресницам и сделает взгляд открытым.'
    },
    {
        cat: 'pm',
        title: 'Перманентный макияж губ',
        price: 2300000,
        prefix: '',
        time: '2 – 2.5 часа',
        desc: 'Выровняет контур, деликатно скорректирует асимметрию и наполнит губы свежим оттенком.'
    },
    {
        cat: 'pm',
        title: 'Межресничка',
        price: 1500000,
        prefix: '',
        time: '1.5 часа',
        desc: 'Заполнение межресничного пространства для эффекта густых ресниц без макияжа.'
    },
    {
        cat: 'pm',
        title: 'Удаление старого ПМ / тату ремувером',
        price: 650000,
        prefix: 'от ',
        time: '1 час',
        desc: 'Бережное осветление и выведение некачественного или устаревшего пигмента.'
    },
    {
        cat: 'pm',
        title: 'Обязательная коррекция (через 1–3 месяца)',
        prefix: '',
        customPrice:'50% цены',
        time: '1.5 часа',
        desc: 'Уплотнение цвета, заполнение пробелов и доведение результата до 100% стойкости.'
    },
    {
        cat: 'cosmo',
        title: 'Комбинированная чистка лица',
        price: 1000000,
        prefix: '',
        time: '1.5 – 2 часа',
        desc: 'Профессиональная косметика + ультразвук + деликатная механическая чистка, массаж и альгинатная маска.'
    },
    {
        cat: 'cosmo',
        title: 'Ультразвуковая чистка лица',
        price: 750000,
        prefix: '',
        time: '1 – 1.5 часа',
        desc: 'Бережное очищение пор, выравнивание тона, успокаивающий уход, массаж и альгинатная маска.'
    },
    {
        cat: 'cosmo',
        title: 'Мезотерапия (микронидлинг)',
        price: 650000,
        prefix: 'от ',
        time: '1 час',
        desc: 'Аппарат дермапен + мезококтейли (зона глаз с эффектом ботокса 650 000 ₫, лицо 1 000 000 ₫, лицо+шея+декольте 1 200 000 ₫).'
    },
    {
        cat: 'cosmo',
        title: 'Удаление новообразований плазменным током',
        price: 100000,
        prefix: 'от ',
        time: '30 – 45 мин',
        desc: 'Удаление папиллом, бородавок, кератом и атером. Перед процедурой рекомендуется консультация дерматолога.'
    },
    {
        cat: 'brows',
        title: 'Ламинирование ресниц с окрашиванием',
        price: 550000,
        prefix: '',
        time: '1 час',
        desc: 'Красивый естественный изгиб, укрепление и глубокое окрашивание ресниц в комплекте.'
    },
    {
        cat: 'brows',
        title: 'Ламинирование бровей с окрашиванием',
        price: 550000,
        prefix: '',
        time: '1 час',
        desc: 'Красивый естественный изгиб, укрепление и глубокое окрашивание бровей в комплекте.'
    },
    {
        cat: 'brows',
        title: 'Архитектура бровей и окрашивание',
        price: 350000,
        prefix: '',
        time: '45 мин',
        desc: 'Построение формы под черты лица, коррекция воском/пинцетом и окрашивание краской или хной.'
    },
    {
        cat: 'brows',
        title: 'Архитектура бровей без окрашивания',
        price: 300000,
        prefix: '',
        time: '45 мин',
        desc: 'Построение формы под черты лица, коррекция воском/пинцетом.'
    },
    {
        cat: 'brows',
        title: 'Удаление волос с лица воском',
        price: 100000,
        prefix: 'от ',
        time: '20 мин',
        desc: 'Деликатная восковая депиляция: усики, подбородок, межбровье, нос или уши.'
    },
    {
        cat: 'brows',
        title: 'Окрашивание ресниц',
        price: 80000,
        prefix: '',
        time: '20 мин',
        desc: 'Окрашивание ресниц с использованием профессиональной краски.'
    }

];

let activeCat = 'pm';

function formatPrice(item) {
    if (item.customPrice) return item.customPrice;
    if (typeof item.price !== 'number') return '';
    return `${item.prefix}${item.price.toLocaleString('ru-RU')} ₫`;
}

function renderServices() {
    const grid = document.getElementById('servicesGrid');
    if (!grid) return;

    const filtered = servicesData.filter((service) => service.cat === activeCat);
    grid.innerHTML = filtered
        .map(
            (item) => `
        <article class="service-card">
        <div>
            <div class="service-card__top">
                <h3 class="service-card__title">${item.title}</h3>
                <span class="service-card__price">${formatPrice(item)}</span>
            </div>
            <p class="service-card__desc">${item.desc}</p>
        </div>
        <div class="service-card__footer">
            <span class="service-card__time"><span class="icon icon--clock" aria-hidden="true"></span> ${item.time}</span>
            <button type="button" class="btn btn--primary btn--sm" data-booking="${item.title}">Записаться</button>
        </div>
        </article>
    `
        )
        .join('');
}

// Переключение категорий услуг
document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        document.querySelectorAll('.tab-btn').forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
        activeCat = btn.dataset.cat;
        renderServices();
    });
});



// Слайдер До / После
const baRange = document.getElementById('baRange');
const baBefore = document.getElementById('baBefore');
const baDivider = document.getElementById('baDivider');

if (baRange && baBefore && baDivider) {
    baRange.addEventListener('input', (e) => {
        const val = e.target.value;
        baBefore.style.clipPath = `inset(0 ${100 - val}% 0 0)`;
        baDivider.style.left = `${val}%`;
    });
}

// Мобильное меню
const burgerBtn = document.getElementById('burgerBtn');
const mainNav = document.getElementById('mainNav');

if (burgerBtn && mainNav) {
    burgerBtn.addEventListener('click', () => {
        const isOpen = mainNav.classList.toggle('open');
        burgerBtn.setAttribute('aria-expanded', String(isOpen));
    });

    mainNav.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => {
            mainNav.classList.remove('open');
            burgerBtn.setAttribute('aria-expanded', 'false');
        });
    });
}

// Модальные окна
let lastFocused = null;

function openModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    lastFocused = document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
}

function closeModal(id) {
    const modal = document.getElementById(id);
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    if (!document.querySelector('.modal-backdrop.open')) document.body.style.overflow = '';
    if (lastFocused) lastFocused.focus();
}

function openBooking(serviceName) {
    const input = document.getElementById('serviceInput');
    if (input) input.value = serviceName;
    openModal('bookingModal');
}

document.addEventListener('click', (e) => {
    const bookingBtn = e.target.closest('[data-booking]');
    if (bookingBtn) openBooking(bookingBtn.dataset.booking);

    const closeBtn = e.target.closest('[data-close-modal]');
    if (closeBtn) closeModal(closeBtn.dataset.closeModal);

    if (e.target.classList.contains('modal-backdrop')) closeModal(e.target.id);
});

document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.modal-backdrop.open').forEach((m) => closeModal(m.id));
});

const openCertsBtn = document.getElementById('openCertsBtn');
if (openCertsBtn) {
    openCertsBtn.addEventListener('click', () => openModal('certsModal'));
}

// Отправка заявки в Telegram
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const service = document.getElementById('serviceInput').value;
        const name = document.getElementById('nameInput').value;
        const contact = document.getElementById('contactInput').value;
        const text = encodeURIComponent(
            `Здравствуйте, Евгения! Меня зовут ${name}. Хочу записаться на процедуру: «${service}». Мой контакт: ${contact}`
        );
        window.open(`https://t.me/+79263974041?text=${text}`, '_blank', 'noopener');
        closeModal('bookingModal');
    });
}

renderServices();
