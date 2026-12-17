const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;
const SPREADSHEET_ID = import.meta.env.VITE_GOOGLE_SPREADSHEET_ID;


// Get all tab names
export async function getSheetTabs() {

    const url = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}?fields=sheets.properties&key=${API_KEY}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Could not retrieve sheet tabs");
    }

    const data = await response.json();

    return data.sheets.map(sheet => sheet.properties.title);
}


// Get data from all tabs
export async function getAllSheetData() {

    const tabs = await getSheetTabs();

    const ranges = tabs
        .map(tab => `ranges=${encodeURIComponent(tab + "!A:Z")}`)
        .join("&");

    const url = `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values:batchGet?${ranges}&key=${API_KEY}`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error("Could not retrieve spreadsheet data");
    }

    const result = await response.json();

    const data = {};

    result.valueRanges.forEach((range, index) => {
        data[tabs[index]] = range.values || [];
    });

    return data;
}