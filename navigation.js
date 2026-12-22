import { initLanguage, applyTranslations } from "./script.js";

export function renderNavigation() {
    return `
    <nav class="navbar navbar-expand-lg bg-light fs-5">
        <div class="container px-3 py-3">

            <a class="navbar-brand" href="index.html">
                <img src="/img/BenEnMoLogoNoBG.png" alt="Ben & Mo – muziektheater" height="24">
            </a>

            <button class="navbar-toggler" type="button"
                data-bs-toggle="collapse"
                data-bs-target="#navbarSupportedContent"
                aria-controls="navbarSupportedContent"
                aria-expanded="false"
                aria-label="Toggle navigation">
                <span class="navbar-toggler-icon"></span>
            </button>

            <div class="collapse navbar-collapse" id="navbarSupportedContent">
                <ul class="navbar-nav ms-auto mb-2 mb-lg-0 py-3">

                    <li class="nav-item p-1">
                        <a class="nav-link" href="index.html" data-i18n="nav_home">Home</a>
                    </li>

                    <li class="nav-item dropdown p-1">
                        <a class="nav-link dropdown-toggle" href="#"
                            role="button" data-bs-toggle="dropdown"
                            aria-expanded="false" data-i18n="nav_shows">
                            Voorstellingen
                        </a>
                        <ul class="dropdown-menu">
                            <li><a class="dropdown-item" href="BenEnMoSurLeChariot.html">Ben & Mo sur le Chariot</a></li>
                            <li><a class="dropdown-item" href="DeBombardonIsZoek.html" data-i18n="nav_show_de_bombardon_is_zoek">De Bombardon is Zoek!</a></li>
                        </ul>
                    </li>

                    <li class="nav-item p-1">
                        <a class="nav-link" href="voorScholen.html" data-i18n="nav_schools">Voor scholen</a>
                    </li>

                    <li class="nav-item p-1">
                        <a class="nav-link" href="speeldata.html" data-i18n="nav_dates">Speeldata</a>
                    </li>

                    <li class="nav-item p-1">
                        <a class="nav-link" href="contact.html" data-i18n="nav_contact">Contact</a>
                    </li>

                    <li class="nav-item dropdown p-1">
                        <button class="nav-link dropdown-toggle language-toggle bg-light"
                            type="button" data-bs-toggle="dropdown"
                            aria-expanded="false">
                            <span data-language-label>NL</span>
                        </button>

                        <ul class="dropdown-menu dropdown-menu-end">
                            <li><button class="dropdown-item" type="button" data-language="nl">Nederlands</button></li>
                            <li><button class="dropdown-item" type="button" data-language="fr">Français</button></li>
                            <li><button class="dropdown-item" type="button" data-language="en">English</button></li>
                        </ul>
                    </li>

                    <li class="nav-item p-1">
                        <a class="nav-link" target="_blank" href="https://www.facebook.com/BenMoChariot">
                            <i class="bi bi-facebook"></i>
                        </a>
                    </li>

                    <li class="nav-item p-1">
                        <a class="nav-link" target="_blank" href="https://www.instagram.com/ben.en.mo/">
                            <i class="bi bi-instagram"></i>
                        </a>
                    </li>

                </ul>
            </div>
        </div>
    </nav>
    `;
}

export async function initNavigation() {
    const container = document.getElementById("navigation-container");

    if (!container) return;

    container.style.visibility = "hidden";

    await initLanguage();

    container.innerHTML = renderNavigation();

    applyTranslations();

    container.style.visibility = "visible";

    document.body.classList.add("page-ready");
}