require("dotenv").config();

const fs = require("fs");
const path = require("path");

async function syncTranslations() {
    try {
        const API_KEY = process.env.GOOGLE_API_KEY;
        const SPREADSHEET_ID = process.env.GOOGLE_SPREADSHEET_ID;

        if (!API_KEY || !SPREADSHEET_ID) {
            throw new Error("Missing Google API credentials");
        }

        const range = encodeURIComponent("Vertalingen!A:Z");

        const url =
            `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values/${range}?key=${API_KEY}`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Could not retrieve translations from Google Sheets");
        }

        const result = await response.json();

        if (!result.values || result.values.length < 2) {
            throw new Error("Translations sheet is empty or invalid");
        }

        const publicDir = path.join(__dirname, "../public");

        fs.mkdirSync(publicDir, { recursive: true });

        const outputPath = path.join(publicDir, "translations.json");

        fs.writeFileSync(
            outputPath,
            JSON.stringify(result.values, null, 2),
            "utf8"
        );

        console.log("Translations successfully synchronized.");

    } catch (error) {
        console.error("Translation synchronization failed:", error);
        process.exit(1);
    }
}

syncTranslations();