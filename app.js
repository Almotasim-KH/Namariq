// NAV
document.querySelectorAll('.nav-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    item.classList.add('active');
    const page = item.dataset.page;
    document.getElementById('page-' + page).classList.add('active');
    const labels = { overview: 'Overview', occupancy: 'Occupancy Report', building: 'Building Information', nightaudit: 'Night Audit' };
    document.getElementById('topbarTitle').textContent = labels[page];
  });
});

// CHART DATA
const chartData = {
  '14': {
    labels: ['M12','T13','W14','T15','F16','S17','S18','S19','M20','T21','W22','T23','F24','S25'],
    arrivals: [235,315,167,370,275,100,148,220,290,180,310,95,260,185],
    departures: [100,148,190,68,238,55,80,130,160,95,220,140,110,75]
  },
  '30': {
    labels: ['W1','T2','F3','S4','S5','M6','T7','W8','T9','F10','S11','S12','M13','T14','W15','T16','F17','S18','S19','M20','T21','W22','T23','F24','S25','S26','M27','T28','W29','T30'],
    arrivals: [180,220,195,140,90,260,310,275,190,350,280,160,220,180,195,290,240,110,130,280,195,310,88,260,185,100,240,195,170,225],
    departures: [90,110,105,70,45,130,155,140,95,175,140,80,110,90,98,145,120,55,65,140,98,155,44,130,93,50,120,98,85,113]
  },
  'quarter': {
    labels: ['Jan W1','Jan W2','Jan W3','Jan W4','Feb W1','Feb W2','Feb W3','Feb W4','Mar W1','Mar W2','Mar W3','Mar W4','Apr W1','Apr W2','Apr W3','Apr W4'],
    arrivals: [1850,2100,1950,2300,1700,2250,2100,1900,2400,2150,1980,2350,2100,1850,2280,2050],
    departures: [925,1050,975,1150,850,1125,1050,950,1200,1075,990,1175,1050,925,1140,1025]
  }
};

let currentChart = null;

function buildChart(key) {
  const d = chartData[key];
  const ctx = document.getElementById('occupancyChart').getContext('2d');
  if (currentChart) currentChart.destroy();
  currentChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: d.labels,
      datasets: [
        { label: 'Arrivals',    data: d.arrivals,    backgroundColor: '#7B4A1E', borderRadius: 5, borderSkipped: false },
        { label: 'Departures',  data: d.departures,  backgroundColor: '#4BBFE0', borderRadius: 5, borderSkipped: false }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { position: 'bottom', labels: { usePointStyle: true, pointStyle: 'rect', font: { family: 'DM Sans', size: 12 }, color: '#3D3D3D', padding: 20 } },
        tooltip: { backgroundColor: '#1A1A1A', titleFont: { family: 'DM Sans', size: 12 }, bodyFont: { family: 'DM Sans', size: 12 }, padding: 12, cornerRadius: 8 }
      },
      scales: {
        x: { grid: { display: false }, ticks: { font: { family: 'DM Sans', size: 11 }, color: '#8A8A8A' } },
        y: { grid: { color: '#F0F0F0' }, ticks: { font: { family: 'DM Sans', size: 11 }, color: '#8A8A8A' }, beginAtZero: true }
      }
    }
  });
}

function switchTab(el, key) {
  document.querySelectorAll('.chart-tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');
  buildChart(key);
}

buildChart('14');

// OCCUPANCY TABLE DATA
const occupancyData = [
  { room: 'WA-F-025', name: 'Ahmad Khaliil',    rate: 31.62, company: 'BUJV',           cat: 'WRK' },
  { room: 'WA-G-085', name: 'Sarah Jenkins',     rate: 31.62, company: 'BUJV',           cat: 'WRK' },
  { room: 'SR-F-012', name: 'Michael Chen',      rate: 255.5, company: 'Aramco',         cat: 'SR'  },
  { room: 'WB-S-123', name: 'David Smith',       rate: 27.72, company: 'Tariq Aljafari', cat: 'WRK' },
  { room: 'S2-G-006', name: 'Pasad Kumar',       rate: 31.62, company: 'BUJV',           cat: 'JR'  },
  { room: 'WA-F-075', name: 'Mohammed ALkhair',  rate: 34.5,  company: 'Alkharafi',      cat: 'WRK' },
  { room: 'WB-F-073', name: 'Gafar Ali',         rate: 46,    company: 'Petrojet',       cat: 'WRK' },
  { room: 'WA-S-098', name: 'Sadeg Pashad',      rate: 46,    company: 'Petrojet',       cat: 'WRK' },
  { room: 'WB-F-033', name: 'Redenra kumar',     rate: 46,    company: 'Petrojet',       cat: 'WRK' },
];

