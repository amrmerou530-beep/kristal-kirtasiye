document.addEventListener("DOMContentLoaded", () => {
    const splashScreen =
        document.getElementById("splash-screen");

    const mainContent =
        document.getElementById("main-content");

    const menuButton =
        document.getElementById("menu-button");

    const siteNavigation =
        document.getElementById("site-navigation");

    const pageLinks =
        document.querySelectorAll(".page-link");

    const pages =
        document.querySelectorAll(".app-page");

    const languageButtons =
        document.querySelectorAll(".language-button");

    const translatedElements =
        document.querySelectorAll(
            "[data-tr][data-ar][data-en]"
        );

    const priceRows =
        document.querySelectorAll(
            ".printing-price-table tbody tr"
        );

    const currentYear =
        document.getElementById("current-year");

    const allowedPages = [
        "home",
        "about",
        "printing",
        "binding",
        "laser",
        "contact"
    ];

    const allowedLanguages = [
        "tr",
        "ar",
        "en"
    ];

    const pageTitles = {
        tr: {
            home: "Ana Sayfa",
            about: "Hakkımızda",
            printing: "Baskı Hizmetleri",
            binding: "Ciltleme ve Laminasyon",
            laser: "Lazer ve CNC",
            contact: "İletişim"
        },

        ar: {
            home: "الرئيسية",
            about: "من نحن",
            printing: "خدمات الطباعة",
            binding: "التجليد والتغليف",
            laser: "الليزر وCNC",
            contact: "تواصل معنا"
        },

        en: {
            home: "Home",
            about: "About Us",
            printing: "Printing Services",
            binding: "Binding and Lamination",
            laser: "Laser and CNC",
            contact: "Contact Us"
        }
    };

    let currentLanguage =
        localStorage.getItem("kristalLanguage") || "tr";

    let currentPage = "home";

    if (!allowedLanguages.includes(currentLanguage)) {
        currentLanguage = "tr";
    }

    if (currentYear) {
        currentYear.textContent =
            new Date().getFullYear();
    }

    function closeMobileMenu() {
        if (!siteNavigation || !menuButton) {
            return;
        }

        siteNavigation.classList.remove("open");
        menuButton.classList.remove("active");

        menuButton.setAttribute(
            "aria-expanded",
            "false"
        );
    }

    function updatePageTitle() {
        document.title =
            `${pageTitles[currentLanguage][currentPage]} | Kristal Kırtasiye`;
    }

    function showPage(
        pageName,
        updateHash = true,
        smoothScroll = true
    ) {
        const selectedPage =
            allowedPages.includes(pageName)
                ? pageName
                : "home";

        currentPage = selectedPage;

        pages.forEach((page) => {
            const active =
                page.dataset.pageName === selectedPage;

            page.classList.toggle(
                "active",
                active
            );

            page.setAttribute(
                "aria-hidden",
                String(!active)
            );
        });

        pageLinks.forEach((link) => {
            const active =
                link.dataset.page === selectedPage;

            link.classList.toggle(
                "active",
                active
            );

            if (link.closest(".site-navigation")) {
                if (active) {
                    link.setAttribute(
                        "aria-current",
                        "page"
                    );
                } else {
                    link.removeAttribute(
                        "aria-current"
                    );
                }
            }
        });

        if (
            updateHash &&
            window.location.hash !== `#${selectedPage}`
        ) {
            window.location.hash =
                selectedPage;
        }

        updatePageTitle();
        closeMobileMenu();

        window.scrollTo({
            top: 0,
            behavior: smoothScroll
                ? "smooth"
                : "auto"
        });
    }

    function applyLanguage(language) {
        currentLanguage =
            allowedLanguages.includes(language)
                ? language
                : "tr";

        translatedElements.forEach((element) => {
            const text =
                element.dataset[currentLanguage];

            if (text) {
                element.textContent = text;
            }
        });

        document.documentElement.lang =
            currentLanguage;

        document.documentElement.dir =
            currentLanguage === "ar"
                ? "rtl"
                : "ltr";

        languageButtons.forEach((button) => {
            const active =
                button.dataset.language ===
                currentLanguage;

            button.classList.toggle(
                "active",
                active
            );

            button.setAttribute(
                "aria-pressed",
                String(active)
            );
        });

        localStorage.setItem(
            "kristalLanguage",
            currentLanguage
        );

        updatePageTitle();
        closeMobileMenu();
    }

    function getPageFromHash() {
        const page =
            window.location.hash
                .replace("#", "")
                .trim();

        return allowedPages.includes(page)
            ? page
            : "home";
    }

    function updatePriceRows() {
        const mobile =
            window.innerWidth <= 700;

        priceRows.forEach((row) => {
            if (mobile) {
                row.setAttribute(
                    "role",
                    "button"
                );

                row.setAttribute(
                    "tabindex",
                    "0"
                );

                if (
                    !row.hasAttribute(
                        "aria-expanded"
                    )
                ) {
                    row.setAttribute(
                        "aria-expanded",
                        "false"
                    );
                }
            } else {
                row.classList.remove(
                    "price-visible"
                );

                row.removeAttribute("role");
                row.removeAttribute("tabindex");

                row.removeAttribute(
                    "aria-expanded"
                );
            }
        });
    }

    function togglePriceRow(selectedRow) {
        if (window.innerWidth > 700) {
            return;
        }

        const open =
            !selectedRow.classList.contains(
                "price-visible"
            );

        priceRows.forEach((row) => {
            row.classList.remove(
                "price-visible"
            );

            row.setAttribute(
                "aria-expanded",
                "false"
            );
        });

        if (open) {
            selectedRow.classList.add(
                "price-visible"
            );

            selectedRow.setAttribute(
                "aria-expanded",
                "true"
            );
        }
    }

    /* شاشة الترحيب */

    if (splashScreen && mainContent) {
        mainContent.classList.remove("show");

        window.setTimeout(() => {
            splashScreen.classList.add("hide");
            mainContent.classList.add("show");

            window.setTimeout(() => {
                splashScreen.remove();
            }, 800);
        }, 2300);
    } else if (mainContent) {
        mainContent.classList.add("show");
    }

    /* قائمة الهاتف */

    if (menuButton && siteNavigation) {
        menuButton.addEventListener(
            "click",
            () => {
                const open =
                    siteNavigation.classList.toggle(
                        "open"
                    );

                menuButton.classList.toggle(
                    "active",
                    open
                );

                menuButton.setAttribute(
                    "aria-expanded",
                    String(open)
                );
            }
        );

        document.addEventListener(
            "click",
            (event) => {
                const clickedMenu =
                    siteNavigation.contains(
                        event.target
                    );

                const clickedButton =
                    menuButton.contains(
                        event.target
                    );

                if (!clickedMenu && !clickedButton) {
                    closeMobileMenu();
                }
            }
        );

        document.addEventListener(
            "keydown",
            (event) => {
                if (event.key === "Escape") {
                    closeMobileMenu();
                }
            }
        );
    }

    /* التنقل بين الصفحات */

    pageLinks.forEach((link) => {
        link.addEventListener(
            "click",
            (event) => {
                event.preventDefault();

                const selectedPage =
                    link.dataset.page;

                if (selectedPage) {
                    showPage(
                        selectedPage,
                        true,
                        true
                    );
                }
            }
        );
    });

    /* تغيير اللغة */

    languageButtons.forEach((button) => {
        button.addEventListener(
            "click",
            () => {
                applyLanguage(
                    button.dataset.language
                );
            }
        );
    });

    /* أسعار الطباعة على الهاتف */

    priceRows.forEach((row) => {
        row.addEventListener(
            "click",
            () => {
                togglePriceRow(row);
            }
        );

        row.addEventListener(
            "keydown",
            (event) => {
                if (
                    event.key === "Enter" ||
                    event.key === " "
                ) {
                    event.preventDefault();

                    togglePriceRow(row);
                }
            }
        );
    });

    /* تغيير حجم الشاشة */

    window.addEventListener(
        "resize",
        () => {
            if (window.innerWidth > 1050) {
                closeMobileMenu();
            }

            updatePriceRows();
        }
    );

    /* الرجوع والتقدم في المتصفح */

    window.addEventListener(
        "hashchange",
        () => {
            showPage(
                getPageFromHash(),
                false,
                false
            );
        }
    );

    applyLanguage(currentLanguage);
    updatePriceRows();

    /*
        يبدأ الموقع دائمًا من الصفحة الرئيسية
        عند فتحه أو تحديثه.
    */

    window.history.replaceState(
        null,
        "",
        "#home"
    );

    showPage(
        "home",
        false,
        false
    );
});
/* =========================================
   إضافات احترافية:
   حالة مفتوح/مغلق + شريط موبايل + واتساب جاهز
========================================= */

