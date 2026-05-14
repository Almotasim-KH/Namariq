import { useState } from 'react';
import Modal from '../ui/Modal.jsx';
import summaryData from '../../data/summaryData.json';
import { exportSummary } from '../../utils/exportToExcel.js';

const COMPANIES = Object.keys(summaryData);

export default function SummaryModal({ open, onClose }) {
  const [company, setCompany] = useState('All Companies');
  const d = summaryData[company] || summaryData['All Companies'];
  const totalRooms  = d.senior.rooms  + d.junior.rooms  + d.workers.reduce((s, w) => s + w.rooms, 0);
  const totalPax    = d.senior.pax    + d.junior.pax    + d.workers.reduce((s, w) => s + w.pax, 0);
  const totalVacant = d.senior.vacant + d.junior.vacant + d.workers.reduce((s, w) => s + w.vacant, 0);

  const footer = (
    <>
      <button className="btn-outline" onClick={() => exportSummary(company)} type="button">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M7 10l5 5 5-5M12 15V3" />
        </svg>
        Export Report
      </button>
      <button className="btn-secondary" onClick={onClose} type="button">Close</button>
    </>
  );

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Occupancy Summary"
      subtitle="Rooms, occupants, and vacancies grouped by category."
      footer={footer}
    >
      <select className="modal-filter" value={company} onChange={(e) => setCompany(e.target.value)}>
        {COMPANIES.map((c) => <option key={c}>{c}</option>)}
      </select>
      <div className="scrollable-table">
        <table className="modal-table">
          <thead>
            <tr><th>Category</th><th>Rooms</th><th>Total PAX</th><th>Vacant Beds</th></tr>
          </thead>
          <tbody>
            <tr>
              <td><span className="cat-dot" style={{ background: '#E07B2A' }} />Senior</td>
              <td>{d.senior.rooms}</td><td>{d.senior.pax}</td><td>{d.senior.vacant}</td>
            </tr>
            <tr>
              <td><span className="cat-dot" style={{ background: '#4B9EBB' }} />Junior</td>
              <td>{d.junior.rooms}</td><td>{d.junior.pax}</td><td>{d.junior.vacant}</td>
            </tr>
            <tr>
              <td colSpan={4} style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.08em', color: 'var(--muted)', paddingBottom: 4 }}>
                Worker Categories
              </td>
            </tr>
            {d.workers.map((w) => (
              <tr key={w.l} className="worker-row">
                <td>{w.l}</td><td>{w.rooms}</td><td>{w.pax}</td><td>{w.vacant}</td>
              </tr>
            ))}
            <tr className="total-row">
              <td><strong>Total</strong></td>
              <td><strong>{totalRooms.toLocaleString()}</strong></td>
              <td><strong>{totalPax.toLocaleString()}</strong></td>
              <td><strong>{totalVacant.toLocaleString()}</strong></td>
            </tr>
          </tbody>
        </table>
      </div>
    </Modal>
  );
}
