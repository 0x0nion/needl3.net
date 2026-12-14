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

        // Generate QR code for the ABC product page
        function initAbcQrCode() {
            const qrContainer = document.getElementById("qrcode-abc");
            if (!qrContainer) return;
            qrContainer.innerHTML = "";
            const targetUrl = CONFIG.abcUrl || "/abc";

            new QRCode(qrContainer, {
                text: targetUrl,
                width: 120,
                height: 120,
                colorDark : "#006400",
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
            document.getElementById("txt-abc-subtitle").textContent = t.abcSubtitle;
            document.getElementById("txt-abc-desc").innerHTML = t.abcDesc;
            document.getElementById("txt-btn-abc").textContent = t.btnAbc;
            document.getElementById("txt-scan-hint-abc").textContent = t.scanQrHint;
            document.getElementById("txt-lang-label").textContent = t.langLabel;
            document.getElementById("txt-start-btn").textContent = t.startBtn;
            document.getElementById("txt-active-tab").textContent = t.activeTab;

            // Highlight active language button
            ["ru", "en", "es"].forEach(l => {
                const btn = document.getElementById("lang-" + l);
                if (l === lang) {
                    btn.classList.add("bg-white", "font-extrabold");
                    btn.style.boxShadow = "inset 1.5px 1.5px 0px #000";
                } else {
                    btn.classList.remove("bg-white", "font-extrabold");
                    btn.style.boxShadow = "";
                }
            });
        }

        // Live Clock
        function updateClock() {
            const now = new Date();
            const timeStr = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
            document.getElementById("clock").textContent = timeStr;
        }

        // Page Init
        document.addEventListener("DOMContentLoaded", function() {
            const tgBtn = document.getElementById("tgBotBtn");
            if (tgBtn && CONFIG.tgBotUrl) {
                tgBtn.href = CONFIG.tgBotUrl;
            }

            const abcBtn = document.getElementById("abcBtn");
            if (abcBtn && CONFIG.abcUrl) {
                abcBtn.href = CONFIG.abcUrl;
            }

            initQrCode();
            initAbcQrCode();
            setLanguage("en");
            updateClock();
            setInterval(updateClock, 1000);
        });
