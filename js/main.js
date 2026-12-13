        // Generate QR code dynamically based on CONFIG.tgBotUrl
        function initQrCode() {
            const qrContainer = document.getElementById("qrcode");
            qrContainer.innerHTML = "";
            const targetUrl = CONFIG.tgBotUrl || "https://t.me/";
            
            new QRCode(qrContainer, {
                text: targetUrl,
                width: 120,
                height: 120,
                colorDark : "#000080",
                colorLight : "#ffffff",
                correctLevel : QRCode.CorrectLevel.H
            });
        }

        // Language Switcher Function
        function setLanguage(lang) {
            if (!TRANSLATIONS[lang]) return;
            currentLang = lang;

            const t = TRANSLATIONS[lang];

            // Update text/html contents safely
            document.getElementById("txt-mms-subtitle").textContent = t.mmsSubtitle;
            document.getElementById("txt-mms-desc").innerHTML = t.mmsDesc;
            document.getElementById("txt-btn-open").textContent = t.btnOpenBot;
            document.getElementById("txt-scan-hint").textContent = t.scanQrHint;
            document.getElementById("txt-dev-title").textContent = t.devTitle;
            document.getElementById("txt-dev-desc").innerHTML = t.devDesc;
            document.getElementById("txt-dev-status").textContent = t.devStatus;
            document.getElementById("txt-lang-label").textContent = t.langLabel;
            document.getElementById("txt-start-btn").textContent = t.startBtn;
            document.getElementById("txt-active-tab").textContent = t.activeTab;

            // Highlight active language button
            ['ru', 'en', 'es'].forEach(l => {
                const btn = document.getElementById(`lang-${l}`);
                if (l === lang) {
                    btn.classList.add('bg-white', 'font-extrabold');
                    btn.style.boxShadow = "inset 1.5px 1.5px 0px #000";
                } else {
                    btn.classList.remove('bg-white', 'font-extrabold');
                    btn.style.boxShadow = "";
                }
            });
        }

        // Live Clock
        function updateClock() {
            const now = new Date();
            const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
            document.getElementById("clock").textContent = timeStr;
        }

        // Page Init
        document.addEventListener("DOMContentLoaded", function() {
            const tgBtn = document.getElementById("tgBotBtn");
            if (tgBtn && CONFIG.tgBotUrl) {
                tgBtn.href = CONFIG.tgBotUrl;
            }

            initQrCode();
            setLanguage('en');
            updateClock();
            setInterval(updateClock, 1000);
        });
