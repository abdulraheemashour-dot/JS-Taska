const table = document.createElement('table');
table.className = 'data-table';

function addRow(rowData) {
    const row = document.createElement('tr');
    rowData.forEach(text => {
        const cell = document.createElement('td');
        cell.textContent = text;
        cell.style.padding = '12px';
        cell.style.border = '1px solid #334155';
        row.appendChild(cell);
    });
    table.appendChild(row);
}

const data = [
    ['1', 'John Doe', 'Developer', 'Active'],
    ['2', 'Jane Smith', 'Designer', 'Pending']
];

data.forEach(rowData => addRow(rowData));

table.style.borderCollapse = 'collapse';
table.style.width = '100%';

document.body.appendChild(table);