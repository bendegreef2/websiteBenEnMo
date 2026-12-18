export async function getAllSheetData() {

    const response = await fetch(
        '/.netlify/functions/google-sheets'
    );

    if (!response.ok) {
        throw new Error("Could not retrieve spreadsheet data");
    }

    return await response.json();
}