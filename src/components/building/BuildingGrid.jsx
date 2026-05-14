import BuildingCard from './BuildingCard.jsx';
import buildingData from '../../data/buildingData.json';

export default function BuildingGrid() {
  return (
    <div className="building-grid">
      {buildingData.map((b) => <BuildingCard key={b.name} building={b} />)}
    </div>
  );
}
