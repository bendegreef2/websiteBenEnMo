export default async (req) => {
    try {
        const API_KEY = process.env.GOOGLE_API_KEY;
        const SPREADSHEET_ID = process.env.GOOGLE_SPREADSHEET_ID;

        if (!API_KEY || !SPREADSHEET_ID) {
            throw new Error("Missing Google API credentials");
        }

        // Get all tab names
        const tabsUrl =
            `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}?fields=sheets.properties&key=${API_KEY}`;

        const tabsResponse = await fetch(tabsUrl);

        if (!tabsResponse.ok) {
            throw new Error("Could not retrieve sheet tabs");
        }

        const tabsData = await tabsResponse.json();

        const tabs = tabsData.sheets.map(
            sheet => sheet.properties.title
        );

        // Get data from all tabs
        const ranges = tabs
            .map(tab => `ranges=${encodeURIComponent(tab + "!A:Z")}`)
            .join("&");

        const dataUrl =
            `https://sheets.googleapis.com/v4/spreadsheets/${SPREADSHEET_ID}/values:batchGet?${ranges}&key=${API_KEY}`;

        const dataResponse = await fetch(dataUrl);

        if (!dataResponse.ok) {
            throw new Error("Could not retrieve spreadsheet data");
        }

        const result = await dataResponse.json();

        const data = {};

        result.valueRanges.forEach((range, index) => {
            data[tabs[index]] = range.values || [];
        });

        return Response.json(data);

    } catch (error) {
        console.error("Google Sheets error:", error);

        return Response.json(
            { error: "Could not retrieve spreadsheet data" },
            { status: 500 }
        );
    }
};