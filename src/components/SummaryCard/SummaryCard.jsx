import { formatHours } from '../../utils/attendanceUtils';
import './SummaryCard.css';

/**
 * A single attendance summary chip, e.g. "● ABS  1.5".
 * `color` drives the status dot color to match the table's status badges.
 */
function SummaryCard({ label, value, color }) {
  return (
    <div className="summary-card">
      <span className="summary-card__dot" style={{ backgroundColor: color }} />
      <div className="summary-card__text">
        <span className="summary-card__label">{label}</span>
        <span className="summary-card__value">{formatHours(value).replace(/\.00$/, '')}</span>
      </div>
    </div>
  );
}

export default SummaryCard;