document.addEventListener("DOMContentLoaded", () => {
    const businessPhone = "+905068275453";
    const whatsappNumber = "905068275453";

    const mapUrl =
        "https://www.google.com/maps/search/?api=1&query=Ye%C5%9Filkent%2C%202011.%20Sk.%2C%2034325%20Esenyurt%2F%C4%B0stanbul";

    const workingHours = {
        open: 9,
        close: 21
    };

    let storeStatusElement = null;
    let mobileActionBarElement = null;

    function getCurrentLanguage() {
        const language =
            document.documentElement.lang ||
            localStorage.getItem("kristalLanguage") ||
            "tr";

        if (["tr", "ar", "en"].includes(language)) {
            return language;
        }

        return "tr";
    }

    function translate(texts) {
        return texts[getCurrentLanguage()] || texts.tr;
    }

    function getIstanbulHour() {
        const formatter = new Intl.DateTimeFormat("en-GB", {
            timeZone: "Europe/Istanbul",
            hour: "2-digit",
            minute: "2-digit",
            hour12: false
        });

        const parts = formatter.formatToParts(new Date());

        return Number(
            parts.find((part) => part.type === "hour")?.value || 0
        );
    }

    function getStoreStatus() {
        const hour = getIstanbulHour();

        const openNow =
            hour >= workingHours.open &&
            hour < workingHours.close;

        return {
            openNow,
            text: translate({
                tr: openNow
                    ? "Açık şimdi — 21:00'de kapanır"
                    : "Kapalı şimdi — 09:00'da açılır",
                ar: openNow
                    ? "مفتوح الآن — نغلق الساعة 21:00"
                    : "مغلق الآن — نفتح الساعة 09:00",
                en: openNow
                    ? "Open now — closes at 21:00"
                    : "Closed now — opens at 09:00"
            })
        };
    }

    function getWhatsappMessage(serviceName = "") {
        const cleanServiceName =
            serviceName.replace(/\s+/g, " ").trim();

        if (cleanServiceName) {
            return translate({
                tr: `Merhaba, ${cleanServiceName} hizmeti hakkında bilgi almak istiyorum.`,
                ar: `مرحبًا، أريد الاستفسار عن خدمة ${cleanServiceName}.`,
                en: `Hello, I would like to ask about ${cleanServiceName}.`
            });
        }

        return translate({
            tr: "Merhaba, Kristal Kırtasiye hizmetleri hakkında bilgi almak istiyorum.",
            ar: "مرحبًا، أريد الاستفسار عن خدمات Kristal Kırtasiye.",
            en: "Hello, I would like to ask about Kristal Kırtasiye services."
        });
    }

    function getWhatsappUrl(serviceName = "") {
        return `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
            getWhatsappMessage(serviceName)
        )}`;
    }

    function createStoreStatusWidget() {
        const headerActions =
            document.querySelector(".header-actions");

        if (!headerActions || storeStatusElement) {
            return;
        }

        storeStatusElement = document.createElement("div");
        storeStatusElement.id = "store-status-widget";
        storeStatusElement.className = "store-status-widget";
        storeStatusElement.setAttribute("aria-live", "polite");

        storeStatusElement.innerHTML = `
            <span class="store-status-dot"></span>
            <strong></strong>
        `;

        const headerWhatsapp =
            headerActions.querySelector(".header-whatsapp");

        if (headerWhatsapp) {
            headerWhatsapp.insertAdjacentElement(
                "afterend",
                storeStatusElement
            );
        } else {
            headerActions.appendChild(storeStatusElement);
        }
    }

    function updateStoreStatus() {
        const status = getStoreStatus();

        if (storeStatusElement) {
            storeStatusElement.classList.toggle(
                "is-open",
                status.openNow
            );

            storeStatusElement.classList.toggle(
                "is-closed",
                !status.openNow
            );

            const textElement =
                storeStatusElement.querySelector("strong");

            if (textElement) {
                textElement.textContent = status.text;
            }
        }

        document
            .querySelectorAll(
                ".open-badge strong, .contact-open-badge strong"
            )
            .forEach((element) => {
                element.textContent = status.text;
            });
    }

    function updateMainWhatsappLinks() {
        document
            .querySelectorAll(
                'a[href^="https://wa.me/905068275453"]:not(.price-whatsapp-button):not(.mobile-action-link)'
            )
            .forEach((link) => {
                link.href = getWhatsappUrl();
            });
    }

    function createPriceWhatsappButtons() {
        const priceRows =
            document.querySelectorAll(
                ".printing-price-table tbody tr"
            );

        priceRows.forEach((row) => {
            const priceCell =
                row.querySelector("td:last-child");

            if (!priceCell) {
                return;
            }

            if (
                priceCell.querySelector(
                    ".price-whatsapp-button"
                )
            ) {
                return;
            }

            const button = document.createElement("a");

            button.className = "price-whatsapp-button";
            button.target = "_blank";
            button.rel = "noopener noreferrer";

            button.addEventListener("click", (event) => {
                event.stopPropagation();
            });

            priceCell.appendChild(button);
        });
    }

    function updatePriceWhatsappButtons() {
        const priceRows =
            document.querySelectorAll(
                ".printing-price-table tbody tr"
            );

        priceRows.forEach((row) => {
            const serviceCell =
                row.querySelector("td:first-child");

            const button =
                row.querySelector(".price-whatsapp-button");

            if (!serviceCell || !button) {
                return;
            }

            const serviceName =
                serviceCell.textContent
                    .replace(/\s+/g, " ")
                    .trim();

            button.href = getWhatsappUrl(serviceName);

            button.textContent = translate({
                tr: "WhatsApp'tan Sor",
                ar: "اطلب عبر واتساب",
                en: "Order on WhatsApp"
            });
        });
    }

    function createMobileActionBar() {
        if (mobileActionBarElement) {
            return;
        }

        mobileActionBarElement =
            document.createElement("nav");

        mobileActionBarElement.className =
            "mobile-action-bar";

        mobileActionBarElement.setAttribute(
            "aria-label",
            "Quick contact actions"
        );

        mobileActionBarElement.innerHTML = `
            <a
                class="mobile-action-link"
                href="tel:${businessPhone}"
            >
                <span>☎</span>
                <strong class="mobile-call-text"></strong>
            </a>

            <a
                class="mobile-action-link mobile-whatsapp-link"
                href="${getWhatsappUrl()}"
                target="_blank"
                rel="noopener noreferrer"
            >
                <span>●</span>
                <strong class="mobile-whatsapp-text"></strong>
            </a>

            <a
                class="mobile-action-link"
                href="${mapUrl}"
                target="_blank"
                rel="noopener noreferrer"
            >
                <span>⌖</span>
                <strong class="mobile-map-text"></strong>
            </a>
        `;

        document.body.appendChild(mobileActionBarElement);
    }

    function updateMobileActionBar() {
        if (!mobileActionBarElement) {
            return;
        }

        const callText =
            mobileActionBarElement.querySelector(
                ".mobile-call-text"
            );

        const whatsappText =
            mobileActionBarElement.querySelector(
                ".mobile-whatsapp-text"
            );

        const mapText =
            mobileActionBarElement.querySelector(
                ".mobile-map-text"
            );

        const whatsappLink =
            mobileActionBarElement.querySelector(
                ".mobile-whatsapp-link"
            );

        if (callText) {
            callText.textContent = translate({
                tr: "Ara",
                ar: "اتصال",
                en: "Call"
            });
        }

        if (whatsappText) {
            whatsappText.textContent = "WhatsApp";
        }

        if (mapText) {
            mapText.textContent = translate({
                tr: "Konum",
                ar: "الخريطة",
                en: "Map"
            });
        }

        if (whatsappLink) {
            whatsappLink.href = getWhatsappUrl();
        }
    }

    function updateProfessionalFeatures() {
        updateStoreStatus();
        updateMainWhatsappLinks();
        updatePriceWhatsappButtons();
        updateMobileActionBar();
    }

    createStoreStatusWidget();
    createMobileActionBar();
    createPriceWhatsappButtons();
    updateProfessionalFeatures();

    window.setInterval(updateStoreStatus, 60000);

    document
        .querySelectorAll(".language-button")
        .forEach((button) => {
            button.addEventListener("click", () => {
                window.setTimeout(
                    updateProfessionalFeatures,
                    80
                );
            });
        });
});