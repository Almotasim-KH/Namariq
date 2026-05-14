export default function BuildingCard({ building }) {
  return (
    <div className="building-card">
      <div className="building-header">
        <div className="building-name">{building.name}</div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 5 }}>
          <div className="capacity-badge">{building.capacity}</div>
          <div className="oor-badge">{building.oor}</div>
        </div>
      </div>
      <table className="floor-table">
        <thead>
          <tr><th>Floor</th><th>PAX</th><th>Rooms</th><th>Vacant Room</th></tr>
        </thead>
        <tbody>
          {building.floors.map((f) => (
            <tr key={f.floor}>
              <td>{f.floor}</td>
              <td>{f.pax}</td>
              <td>{f.rooms}</td>
              <td className="vacant-num">{f.vacant}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
