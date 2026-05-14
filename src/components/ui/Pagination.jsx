export default function Pagination({ info }) {
  return (
    <div className="pagination">
      <span>{info}</span>
      <div className="page-btns">
        <button className="page-btn" type="button">‹</button>
        <button className="page-btn active" type="button">1</button>
        <button className="page-btn" type="button">2</button>
        <button className="page-btn" type="button">3</button>
        <button className="page-btn" type="button">›</button>
      </div>
    </div>
  );
}
