      // =========================================================
      // CONFIG: Ссылки на Telegram-бот и GitHub
      // =========================================================
      const CONFIG = {
        tgBotUrl: "https://t.me/make_my_shop_bot",
        githubUrl: "https://github.com/0x0nion/make_my_shop_telegram_bot",
        abcUrl: "https://needl3.net/abc"
      };

      // TRANSLATIONS: Тексты на RU / EN / ES
      const TRANSLATIONS = {
        ru: {
          mmsSubtitle: "Конструктор магазинов с CRM в Telegram",
          mmsDesc: `
            <ul class="space-y-1.5 text-xs sm:text-sm font-mono font-semibold text-gray-900">
              <li class="flex items-start gap-2">
                <span class="text-blue-900 font-bold">▸</span>
                <span><b>Конструктор онлайн-магазинов</b> прямо в Telegram</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-blue-900 font-bold">▸</span>
                <span><b>Встроенная CRM:</b> управление товарами, заказами и клиентами</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-blue-900 font-bold">▸</span>
                <span>Запуск своего магазина за пару минут</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-blue-900 font-bold">▸</span>
                <span>Open-Source проект (<a href="${CONFIG.githubUrl}" target="_blank" class="text-blue-900 underline hover:text-blue-700 font-bold">GitHub</a>)</span>
              </li>
            </ul>
          `,
          btnOpenBot: "СМОТРЕТЬ",
          scanQrHint: "СКАНИРУЙ",
          abcSubtitle: "Трёхкомпонентное питание для кокоса",
          abcDesc: `
            <ul class="space-y-1.5 text-xs sm:text-sm font-mono font-semibold text-gray-900">
              <li class="flex items-start gap-2">
                <span class="text-green-800 font-bold">A</span>
                <span>Старт и крепкий каркас — корни и вегетация</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-green-800 font-bold">B</span>
                <span>Энергия роста и обмен веществ</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-green-800 font-bold">C</span>
                <span>Цветение и финальный налив</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-green-800 font-bold">▸</span>
                <span>Калькулятор замеса и схема питания на сайте</span>
              </li>
            </ul>
          `,
          btnAbc: "СМОТРЕТЬ",
          langLabel: "RU",
          startBtn: "Пуск",
          activeTab: "needl3.net"
        },
        en: {
          mmsSubtitle: "Telegram Shop Builder & CRM System",
          mmsDesc: `
            <ul class="space-y-1.5 text-xs sm:text-sm font-mono font-semibold text-gray-900">
              <li class="flex items-start gap-2">
                <span class="text-blue-900 font-bold">▸</span>
                <span><b>E-commerce shop builder</b> inside Telegram</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-blue-900 font-bold">▸</span>
                <span><b>Built-in CRM:</b> manage products, orders, & clients</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-blue-900 font-bold">▸</span>
                <span>Launch your store in minutes</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-blue-900 font-bold">▸</span>
                <span>Open-source project (<a href="${CONFIG.githubUrl}" target="_blank" class="text-blue-900 underline hover:text-blue-700 font-bold">GitHub</a>)</span>
              </li>
            </ul>
          `,
          btnOpenBot: "VIEW",
          scanQrHint: "SCAN ME",
          abcSubtitle: "3-Part Nutrient System for Coco",
          abcDesc: `
            <ul class="space-y-1.5 text-xs sm:text-sm font-mono font-semibold text-gray-900">
              <li class="flex items-start gap-2">
                <span class="text-green-800 font-bold">A</span>
                <span>Start & strong structure — roots and veg</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-green-800 font-bold">B</span>
                <span>Growth energy & metabolism</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-green-800 font-bold">C</span>
                <span>Bloom & final finish</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-green-800 font-bold">▸</span>
                <span>Mix calculator & feeding schedule on the site</span>
              </li>
            </ul>
          `,
          btnAbc: "VIEW",
          langLabel: "EN",
          startBtn: "Start",
          activeTab: "needl3.net"
        },
        es: {
          mmsSubtitle: "Constructor de Tiendas y CRM en Telegram",
          mmsDesc: `
            <ul class="space-y-1.5 text-xs sm:text-sm font-mono font-semibold text-gray-900">
              <li class="flex items-start gap-2">
                <span class="text-blue-900 font-bold">▸</span>
                <span><b>Constructor de tiendas</b> dentro de Telegram</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-blue-900 font-bold">▸</span>
                <span><b>CRM integrado:</b> gestión de productos, pedidos y clientes</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-blue-900 font-bold">▸</span>
                <span>Lanza tu tienda en pocos minutos</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-blue-900 font-bold">▸</span>
                <span>Proyecto de código abierto (<a href="${CONFIG.githubUrl}" target="_blank" class="text-blue-900 underline hover:text-blue-700 font-bold">GitHub</a>)</span>
              </li>
            </ul>
          `,
          btnOpenBot: "VER",
          scanQrHint: "ESCÁNAME",
          abcSubtitle: "Sistema de nutrición de 3 partes para coco",
          abcDesc: `
            <ul class="space-y-1.5 text-xs sm:text-sm font-mono font-semibold text-gray-900">
              <li class="flex items-start gap-2">
                <span class="text-green-800 font-bold">A</span>
                <span>Inicio y estructura fuerte — raíces y vegetación</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-green-800 font-bold">B</span>
                <span>Energía de crecimiento y metabolismo</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-green-800 font-bold">C</span>
                <span>Floración y fin de ciclo</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-green-800 font-bold">▸</span>
                <span>Calculadora de mezcla y esquema de riego en el sitio</span>
              </li>
            </ul>
          `,
          btnAbc: "VER",
          langLabel: "ES",
          startBtn: "Inicio",
          activeTab: "needl3.net"
        }
      };

      let currentLang = 'en';
