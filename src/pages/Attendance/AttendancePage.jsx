import { useMemo, useState } from 'react';
import AttendanceHeader from '../../components/AttendanceHeader/AttendanceHeader';
import FilterBar from '../../components/FilterBar/FilterBar';
import SearchBox from '../../components/SearchBox/SearchBox';
import SummaryCards from '../../components/SummaryCards/SummaryCards';
import AttendanceTable from '../../components/AttendanceTable/AttendanceTable';
import { useAttendanceData } from '../../hooks/useAttendanceData';
import { filterRecords } from '../../utils/attendanceUtils';
import './AttendancePage.css';

/**
 * "My Attendance" page — the main dashboard screen.
 * Owns the month/year filter state and the table search term, and
 * composes the header, filter bar, summary cards, and table.
 */
function AttendancePage() {
  const [month, setMonth] = useState('July');
  const [year, setYear] = useState('2021');
  const [tableSearch, setTableSearch] = useState('');

  const { records, isLoading, refresh } = useAttendanceData(month, year);

  const visibleRecords = useMemo(
    () => filterRecords(records, tableSearch),
    [records, tableSearch]
  );

  return (
    <div className="attendance-page">
      <AttendanceHeader />

      <div className="attendance-page__toolbar">
        <FilterBar
          month={month}
          year={year}
          onMonthChange={setMonth}
          onYearChange={setYear}
          onRefresh={refresh}
          isLoading={isLoading}
        />
        <div className="attendance-page__table-search">
          <SearchBox
            value={tableSearch}
            onChange={setTableSearch}
            placeholder="Search records..."
          />
        </div>
      </div>

      <SummaryCards records={records} />

      <AttendanceTable records={visibleRecords} isLoading={isLoading} />
    </div>
  );
}

export default AttendancePage;
