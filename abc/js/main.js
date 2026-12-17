// ============================================================
// main.js — модалка заказа, тост, маскот и запуск приложения
// ============================================================
(function () {
    'use strict';

    // Комплекты заказа: id — стабильное значение, i18nKey — подпись из словаря
    const PACKS = [
        { id: '1l', i18nKey: 'pack_1l' },
        { id: '5l', i18nKey: 'pack_5l' },
        { id: '10l', i18nKey: 'pack_10l' }
    ];

    const TOAST_DURATION = 3500;

    // ============================================================
    // Ссылка для кнопок «Заказать» (шапка + футер).
    // ← ЗАМЕНИ НА СВОЮ ССЫЛКУ: WhatsApp / Telegram / Instagram / Mercado Libre
    // ============================================================
    const ORDER_URL = "https://wa.me/0000000000000";

    // ---------- Модальное окно заказа ----------

    function renderPackOptions() {
        const select = document.getElementById('orderPack');
        select.innerHTML = PACKS.map(p =>
            '<option value="' + p.id + '">' + window.ABC.i18n.t(p.i18nKey) + '</option>'
        ).join('');
    }

    function openOrderModal(packId) {
        const select = document.getElementById('orderPack');
        if (packId && Array.from(select.options).some(o => o.value === packId)) {
            select.value = packId;
        }
        document.getElementById('orderModal').classList.add('open');
    }

    function closeOrderModal() {
        document.getElementById('orderModal').classList.remove('open');
    }

    function submitOrder(e) {
        e.preventDefault();
        closeOrderModal();
        const toast = document.getElementById('toastMsg');
        toast.style.display = 'block';
        setTimeout(() => {
            toast.style.display = 'none';
        }, TOAST_DURATION);
        e.target.reset();
    }

    function initModal() {
        renderPackOptions();
        document.addEventListener('abc:langchange', renderPackOptions);

        document.querySelector('.js-order-1l').addEventListener('click', () => window.open(ORDER_URL, '_blank', 'noopener'));
        document.querySelector('.js-order').addEventListener('click', () => window.open(ORDER_URL, '_blank', 'noopener'));
        document.querySelector('.js-modal-close').addEventListener('click', closeOrderModal);
        document.getElementById('orderForm').addEventListener('submit', submitOrder);
    }

    // ---------- Маскот ----------

    function initMascot() {
        const mascot = document.getElementById('mascotContainer');
        if (!mascot) return;

        mascot.addEventListener('click', () => {
            mascot.classList.remove('mascot-jump');
            void mascot.offsetWidth; // перезапуск анимации
            mascot.classList.add('mascot-jump');
        });

        mascot.addEventListener('animationend', e => {
            if (e.animationName === 'mascot-bounce-pop') {
                mascot.classList.remove('mascot-jump');
            }
        });
    }

    // ---------- Запуск ----------

    window.ABC.calculator.init(); // сначала: калькулятор подписывается на 'abc:langchange'
    window.ABC.i18n.init();       // потом: применяем язык (событие уйдёт в калькулятор)
    initModal();
    initMascot();
})();