function getBadgeClass(cat) {
  if (cat === 'WRK') return 'badge-wrk';
  if (cat === 'SR')  return 'badge-sr';
  if (cat === 'JR')  return 'badge-jr';
  return '';
}

function renderOccupancy(data) {
  document.getElementById('occupancyBody').innerHTML = data.map(r => `
    <tr>
      <td class="room-code">${r.room}</td>
      <td>${r.name}</td>
      <td>${r.rate}</td>
      <td>${r.company}</td>
      <td><span class="badge ${getBadgeClass(r.cat)}">${r.cat}</span></td>
    </tr>`).join('');
}

function applyOccupancyFilter() {
  const comp = document.getElementById('companyFilter').value;
  const cat  = document.getElementById('categoryFilter').value;
  let filtered = occupancyData;
  if (comp !== 'All Companies')  filtered = filtered.filter(r => r.company === comp);
  if (cat  !== 'All Categories') filtered = filtered.filter(r => r.cat === cat);
  renderOccupancy(filtered);
  document.getElementById('occPagInfo').textContent = `Showing 1 to ${filtered.length} of ${filtered.length} Records`;
}

renderOccupancy(occupancyData);

// NIGHT AUDIT
const auditData = [
  { room: 'SR-F-015', name: 'Ahmad Al-Fayed',  id: '1105996587', company: 'GS',             rate: 255  , status: 'In'  },
  { room: 'WB-F-032', name: 'Sarah Jenkins',   id: '220587469',  company: 'Tariq Aljafari', rate: 29.62, status: 'Out' },
  { room: 'SR-G-009', name: 'Mohammed Tariq',  id: '245868442',  company: 'Aramco',         rate: 250  , status: 'In'  },
  { room: 'WB-F-022', name: 'Corporate Block', id: '225874587',  company: 'SSEM',           rate: 31.62, status: 'In'  },
  { room: 'WA-G-054', name: 'Elena Rodriguez', id: '220523698',  company: 'BUJV',           rate: 31.62, status: 'Out' },
  { room: 'WA-F-101', name: 'Khalid Hassan',   id: '110774221',  company: 'BUJV',           rate: 31.62, status: 'In'  },
  { room: 'SR-S-004', name: 'Layla Mansour',   id: '203998874',  company: 'Aramco',         rate: 255  , status: 'Out' },
  { room: 'WB-G-018', name: 'Vikram Patel',    id: '224556810',  company: 'Petrojet',       rate: 46   , status: 'In'  },
  { room: 'WA-S-077', name: 'Omar Saleh',      id: '215667321',  company: 'Alkharafi',      rate: 34.5 , status: 'Out' },
];

let auditFilter = '';
let auditStatusFilter = '';

function renderAudit() {
  let filtered = auditData;
  if (auditFilter)       filtered = filtered.filter(r => r.company === auditFilter);
  if (auditStatusFilter) filtered = filtered.filter(r => r.status === auditStatusFilter);
  document.getElementById('auditBody').innerHTML = filtered.map(r => `
    <tr>
      <td class="room-code">${r.room}</td>
      <td>${r.name}</td>
      <td class="mono-id">${r.id}</td>
      <td>${r.company}</td>
      <td>${r.rate}</td>
      <td><span class="status-pill status-${(r.status||'').toLowerCase()}">${r.status||''}</span></td>
    </tr>`).join('') || `<tr><td colspan="6" style="text-align:center;padding:24px;color:var(--muted)">No rooms match this filter.</td></tr>`;
  document.getElementById('auditPagInfo').textContent =
    `Showing 1 to ${filtered.length} of ${filtered.length} entries`;
  const tag = document.getElementById('auditFilterTag');
  const parts = [];
  if (auditStatusFilter) parts.push(auditStatusFilter);
  if (auditFilter)       parts.push(auditFilter);
  if (parts.length) { tag.textContent = parts.join(' · '); tag.hidden = false; }
  else { tag.hidden = true; }
}

