import { useMemo, useState } from 'react';
import occupancyData from '../data/occupancyData.json';

export default function useFilteredOccupancy() {
  const [company, setCompany] = useState('All Companies');
  const [category, setCategory] = useState('All Categories');

  const filtered = useMemo(() => {
    let data = occupancyData;
    if (company !== 'All Companies') data = data.filter((r) => r.company === company);
    if (category !== 'All Categories') data = data.filter((r) => r.cat === category);
    return data;
  }, [company, category]);

  return { company, setCompany, category, setCategory, filtered };
}
