import { FaSyncAlt } from 'react-icons/fa';
import { monthOptions, yearOptions } from '../../data/attendanceData';
import './FilterBar.css';

/**
 * Filter controls for the attendance table: month + year dropdowns
 * and a "Refresh" button that re-triggers the data fetch.
 * Fully controlled by the parent so filter state stays centralized.
 */
function FilterBar({ month, year, onMonthChange, onYearChange, onRefresh, isLoading }) {
  return (
    <div className="filter-bar">
      <span className="filter-bar__label">For The Period</span>

      <select
        className="filter-bar__select"
        value={month}
        onChange={(e) => onMonthChange(e.target.value)}
        aria-label="Select month"
      >
        {monthOptions.map((m) => (
          <option key={m} value={m}>
            {m}
          </option>
        ))}
      </select>

      <select
        className="filter-bar__select"
        value={year}
        onChange={(e) => onYearChange(e.target.value)}
        aria-label="Select year"
      >
        {yearOptions.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </select>

      <button
        className="filter-bar__refresh"
        onClick={onRefresh}
        disabled={isLoading}
      >
        <FaSyncAlt className={`filter-bar__refresh-icon ${isLoading ? 'is-spinning' : ''}`} />
        Refresh
      </button>
    </div>
  );
}

export default FilterBar;