function buildAuditFilterMenu() {
  const menu = document.getElementById('auditFilterMenu');
  const companies = [...new Set(auditData.map(r => r.company))].sort();
  menu.innerHTML =
    `<div class="filter-menu-label">Filter by company</div>` +
    `<button type="button" class="filter-menu-item${auditFilter === '' ? ' active' : ''}" data-company="">All Companies</button>` +
    companies.map(c => `<button type="button" class="filter-menu-item${auditFilter === c ? ' active' : ''}" data-company="${c}">${c}</button>`).join('');
  menu.querySelectorAll('.filter-menu-item').forEach(btn => {
    btn.addEventListener('click', () => {
      auditFilter = btn.dataset.company;
      buildAuditFilterMenu();
      renderAudit();
      closeAuditMenu();
    });
  });
}

function updateStatusToggle() {
  document.getElementById('auditStatusIn').classList.toggle('active',  auditStatusFilter === 'In');
  document.getElementById('auditStatusOut').classList.toggle('active', auditStatusFilter === 'Out');
}

document.querySelectorAll('.status-toggle-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    auditStatusFilter = auditStatusFilter === btn.dataset.status ? '' : btn.dataset.status;
    updateStatusToggle();
    renderAudit();
  });
});

function openAuditMenu() {
  const menu = document.getElementById('auditFilterMenu');
  const btn  = document.getElementById('auditFilterBtn');
  menu.hidden = false;
  btn.setAttribute('aria-expanded', 'true');
  btn.classList.add('active');
}
function closeAuditMenu() {
  const menu = document.getElementById('auditFilterMenu');
  const btn  = document.getElementById('auditFilterBtn');
  menu.hidden = true;
  btn.setAttribute('aria-expanded', 'false');
  btn.classList.remove('active');
}

document.getElementById('auditFilterBtn').addEventListener('click', (e) => {
  e.stopPropagation();
  const menu = document.getElementById('auditFilterMenu');
  if (menu.hidden) openAuditMenu(); else closeAuditMenu();
});
document.addEventListener('click', (e) => {
  const wrap = e.target.closest('.filter-wrap');
  if (!wrap) closeAuditMenu();
});

buildAuditFilterMenu();
renderAudit();

// SUMMARY MODAL DATA (per company)
const summaryData = {
  'All Companies':  { senior: {rooms:12, pax:12, vacant:0},  junior: {rooms:45, pax:88,  vacant:2},  workers: [{l:'Worker (1x1)',rooms:0,  pax:0,   vacant:0},{l:'Worker (2x1)',rooms:7,  pax:14,  vacant:0},{l:'Worker (3x1)',rooms:10, pax:30,  vacant:0},{l:'Worker (4x1)',rooms:120,pax:450, vacant:30},{l:'Worker (6x1)',rooms:80, pax:465, vacant:15}] },
  'BUJV':           { senior: {rooms:0,  pax:0,  vacant:0},  junior: {rooms:20, pax:38,  vacant:1},  workers: [{l:'Worker (1x1)',rooms:0,  pax:0,   vacant:0},{l:'Worker (2x1)',rooms:3,  pax:6,   vacant:0},{l:'Worker (3x1)',rooms:5,  pax:15,  vacant:0},{l:'Worker (4x1)',rooms:50, pax:188, vacant:12},{l:'Worker (6x1)',rooms:30, pax:174, vacant:6}]  },
  'Aramco':         { senior: {rooms:12, pax:12, vacant:0},  junior: {rooms:0,  pax:0,   vacant:0},  workers: [{l:'Worker (1x1)',rooms:0,  pax:0,   vacant:0},{l:'Worker (2x1)',rooms:0,  pax:0,   vacant:0},{l:'Worker (3x1)',rooms:0,  pax:0,   vacant:0},{l:'Worker (4x1)',rooms:20, pax:78,  vacant:2}, {l:'Worker (6x1)',rooms:10, pax:58,  vacant:2}]  },
  'Tariq Aljafari': { senior: {rooms:0,  pax:0,  vacant:0},  junior: {rooms:15, pax:28,  vacant:1},  workers: [{l:'Worker (1x1)',rooms:0,  pax:0,   vacant:0},{l:'Worker (2x1)',rooms:2,  pax:4,   vacant:0},{l:'Worker (3x1)',rooms:3,  pax:9,   vacant:0},{l:'Worker (4x1)',rooms:25, pax:94,  vacant:8}, {l:'Worker (6x1)',rooms:15, pax:87,  vacant:4}]  },
  'Petrojet':       { senior: {rooms:0,  pax:0,  vacant:0},  junior: {rooms:10, pax:22,  vacant:0},  workers: [{l:'Worker (1x1)',rooms:0,  pax:0,   vacant:0},{l:'Worker (2x1)',rooms:2,  pax:4,   vacant:0},{l:'Worker (3x1)',rooms:2,  pax:6,   vacant:0},{l:'Worker (4x1)',rooms:15, pax:56,  vacant:4}, {l:'Worker (6x1)',rooms:12, pax:70,  vacant:2}]  },
  'Alkharafi':      { senior: {rooms:0,  pax:0,  vacant:0},  junior: {rooms:0,  pax:0,   vacant:0},  workers: [{l:'Worker (1x1)',rooms:0,  pax:0,   vacant:0},{l:'Worker (2x1)',rooms:0,  pax:0,   vacant:0},{l:'Worker (3x1)',rooms:0,  pax:0,   vacant:0},{l:'Worker (4x1)',rooms:10, pax:34,  vacant:4}, {l:'Worker (6x1)',rooms:8,  pax:46,  vacant:1}]  },
  'SSEM':           { senior: {rooms:0,  pax:0,  vacant:0},  junior: {rooms:0,  pax:0,   vacant:0},  workers: [{l:'Worker (1x1)',rooms:0,  pax:0,   vacant:0},{l:'Worker (2x1)',rooms:0,  pax:0,   vacant:0},{l:'Worker (3x1)',rooms:0,  pax:0,   vacant:0},{l:'Worker (4x1)',rooms:0,  pax:0,   vacant:0}, {l:'Worker (6x1)',rooms:5,  pax:30,  vacant:0}]  },
};

