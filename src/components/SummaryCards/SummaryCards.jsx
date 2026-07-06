import { useMemo } from 'react';
import SummaryCard from '../SummaryCard/SummaryCard';
import { statusMeta } from '../../data/attendanceData';
import { calculateSummary } from '../../utils/attendanceUtils';
import './SummaryCards.css';

/**
 * Renders the row of status summary chips (ABS, CO-, CO+, DP, PL, SL, WO, WOP).
 * Totals are derived dynamically from the current attendance records, so the
 * cards automatically update whenever records change (e.g. after a refresh
 * or a month/year filter change).
 */
function SummaryCards({ records }) {
  const summary = useMemo(() => calculateSummary(records), [records]);

  // Keep a stable, predictable display order matching the reference screenshot.
  const displayOrder = ['ABS', 'CO-', 'CO+', 'DP', 'PL', 'SL', 'WO', 'WOP'];

  return (
    <div className="summary-cards">
      {displayOrder.map((code) => {
        const meta = statusMeta[code];
        if (!meta) return null;
        return (
          <SummaryCard
            key={code}
            label={meta.label}
            value={summary[code] || 0}
            color={meta.color}
          />
        );
      })}
    </div>
  );
}

export default SummaryCards;
