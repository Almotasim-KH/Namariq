import AuditKpiGrid from '../components/nightaudit/AuditKpiGrid.jsx';
import RoomManagementTable from '../components/nightaudit/RoomManagementTable.jsx';
import SystemDate from '../components/ui/SystemDate.jsx';
import useFilteredAudit from '../hooks/useFilteredAudit.js';
import overviewData from '../data/overviewData.json';

export default function NightAuditPage() {
  const { company, setCompany, status, toggleStatus, filtered, companies } = useFilteredAudit();

  return (
    <div className="page active">
      <div className="page-header">
        <div>
          <div className="page-title">Night Audit</div>
          <div className="page-sub">Live operations overview and shift management.</div>
        </div>
        <SystemDate date={overviewData.systemDate} />
      </div>
      <AuditKpiGrid items={overviewData.auditKpis} />
      <RoomManagementTable
        data={filtered}
        company={company}
        setCompany={setCompany}
        status={status}
        toggleStatus={toggleStatus}
        companies={companies}
      />
    </div>
  );
}
