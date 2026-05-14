import OccupancyFilters from '../components/occupancy/OccupancyFilters.jsx';
import OccupancyTable from '../components/occupancy/OccupancyTable.jsx';
import ExportButton from '../components/ui/ExportButton.jsx';
import useFilteredOccupancy from '../hooks/useFilteredOccupancy.js';
import { exportOccupancy } from '../utils/exportToExcel.js';

export default function OccupancyPage() {
  const { company, setCompany, category, setCategory, filtered } = useFilteredOccupancy();

  return (
    <div className="page active">
      <div className="page-header">
        <div>
          <div className="page-title">Occupancy Report</div>
          <div className="page-sub">Detailed look on Companies occupancy.</div>
        </div>
        <ExportButton onClick={() => exportOccupancy(filtered)} />
      </div>
      <OccupancyFilters
        company={company}
        setCompany={setCompany}
        category={category}
        setCategory={setCategory}
      />
      <OccupancyTable data={filtered} />
    </div>
  );
}
