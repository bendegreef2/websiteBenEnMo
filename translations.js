import { getAllSheetData } from "./googleSheets.js";

let translations = {};
let sheetRows = null;
let currentLanguage = "nl";

export async function loadTranslations(language = "nl") {
    try {
        // Haal de spreadsheet slechts één keer op
        if (!sheetRows) {
            const allData = await getAllSheetData();
            sheetRows = allData["Vertalingen"];

            if (!sheetRows || sheetRows.length < 2) {
                throw new Error("Vertalingen-tabblad niet gevonden of leeg.");
            }
        }

        const headers = sheetRows[0].map(header =>
            String(header).trim().toLowerCase()
        );

        const keyIndex = headers.indexOf("key");
        const languageIndex = headers.indexOf(language);

        if (keyIndex === -1 || languageIndex === -1) {
            throw new Error("Kolommen niet correct gevonden.");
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