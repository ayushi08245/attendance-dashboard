/**
 * Aggregates raw attendance records into summary totals keyed by status code.
 * Counts each half-day portion so a record split across firstHalf/secondHalf
 * contributes fractionally (e.g. 0.5 + 0.5) exactly like the source system.
 *
 * @param {Array<Object>} records - attendance rows
 * @returns {Object} map of status code -> accumulated total
 */
export function calculateSummary(records) {
  const summary = {};

  records.forEach((record) => {
    const halves = [
      { status: record.firstHalf, weight: record.portion || 0 },
      { status: record.secondHalf, weight: 1 - (record.portion || 0) },
    ];

    halves.forEach(({ status, weight }) => {
      if (!status || status === '---') return;
      summary[status] = (summary[status] || 0) + weight;
    });
  });

  // Round to 2 decimals to avoid floating point artifacts (e.g. 1.5000000002)
  Object.keys(summary).forEach((key) => {
    summary[key] = Math.round(summary[key] * 100) / 100;
  });

  return summary;
}

/** Formats a number of hours to a fixed 2-decimal string, e.g. 9 -> "9.00". */
export function formatHours(value) {
  return Number(value || 0).toFixed(2);
}

/**
 * Filters attendance records by a free-text search term.
 * Matches against date, day, shift code, and status columns.
 */
export function filterRecords(records, searchTerm) {
  if (!searchTerm.trim()) return records;
  const term = searchTerm.trim().toLowerCase();

  return records.filter((record) =>
    [
      record.date,
      record.day,
      record.shiftCode,
      record.firstHalf,
      record.secondHalf,
      record.inTime,
      record.outTime,
    ]
      .join(' ')
      .toLowerCase()
      .includes(term)
  );
}

/**
 * Sorts records by a given key and direction.
 * @param {Array<Object>} records
 * @param {string} sortKey - field name to sort by
 * @param {'asc'|'desc'} sortDirection
 */
export function sortRecords(records, sortKey, sortDirection) {
  if (!sortKey) return records;

  const sorted = [...records].sort((a, b) => {
    const valA = a[sortKey];
    const valB = b[sortKey];

    if (typeof valA === 'number' && typeof valB === 'number') {
      return valA - valB;
    }
    return String(valA).localeCompare(String(valB));
  });

  return sortDirection === 'desc' ? sorted.reverse() : sorted;
}

/** Formats a Date object as a readable time string, e.g. "09:41 AM". */
export function formatClock(date) {
  return date.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });
}

/**
 * Formats a duration in seconds as "MM:SS", used for the navbar session timer
 * (mirrors the "29:15" style counter shown in the reference screenshot).
 */
export function formatDuration(totalSeconds) {
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}
