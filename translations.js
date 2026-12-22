let translations = {};
let sheetRows = null;
let currentLanguage = "nl";

export async function loadTranslations(language = "nl") {
    try {
        // Laad het JSON-bestand slechts één keer
        if (!sheetRows) {
            const response = await fetch("/translations.json");

            if (!response.ok) {
                throw new Error("Could not load translations.json");
            }

            sheetRows = await response.json();

            if (!sheetRows || sheetRows.length < 2) {
                throw new Error("Translations file is empty or invalid.");
            }
        }

        const headers = sheetRows[0].map(header =>
            String(header).trim().toLowerCase()
        );

        const keyIndex = headers.indexOf("key");
        const languageIndex = headers.indexOf(language);

        if (keyIndex === -1 || languageIndex === -1) {
            throw new Error("Translation columns not found.");
        }

        translations = {};

        sheetRows.slice(1).forEach(row => {
            const key = row[keyIndex];
            const value = row[languageIndex];

            if (key) {
                translations[String(key).trim()] = value || "";
            }
        });

        currentLanguage = language;
        return translations;

    } catch (error) {
        console.error("Fout bij laden vertalingen:", error);
        throw error;
    }
}

export function t(key) {
    return translations[key] || key;
}

export function getCurrentLanguage() {
    return currentLanguage;
}