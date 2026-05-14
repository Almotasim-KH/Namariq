import * as XLSX from 'xlsx';
import overviewData from '../data/overviewData.json';
import buildingData from '../data/buildingData.json';
import summaryData from '../data/summaryData.json';

function writeSheet(rows, sheetName, fileName) {
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet(rows);
  XLSX.utils.book_append_sheet(wb, ws, sheetName);
  XLSX.writeFile(wb, fileName);
}

export function exportOverview() {
  const k = overviewData.kpis;
  const rows = [
    ['Namariq Management System - Overview Report', '', '', ''],
    ['Date', overviewData.systemDate, '', ''],
    ['', '', '', ''],
    ['Metric', 'Value', '', ''],
    ['Total Revenue', k.totalRevenue, '', ''],
    ['Total PAX', k.totalPax, '', ''],
    ['Total Rooms', k.totalRooms, '', ''],
    ['Vacant Beds', k.vacantBeds, '', ''],
    ['', '', '', ''],
    ['Movement', 'Count', '', ''],
    ...overviewData.flow.map((f) => [f.label, Number(f.value) || f.value, '', '']),
  ];
  writeSheet(rows, 'Overview', 'Namariq_Overview.xlsx');
}

export function exportOccupancy(filtered) {
  const rows = [['Room', 'Name', 'Rate', 'Company Name', 'Room Category']];
  filtered.forEach((r) => rows.push([r.room, r.name, r.rate, r.company, r.cat]));
  writeSheet(rows, 'Occupancy Report', 'Namariq_Occupancy.xlsx');
}

export function exportBuilding() {
  const rows = [['Building', 'Floor', 'PAX', 'Rooms', 'Vacant Rooms', 'OOR Rooms']];
  buildingData.forEach((b) => {
    const oorNum = parseInt((b.oor.match(/\d+/) || [0])[0], 10);
    b.floors.forEach((f, i) => {
      rows.push([b.name, f.floor, f.pax, f.rooms, f.vacant, i === 2 && b.name === 'WB' ? oorNum : (i === 0 && b.name === 'Senior' ? 1 : 0)]);
    });
  });
  writeSheet(rows, 'Building Info', 'Namariq_Building.xlsx');
}

export function exportSummary(company) {
  const d = summaryData[company] || summaryData['All Companies'];
  const totalRooms = d.senior.rooms + d.junior.rooms + d.workers.reduce((s, w) => s + w.rooms, 0);
  const totalPax = d.senior.pax + d.junior.pax + d.workers.reduce((s, w) => s + w.pax, 0);
  const totalVacant = d.senior.vacant + d.junior.vacant + d.workers.reduce((s, w) => s + w.vacant, 0);
  const rows = [
    [`Occupancy Summary - ${company}`, '', '', ''],
    ['Category', 'Rooms', 'Total PAX', 'Vacant Beds'],
    ['Senior', d.senior.rooms, d.senior.pax, d.senior.vacant],
    ['Junior', d.junior.rooms, d.junior.pax, d.junior.vacant],
    ...d.workers.map((w) => [w.l, w.rooms, w.pax, w.vacant]),
    ['Total', totalRooms, totalPax, totalVacant],
  ];
  writeSheet(rows, 'Summary', `Namariq_Summary_${company.replace(/\s+/g, '_')}.xlsx`);
}
