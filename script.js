import { getAllSheetData } from "./googleSheets.js";

async function init() {

    try {

        const sheetData = await getAllSheetData();

        console.log(sheetData);


    } catch (error) {
        console.error(error);
    }

}

init();