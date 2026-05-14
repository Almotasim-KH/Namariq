import { useState } from 'react';
import BuildingGrid from '../components/building/BuildingGrid.jsx';
import SummaryModal from '../components/building/SummaryModal.jsx';
import { exportBuilding } from '../utils/exportToExcel.js';

export default function BuildingPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="page active">
      <div className="page-header">
        <div>
          <div className="page-title">Building Information</div>
          <div className="page-sub">Comprehensive overview of occupancy and capacity across all buildings.</div>
        </div>
        <div className="header-btns">
          <button className="btn-outline" onClick={exportBuilding} type="button">Export Data</button>
          <button className="btn-primary" onClick={() => setOpen(true)} type="button">Summary</button>
        </div>
      </div>
      <BuildingGrid />
      <SummaryModal open={open} onClose={() => setOpen(false)} />
    </div>
  );
}
