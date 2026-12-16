// ============================================================
// calculator.js — калькулятор дозировок
// Единственный источник данных: DOSAGE_TABLE. Кнопки стадий,
// чипы объёмов и строки таблицы рендерятся из данных (OCP:
// новая стадия = одна строка в таблице, HTML не меняется).
// ============================================================
(function () {
    'use strict';

    // Дозировки на 10 л рабочего раствора, мл
    const DOSAGE_TABLE = {
        clones:     { a10: 17.5, b10: 16.5, c10: 10.0, ec: '0.80' },
        earlyVeg:   { a10: 27.5, b10: 29.0, c10: 18.0, ec: '1.30' },
        lateVeg:    { a10: 36.0, b10: 37.5, c10: 22.0, ec: '1.65' },
        earlyBloom: { a10: 30.0, b10: 41.5, c10: 30.0, ec: '1.60' },
        lateBloom:  { a10: 22.5, b10: 41.5, c10: 40.0, ec: '1.55' },
        mother:     { a10: 34.0, b10: 37.5, c10: 20.0, ec: '1.55' }
    };

    const VOLUME_PRESETS = [1, 5, 10, 20, 50, 100];
    const COMPONENTS = ['A', 'B', 'C'];
    const DEFAULT_STAGE = 'clones';
    const DEFAULT_VOLUME = 10;

    let currentStage = DEFAULT_STAGE;
    let currentVolume = DEFAULT_VOLUME;

    const els = {};

    function t(key) {
        return window.ABC.i18n.t(key);
    }

    // ---------- Рендер из данных ----------

    function renderStageButtons() {
        els.stageButtons.innerHTML = Object.keys(DOSAGE_TABLE).map(stage =>
            '<button type="button" class="stage-btn" data-stage="' + stage + '">' +
            t('stage_' + stage) + '</button>'
        ).join('');
        els.stageButtons.querySelectorAll('.stage-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                currentStage = btn.dataset.stage;
                update();
            });
        });
    }

    function renderVolumeChips() {
        els.volPresets.innerHTML = VOLUME_PRESETS.map(vol =>
            '<button type="button" class="vol-chip" data-vol="' + vol + '">' +
            vol + ' ' + t('vol_unit') + '</button>'
        ).join('');
        els.volPresets.querySelectorAll('.vol-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                currentVolume = Number(chip.dataset.vol);
                els.volSlider.value = currentVolume;
                update();
            });
        });
    }

    function renderTable() {
        els.tableBody.innerHTML = Object.entries(DOSAGE_TABLE).map(([stage, d]) =>
            '<tr data-stage="' + stage + '">' +
                '<td><strong>' + t('stage_' + stage) + '</strong></td>' +
                '<td style="color: var(--cyan); font-weight: 800;">' + d.a10.toFixed(1) + '</td>' +
                '<td style="color: var(--lime); font-weight: 800;">' + d.b10.toFixed(1) + '</td>' +
                '<td style="color: var(--orange); font-weight: 800;">' + d.c10.toFixed(1) + '</td>' +
                '<td><strong>' + d.ec + '</strong></td>' +
            '</tr>'
        ).join('');
        els.tableBody.querySelectorAll('tr').forEach(row => {
            row.addEventListener('click', () => {
                currentStage = row.dataset.stage;
                update();
            });
        });
    }

    // ---------- Расчёт и синхронизация UI ----------

    function update() {
        const data = DOSAGE_TABLE[currentStage];
        const ratio = currentVolume / 10;

        els.volDisplay.textContent = currentVolume;
        els.stageHint.textContent = t('stage_' + currentStage);

        COMPONENTS.forEach(c => {
            const per10 = data[c.toLowerCase() + '10'];
            els['res' + c].textContent = (per10 * ratio).toFixed(1) + ' ' + t('ml');
            els['per' + c].textContent = (per10 / 10).toFixed(2) + ' ' + t('ml_per_l');
        });

        els.resEC.textContent = data.ec;

        // Активные состояния: кнопки стадий, строки таблицы, чипы объёма
        els.stageButtons.querySelectorAll('.stage-btn').forEach(btn => {
            btn.classList.toggle('active', btn.dataset.stage === currentStage);
        });
        els.tableBody.querySelectorAll('tr').forEach(row => {
            row.classList.toggle('row-active', row.dataset.stage === currentStage);
        });
        els.volPresets.querySelectorAll('.vol-chip').forEach(chip => {
            chip.classList.toggle('active', Number(chip.dataset.vol) === currentVolume);
        });
    }

    function init() {
        els.volSlider = document.getElementById('volSlider');
        els.volDisplay = document.getElementById('volDisplay');
        els.stageHint = document.getElementById('stageHint');
        els.stageButtons = document.getElementById('stageButtons');
        els.volPresets = document.getElementById('volPresets');
        els.tableBody = document.getElementById('dosageTableBody');
        els.resEC = document.getElementById('resEC');
        COMPONENTS.forEach(c => {
            els['res' + c] = document.getElementById('res' + c);
            els['per' + c] = document.getElementById('per' + c);
        });

        renderStageButtons();
        renderVolumeChips();
        renderTable();

        els.volSlider.addEventListener('input', e => {
            currentVolume = Number(e.target.value);
            update();
        });

        // Смена языка — перерисовываем динамические подписи
        document.addEventListener('abc:langchange', () => {
            renderStageButtons();
            renderVolumeChips();
            renderTable();
            update();
        });

        update();
    }

    window.ABC = window.ABC || {};
    window.ABC.calculator = { init };
})();