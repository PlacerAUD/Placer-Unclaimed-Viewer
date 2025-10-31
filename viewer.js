// viewer.js

const csvUrl = 'https://www.placer.ca.gov/DocumentCenter/View/98814/Unclaimed_202510311004384295.csv';

window.addEventListener('DOMContentLoaded', () => fetchCSV(csvUrl));

document.addEventListener('input', e => {

  if (e.target.id === 'search') searchTable();

});

async function fetchCSV(url) {

  try {

    const response = await fetch(url);

    if (!response.ok) throw new Error('Network error: ' + response.status);

    const text = await response.text();

    const data = parseCSV(text);

    renderTable(data);

    document.getElementById('status').textContent = 'Data loaded successfully.';

  } catch (err) {

    document.getElementById('status').textContent = 'Error loading CSV: ' + err.message;

  }

}

function parseCSV(text) {

  const delimiter = text.includes(';') ? ';' : ',';

  return text.trim().split(/\r?\n/).map(line => line.split(delimiter));

}

function renderTable(data) {

  const container = document.getElementById('tableContainer');

  container.innerHTML = '';

  const table = document.createElement('table');

  const thead = document.createElement('thead');

  const tbody = document.createElement('tbody');

  const headerRow = document.createElement('tr');

  data[0].forEach((header, i) => {

    const th = document.createElement('th');

    th.textContent = header;

    th.addEventListener('click', () => sortTable(i));

    headerRow.appendChild(th);

  });

  thead.appendChild(headerRow);

  for (let i = 1; i < data.length; i++) {

    const row = document.createElement('tr');

    data[i].forEach(cell => {

      const td = document.createElement('td');

      td.textContent = cell;

      row.appendChild(td);

    });

    tbody.appendChild(row);

  }

  table.appendChild(thead);

  table.appendChild(tbody);

  container.appendChild(table);

}

function searchTable() {

  const q = document.getElementById('search').value.toLowerCase();

  document.querySelectorAll('tbody tr').forEach(tr => {

    tr.style.display = tr.textContent.toLowerCase().includes(q) ? '' : 'none';

  });

}

function sortTable(colIndex) {

  const tbody = document.querySelector('tbody');

  const rows = Array.from(tbody.querySelectorAll('tr'));

  const sorted = rows.sort((a, b) =>

    a.children[colIndex].textContent.localeCompare(b.children[colIndex].textContent, undefined, { numeric: true })

  );

  tbody.innerHTML = '';

  sorted.forEach(r => tbody.appendChild(r));

}
 
