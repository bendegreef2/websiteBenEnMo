import {
    loadTranslations,
    t,
    getCurrentLanguage
} from "./translations.js";

export function applyTranslations() {
    document.documentElement.lang = getCurrentLanguage();

    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.dataset.i18n;
        element.textContent = t(key);
    });

    const languageLabel = document.querySelector("[data-language-label]");

    if (languageLabel) {
        languageLabel.textContent = getCurrentLanguage().toUpperCase();
    }
}

export async function setLanguage(language) {
    try {
        await loadTranslations(language);
        applyTranslations();
        document.dispatchEvent(new Event("languageChanged"));

        localStorage.setItem("language", language);

        console.log("Taal ingesteld:", language);

    } catch (error) {
        console.error("Taal wijzigen mislukt:", error);
    }
}

export async function initLanguage() {
    const savedLanguage = localStorage.getItem("language") || "nl";
    await setLanguage(savedLanguage);
}

document.addEventListener("click", event => {
    const button = event.target.closest("[data-language]");

    if (button) {
        setLanguage(button.dataset.language);
    }
});