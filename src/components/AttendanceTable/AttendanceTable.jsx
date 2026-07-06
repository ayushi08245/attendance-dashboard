import { useState, useMemo } from 'react';
import { FaSort, FaSortUp, FaSortDown } from 'react-icons/fa';
import TableRow from '../TableRow/TableRow';
import Loader from '../Loader/Loader';
import { sortRecords } from '../../utils/attendanceUtils';
import './AttendanceTable.css';

/** Column definitions: header label + the record field it sorts/maps to. */
const COLUMNS = [
  { key: 'date', label: 'Date' },
  { key: 'day', label: 'Day' },
  { key: 'shiftCode', label: 'Shift Code' },
  { key: 'shiftInTime', label: 'Shift InTime' },
  { key: 'shiftOutTime', label: 'Shift OutTime' },
  { key: 'inTime', label: 'InTime' },
  { key: 'outTime', label: 'OutTime' },
  { key: 'firstHalf', label: 'First Half' },
  { key: 'secondHalf', label: 'Second Half' },
  { key: 'portion', label: 'Portion' },
  { key: 'totalHours', label: 'Tot. Hrs.' },
  { key: 'inLateMark', label: 'InLateMark' },
  { key: 'outLateMark', label: 'OutLateMark' },
  { key: 'otHours', label: 'OT Hrs.' },
];

/**
 * Scrollable attendance table with a sticky header, per-column sorting,
 * hover effects (delegated to TableRow), and a loading state.
 */
function AttendanceTable({ records, isLoading }) {
  const [sortKey, setSortKey] = useState(null);
  const [sortDirection, setSortDirection] = useState('asc');

  const sortedRecords = useMemo(
    () => sortRecords(records, sortKey, sortDirection),
    [records, sortKey, sortDirection]
  );

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDirection('asc');
    }
  };

  const renderSortIcon = (key) => {
    if (sortKey !== key) return <FaSort className="attendance-table__sort-icon" />;
    return sortDirection === 'asc' ? (
      <FaSortUp className="attendance-table__sort-icon attendance-table__sort-icon--active" />
    ) : (
      <FaSortDown className="attendance-table__sort-icon attendance-table__sort-icon--active" />
    );
  };

  if (isLoading) {
    return <Loader />;
  }

  return (
    <div className="attendance-table__wrapper">
      <table className="attendance-table">
        <thead>
          <tr>
            {COLUMNS.map((col) => (
              <th key={col.key} onClick={() => handleSort(col.key)}>
                <span className="attendance-table__th-content">
                  {col.label}
                  {renderSortIcon(col.key)}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedRecords.length === 0 ? (
            <tr>
              <td colSpan={COLUMNS.length} className="attendance-table__empty">
                No attendance records found.
              </td>
            </tr>
          ) : (
            sortedRecords.map((record) => <TableRow key={record.id} record={record} />)
          )}
        </tbody>
      </table>
    </div>
  );
}

export default AttendanceTable;
