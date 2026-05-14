import AuditFilters from './AuditFilters.jsx';
import Pagination from '../ui/Pagination.jsx';

export default function RoomManagementTable({ data, company, setCompany, status, toggleStatus, companies }) {
  const tagParts = [];
  if (status) tagParts.push(status);
  if (company) tagParts.push(company);

  return (
    <div className="table-card">
      <div className="room-management-header">
        <div className="room-management-title">
          Room Management
          {tagParts.length > 0 && <span className="filter-tag">{tagParts.join(' · ')}</span>}
        </div>
        <AuditFilters
          company={company}
          setCompany={setCompany}
          status={status}
          toggleStatus={toggleStatus}
          companies={companies}
        />
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th>Room</th><th>Name</th><th>ID</th><th>Company</th><th>Rate</th><th>Status</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr><td colSpan={6} style={{ textAlign: 'center', padding: 24, color: 'var(--muted)' }}>No rooms match this filter.</td></tr>
          ) : data.map((r) => (
            <tr key={r.room}>
              <td className="room-code">{r.room}</td>
              <td>{r.name}</td>
              <td className="mono-id">{r.id}</td>
              <td>{r.company}</td>
              <td>{r.rate}</td>
              <td><span className={`status-pill status-${(r.status || '').toLowerCase()}`}>{r.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
      <Pagination info={`Showing 1 to ${data.length} of ${data.length} entries`} />
    </div>
  );
}
