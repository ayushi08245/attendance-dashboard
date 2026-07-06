import { useCallback, useEffect, useState } from 'react';
import { attendanceRecords } from '../data/attendanceData';

/**
 * Custom hook that owns attendance data fetching for a given month/year.
 * Currently reads from the local dummy dataset but is shaped so the
 * `fetchData` implementation can be swapped for a real API call
 * (e.g. `fetch(\`/api/attendance?month=\${month}&year=\${year}\`)`) without
 * touching any consuming components.
 *
 * @param {string} month - selected month name
 * @param {string} year - selected year
 */
export function useAttendanceData(month, year) {
  const [records, setRecords] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = useCallback(() => {
    setIsLoading(true);
    setError(null);

    // Simulated network latency so the loader is visible; replace this
    // block with a real fetch() call when the backend is ready.
    const timer = setTimeout(() => {
      try {
        setRecords(attendanceRecords);
        setIsLoading(false);
      } catch (err) {
        setError('Failed to load attendance data.');
        setIsLoading(false);
      }
    }, 600);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const cancel = fetchData();
    return cancel;
    // Re-fetch whenever month/year filters change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [month, year]);

  return { records, isLoading, error, refresh: fetchData };
}
