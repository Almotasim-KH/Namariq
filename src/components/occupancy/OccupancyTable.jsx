import Badge from '../ui/Badge.jsx';
import Pagination from '../ui/Pagination.jsx';

export default function OccupancyTable({ data }) {
  return (
    <div className="table-card">
      <table className="data-table">
        <thead>
          <tr>
            <th>Room</th>
            <th>Name</th>
            <th>Rate</th>
            <th>Company Name</th>
            <th>Room Category</th>
          </tr>
        </thead>
        <tbody>
          {data.map((r) => (
            <tr key={r.room}>
              <td className="room-code">{r.room}</td>
              <td>{r.name}</td>
              <td>{r.rate}</td>
              <td>{r.company}</td>
              <td><Badge category={r.cat} /></td>
            </tr>
          ))}
        </tbody>
      </table>
      <Pagination info={`Showing 1 to ${data.length} of ${data.length} Records`} />
    </div>
  );
}