function renderModalTable(company) {
  const d = summaryData[company] || summaryData['All Companies'];
  const totalRooms  = d.senior.rooms  + d.junior.rooms  + d.workers.reduce((s,w)=>s+w.rooms,  0);
  const totalPax    = d.senior.pax    + d.junior.pax    + d.workers.reduce((s,w)=>s+w.pax,    0);
  const totalVacant = d.senior.vacant + d.junior.vacant + d.workers.reduce((s,w)=>s+w.vacant, 0);
  document.getElementById('modalTableBody').innerHTML = `
    <tr><td><span class="cat-dot" style="background:#E07B2A"></span>Senior</td><td>${d.senior.rooms}</td><td>${d.senior.pax}</td><td>${d.senior.vacant}</td></tr>
    <tr><td><span class="cat-dot" style="background:#4B9EBB"></span>Junior</td><td>${d.junior.rooms}</td><td>${d.junior.pax}</td><td>${d.junior.vacant}</td></tr>
    <tr><td colspan="4" style="font-size:10px;font-weight:700;text-transform:uppercase;letter-spacing:.08em;color:var(--muted);padding-bottom:4px;">Worker Categories</td></tr>
    ${d.workers.map(w=>`<tr class="worker-row"><td>${w.l}</td><td>${w.rooms}</td><td>${w.pax}</td><td>${w.vacant}</td></tr>`).join('')}
    <tr style="background:var(--bg)"><td><strong>Total</strong></td><td><strong>${totalRooms.toLocaleString()}</strong></td><td><strong>${totalPax.toLocaleString()}</strong></td><td><strong>${totalVacant.toLocaleString()}</strong></td></tr>`;
}

function applyModalFilter() {
  renderModalTable(document.getElementById('modalCompanyFilter').value);
}

// MODAL
function openModal() {
  document.getElementById('modalCompanyFilter').value = 'All Companies';
  renderModalTable('All Companies');
  document.getElementById('summaryModal').classList.add('open');
}
function closeModal() { document.getElementById('summaryModal').classList.remove('open'); }
document.getElementById('summaryModal').addEventListener('click', function(e) {
  if (e.target === this) closeModal();
});

