import { statusMeta } from '../../data/attendanceData';
import { formatHours } from '../../utils/attendanceUtils';
import './TableRow.css';

/** Renders a colored status dot + code, e.g. "● DP". Returns "---" for empty cells. */
function StatusBadge({ status }) {
  if (!status || status === '---') {
    return <span className="table-row__dash">---</span>;
  }
  const meta = statusMeta[status];
  return (
    <span className="table-row__badge">
      <span
        className="table-row__badge-dot"
        style={{ backgroundColor: meta?.color || '#9aa5b1' }}
      />
      {status}
    </span>
  );
}

/**
 * A single row of the attendance table.
 * Pure presentational component — all data comes in via props.
 */
function TableRow({ record }) {
  return (
    <tr className="table-row">
      <td className="table-row__date">{formatDisplayDate(record.date)}</td>
      <td>{record.day}</td>
      <td>{record.shiftCode}</td>
      <td>{record.shiftInTime}</td>
      <td>{record.shiftOutTime}</td>
      <td>{record.inTime}</td>
      <td>{record.outTime}</td>
      <td>
        <StatusBadge status={record.firstHalf} />
      </td>
      <td>
        <StatusBadge status={record.secondHalf} />
      </td>
      <td>{formatHours(record.portion)}</td>
      <td className="table-row__hours">{formatHours(record.totalHours)}</td>
      <td>{formatHours(record.inLateMark)}</td>
      <td>{formatHours(record.outLateMark)}</td>
      <td>{formatHours(record.otHours)}</td>
    </tr>
  );
}

/** Converts an ISO date (YYYY-MM-DD) to "DD-Mon-YY" as shown in the screenshot. */
function formatDisplayDate(isoDate) {
  const date = new Date(isoDate);
  const day = String(date.getDate()).padStart(2, '0');
  const month = date.toLocaleString('en-US', { month: 'short' });
  const year = String(date.getFullYear()).slice(-2);
  return `${day}-${month}-${year}`;
}

export default TableRow;
