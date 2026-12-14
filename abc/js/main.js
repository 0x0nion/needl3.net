// =========================================================
// ABC — COCO EDITION
// Логика: калькулятор замеса + модальное окно заказа
// =========================================================

// Таблица дозировок (мл/л) для каждой стадии цикла
const STAGE_CONFIG = {
    seedling: { a: 0.8, b: 0.8, c: 0.0, ec: "0.8" },
    veg:      { a: 1.5, b: 1.5, c: 0.5, ec: "1.4" },
    preflower:{ a: 1.8, b: 1.8, c: 1.0, ec: "1.7" },
    bloom:    { a: 1.5, b: 2.0, c: 2.0, ec: "2.0" },
    ripen:    { a: 0.5, b: 1.0, c: 2.5, ec: "1.5" }
};

let currentStage = "veg";

const stageButtons = document.querySelectorAll("#stageButtons .stage-btn");
const volumeSlider = document.getElementById("volumeSlider");
const volumeDisplay = document.getElementById("volumeDisplay");
const doseAEl = document.getElementById("doseA");
const doseBEl = document.getElementById("doseB");
const doseCEl = document.getElementById("doseC");
const rateAEl = document.getElementById("rateA");
const rateBEl = document.getElementById("rateB");
const rateCEl = document.getElementById("rateC");
const targetEcEl = document.getElementById("targetEc");

function formatMl(value) {
    return Number.isInteger(value) ? value + " мл" : value.toFixed(1) + " мл";
}

function updateCalculator() {
    const liters = parseInt(volumeSlider.value, 10) || 10;
    const cfg = STAGE_CONFIG[currentStage];

    volumeDisplay.textContent = liters + " л";

    const totalA = Math.round(cfg.a * liters * 10) / 10;
    const totalB = Math.round(cfg.b * liters * 10) / 10;
    const totalC = Math.round(cfg.c * liters * 10) / 10;

    doseAEl.textContent = formatMl(totalA);
    doseBEl.textContent = formatMl(totalB);
    doseCEl.textContent = formatMl(totalC);

    rateAEl.textContent = cfg.a + " мл/л";
    rateBEl.textContent = cfg.b + " мл/л";
    rateCEl.textContent = cfg.c + " мл/л";
    targetEcEl.textContent = cfg.ec;
}

stageButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
        stageButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        currentStage = btn.getAttribute("data-stage");
        updateCalculator();
    });
});

volumeSlider.addEventListener("input", updateCalculator);

// Инициализация расчёта при загрузке
updateCalculator();

// Управление модальным окном заказа
const orderModal = document.getElementById("orderModal");
const orderForm = document.getElementById("orderForm");
const orderSuccess = document.getElementById("orderSuccess");

function openOrderModal() {
    orderSuccess.style.display = "none";
    orderForm.style.display = "block";
    orderModal.classList.add("open");
}

function closeOrderModal() {
    orderModal.classList.remove("open");
}

orderModal.addEventListener("click", (e) => {
    if (e.target === orderModal) {
        closeOrderModal();
    }
});

function submitOrder(e) {
    e.preventDefault();
    orderForm.style.display = "none";
    orderSuccess.style.display = "block";
    setTimeout(() => {
        closeOrderModal();
        orderForm.reset();
    }, 2200);
}