// EXPORT TO EXCEL
function exportPage(page) {
  let wb = XLSX.utils.book_new();
  let ws, rows;

  if (page === 'overview') {
    rows = [
      ['Namariq Management System - Overview Report', '', '', ''],
      ['Date', '04/25/2026', '', ''],
      ['', '', '', ''],
      ['Metric', 'Value', '', ''],
      ['Total Revenue', '$107,196', '', ''],
      ['Total PAX', '2,884', '', ''],
      ['Total Rooms', '700', '', ''],
      ['Vacant Beds', '2,103', '', ''],
      ['', '', '', ''],
      ['Movement', 'Count', '', ''],
      ['Expected In',  34, '', ''],
      ['Expected Out', 7,  '', ''],
      ['Total In',     18, '', ''],
      ['Total Out',    8,  '', ''],
    ];
    ws = XLSX.utils.aoa_to_sheet(rows);
    XLSX.utils.book_append_sheet(wb, ws, 'Overview');
    XLSX.writeFile(wb, 'Namariq_Overview.xlsx');

  } else if (page === 'occupancy') {
    const comp = document.getElementById('companyFilter').value;
    const cat  = document.getElementById('categoryFilter').value;
    let filtered = occupancyData;
    if (comp !== 'All Companies')  filtered = filtered.filter(r => r.company === comp);
    if (cat  !== 'All Categories') filtered = filtered.filter(r => r.cat === cat);
    rows = [['Room', 'Name', 'Rate', 'Company Name', 'Room Category']];
    filtered.forEach(r => rows.push([r.room, r.name, r.rate, r.company, r.cat]));
    ws = XLSX.utils.aoa_to_sheet(rows);
    XLSX.utils.book_append_sheet(wb, ws, 'Occupancy Report');
    XLSX.writeFile(wb, 'Namariq_Occupancy.xlsx');

  } else if (page === 'building') {
    rows = [
      ['Building', 'Floor', 'PAX', 'Rooms', 'Vacant Rooms', 'OOR Rooms'],
      ['WA','Ground Floor (GF)',443,108,18,0],
      ['WA','First Floor (FF)', 493,103,25,0],
      ['WA','Second Floor (SF)',285,59, 67,0],
      ['WB','Ground Floor (GF)',571,106,20,0],
      ['WB','First Floor (FF)', 588,124,2 ,0],
      ['WB','Second Floor (SF)',211,43, 83,25],
      ['Senior','Ground Floor (GF)',9,9,  7,1],
      ['Senior','First Floor (FF)', 15,9, 7,0],
      ['Senior','Second Floor (SF)',17,12,4,0],
      ['Junior','Ground Floor (GF)',44,24,2,0],
      ['Junior','First Floor (FF)', 41,24,2,0],
      ['Junior','Second Floor (SF)',37,21,5,0],
      ['Staff','Ground Floor (GF)', 54,22,4,0],
      ['Staff','First Floor (FF)',  51,22,4,0],
      ['Staff','Second Floor (SF)', 25,14,12,0],
    ];
    ws = XLSX.utils.aoa_to_sheet(rows);
    XLSX.utils.book_append_sheet(wb, ws, 'Building Info');
    XLSX.writeFile(wb, 'Namariq_Building.xlsx');

  } else if (page === 'modal') {
    const company = document.getElementById('modalCompanyFilter').value;
    const d = summaryData[company] || summaryData['All Companies'];
    const totalRooms  = d.senior.rooms  + d.junior.rooms  + d.workers.reduce((s,w)=>s+w.rooms,  0);
    const totalPax    = d.senior.pax    + d.junior.pax    + d.workers.reduce((s,w)=>s+w.pax,    0);
    const totalVacant = d.senior.vacant + d.junior.vacant + d.workers.reduce((s,w)=>s+w.vacant, 0);
    rows = [
      [`Occupancy Summary - ${company}`, '', '', ''],
      ['Category', 'Rooms', 'Total PAX', 'Vacant Beds'],
      ['Senior', d.senior.rooms, d.senior.pax, d.senior.vacant],
      ['Junior', d.junior.rooms, d.junior.pax, d.junior.vacant],
    ];
    d.workers.forEach(w => rows.push([w.l, w.rooms, w.pax, w.vacant]));
    rows.push(['Total', totalRooms, totalPax, totalVacant]);
    ws = XLSX.utils.aoa_to_sheet(rows);
    XLSX.utils.book_append_sheet(wb, ws, 'Summary');
    XLSX.writeFile(wb, `Namariq_Summary_${company.replace(/\s+/g,'_')}.xlsx`);
  }
}
