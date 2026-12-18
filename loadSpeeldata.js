import { getAllSheetData } from './googleSheets.js';

const container = document.getElementById('speeldata-container');

function createYearAccordion(year, rows, index) {
    const accordion = document.createElement('div');

    accordion.className = 'accordion mt-4';

    const accordionId = `year-${year}`;
    const collapseId = `collapse-${year}`;

    accordion.innerHTML = `
        <div class="accordion-item">
            <h2 class="accordion-header" id="heading-${year}">
                <button class="accordion-button ${index === 0 ? '' : 'collapsed'}"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#${collapseId}">
                    Speeldata ${year}
                </button>
            </h2>

            <div id="${collapseId}"
                class="accordion-collapse collapse ${index === 0 ? 'show' : ''}"
                data-bs-parent="#${accordionId}">
                <div class="accordion-body">
                    <div class="table-responsive">
                        <table class="table table-sm text-nowrap">
                            <thead>
                                <tr>
                                    <th>Datum</th>
                                    <th>Voorstelling</th>
                                    <th>Locatie</th>
                                    <th>Plaats</th>
                                </tr>
                            </thead>
                            <tbody></tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    `;

    const tbody = accordion.querySelector('tbody');

    rows.forEach(row => {
        const tr = document.createElement('tr');

        row.forEach(value => {
            const td = document.createElement('td');
            td.textContent = value || '';
            tr.appendChild(td);
        });

        tbody.appendChild(tr);
    });

    return accordion;
}

async function loadSpeeldata() {
    try {
        const allData = await getAllSheetData();

        const years = Object.keys(allData).sort((a, b) => b - a);

        container.innerHTML = '';

        years.forEach((year, index) => {
            const rows = allData[year].slice(1);

            if (rows.length === 0) return;

            // Sort dates, newest first
            rows.sort((a, b) => {
                const [dayA, monthA, yearA] = a[0].split('/');
                const [dayB, monthB, yearB] = b[0].split('/');

                const dateA = new Date(yearA, monthA - 1, dayA);
                const dateB = new Date(yearB, monthB - 1, dayB);

                return dateB - dateA;
            });

            container.appendChild(
                createYearAccordion(year, rows, index)
            );
        });

    } catch (error) {
        console.error(error);
        container.innerHTML =
            '<p class="text-danger text-center">Speeldata konden niet worden geladen.</p>';
    }
}

loadSpeeldata();