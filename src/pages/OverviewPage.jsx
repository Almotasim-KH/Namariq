import KpiGrid from '../components/overview/KpiGrid.jsx';
import FlowRow from '../components/overview/FlowRow.jsx';
import OccupancyChart from '../components/overview/OccupancyChart.jsx';
import SystemDate from '../components/ui/SystemDate.jsx';
import ExportButton from '../components/ui/ExportButton.jsx';
import overviewData from '../data/overviewData.json';
import { exportOverview } from '../utils/exportToExcel.js';

export default function OverviewPage() {
  return (
    <div className="page active">
      <div className="page-header">
        <div>
          <div className="page-title">Overview</div>
          <div className="page-sub">A quick look at today&apos;s indicators.</div>
        </div>
        <div className="header-btns">
          <SystemDate date={overviewData.systemDate} />
          <ExportButton onClick={exportOverview} />
        </div>
      </div>
      <KpiGrid kpis={overviewData.kpis} />
      <FlowRow items={overviewData.flow} />
      <OccupancyChart />
    </div>
  );
}
