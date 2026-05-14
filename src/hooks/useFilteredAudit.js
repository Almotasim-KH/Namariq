import { useMemo, useState } from 'react';
import auditData from '../data/auditData.json';

export default function useFilteredAudit() {
  const [company, setCompany] = useState('');
  const [status, setStatus] = useState('');

  const filtered = useMemo(() => {
    let data = auditData;
    if (company) data = data.filter((r) => r.company === company);
    if (status) data = data.filter((r) => r.status === status);
    return data;
  }, [company, status]);

  const companies = useMemo(
    () => [...new Set(auditData.map((r) => r.company))].sort(),
    [],
  );

  const toggleStatus = (s) => setStatus((prev) => (prev === s ? '' : s));

  return { company, setCompany, status, toggleStatus, filtered, companies };
}
