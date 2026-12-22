
import {
    loadTranslations,
    t
} from "./translations.js";

async function setLanguage(language) {
    try {
        await loadTranslations(language);

        // Stel de taal van de HTML-pagina in
        document.documentElement.lang = language;
const languageLabel = document.querySelector("[data-language-label]");

if (languageLabel) {
    languageLabel.textContent = language.toUpperCase();
}
        // Vervang alle teksten met een vertaalcode
        document.querySelectorAll("[data-i18n]").forEach(element => {
            const key = element.dataset.i18n;
            element.textContent = t(key);
        });

        // Onthoud de gekozen taal
        localStorage.setItem("language", language);

        console.log("Taal ingesteld:", language);

    } catch (error) {
        console.error("Taal wijzigen mislukt:", error);
    }
}

// Klikken op een taalkeuze
document.addEventListener("click", event => {
    const button = event.target.closest("[data-language]");

    if (button) {
        setLanguage(button.dataset.language);
    }
});

// Start de website
async function init() {
    const savedLanguage = localStorage.getItem("language") || "nl";
    await setLanguage(savedLanguage);
}

init();