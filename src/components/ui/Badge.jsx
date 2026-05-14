import { getBadgeClass } from '../../utils/categoryHelpers.js';

export default function Badge({ category }) {
  return <span className={`badge ${getBadgeClass(category)}`}>{category}</span>;
}
