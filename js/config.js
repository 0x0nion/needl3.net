      // =========================================================
      // CONFIG: Ссылки на Telegram-бот и GitHub
      // =========================================================
      const CONFIG = {
        tgBotUrl: "https://t.me/make_my_shop_bot",
        githubUrl: "https://github.com/0x0nion/make_my_shop_telegram_bot"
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
          devTitle: "В разработке",
          devDesc: `
            <ul class="space-y-1.5 text-xs sm:text-sm font-mono font-semibold text-gray-700">
              <li class="flex items-start gap-2">
                <span class="text-gray-500 font-bold">▸</span>
                <span>Новые модули и функции</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-gray-500 font-bold">▸</span>
                <span>Системы автоматизации в разработке</span>
              </li>
            </ul>
          `,
          devStatus: "[ 0% COMPLETED ]",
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
          devTitle: "In Development",
          devDesc: `
            <ul class="space-y-1.5 text-xs sm:text-sm font-mono font-semibold text-gray-700">
              <li class="flex items-start gap-2">
                <span class="text-gray-500 font-bold">▸</span>
                <span>New modules & features</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-gray-500 font-bold">▸</span>
                <span>Automation systems under development</span>
              </li>
            </ul>
          `,
          devStatus: "[ 0% COMPLETED ]",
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
          devTitle: "En Desarrollo",
          devDesc: `
            <ul class="space-y-1.5 text-xs sm:text-sm font-mono font-semibold text-gray-700">
              <li class="flex items-start gap-2">
                <span class="text-gray-500 font-bold">▸</span>
                <span>Nuevos módulos y funciones</span>
              </li>
              <li class="flex items-start gap-2">
                <span class="text-gray-500 font-bold">▸</span>
                <span>Sistemas de automatización en desarrollo</span>
              </li>
            </ul>
          `,
          devStatus: "[ 0% COMPLETED ]",
          langLabel: "ES",
          startBtn: "Inicio",
          activeTab: "needl3.net"
        }
      };

      let currentLang = 'en';
