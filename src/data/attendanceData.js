/**
 * Dummy attendance data for July 2021, modeled after the reference screenshot.
 * Replace this with an API call later (e.g. fetch('/api/attendance?month=&year=')).
 *
 * Status codes:
 *  ABS  - Absent
 *  CO-  - Comp Off (negative / used)
 *  CO+  - Comp Off (earned)
 *  DP   - Day Present
 *  PL   - Paid Leave
 *  SL   - Sick Leave
 *  WO   - Week Off
 *  WOP  - Week Off Present (worked on a week off)
 */

export const attendanceRecords = [
  { id: 1, date: '2021-07-01', day: 'Thu', shiftCode: 'S1', shiftInTime: '9:30 AM', shiftOutTime: '6:30 PM', inTime: '9:30 AM', outTime: '6:30 PM', firstHalf: 'DP', secondHalf: '---', portion: 1.0, totalHours: 9.0, inLateMark: 0.0, outLateMark: 0.0, otHours: 0.0 },
  { id: 2, date: '2021-07-02', day: 'Fri', shiftCode: 'S1', shiftInTime: '9:30 AM', shiftOutTime: '6:30 PM', inTime: '9:34 AM', outTime: '5:30 PM', firstHalf: 'DP', secondHalf: '---', portion: 1.0, totalHours: 7.56, inLateMark: 0.0, outLateMark: 1.0, otHours: 0.0 },
  { id: 3, date: '2021-07-03', day: 'Sat', shiftCode: 'WO', shiftInTime: '9:30 AM', shiftOutTime: '6:30 PM', inTime: '9:38 AM', outTime: '6:34 PM', firstHalf: 'CO+', secondHalf: '---', portion: 1.0, totalHours: 8.56, inLateMark: 0.0, outLateMark: 0.0, otHours: 0.0 },
  { id: 4, date: '2021-07-04', day: 'Sun', shiftCode: 'WO', shiftInTime: '9:30 AM', shiftOutTime: '6:30 PM', inTime: '9:30 AM', outTime: '10:54 PM', firstHalf: 'WOP', secondHalf: '---', portion: 1.0, totalHours: 13.24, inLateMark: 0.0, outLateMark: 0.0, otHours: 0.0 },
  { id: 5, date: '2021-07-05', day: 'Mon', shiftCode: 'S1', shiftInTime: '9:30 AM', shiftOutTime: '6:30 PM', inTime: '9:45 AM', outTime: '6:39 PM', firstHalf: 'DP', secondHalf: '---', portion: 1.0, totalHours: 8.54, inLateMark: 0.0, outLateMark: 0.0, otHours: 0.0 },
  { id: 6, date: '2021-07-06', day: 'Tue', shiftCode: 'S1', shiftInTime: '9:30 AM', shiftOutTime: '6:30 PM', inTime: '9:39 AM', outTime: '5:21 PM', firstHalf: 'DP', secondHalf: '---', portion: 1.0, totalHours: 7.42, inLateMark: 0.0, outLateMark: 1.0, otHours: 0.0 },
  { id: 7, date: '2021-07-07', day: 'Wed', shiftCode: 'S1', shiftInTime: '9:30 AM', shiftOutTime: '6:30 PM', inTime: '9:21 AM', outTime: '1:10 PM', firstHalf: 'DP', secondHalf: 'ABS', portion: 0.5, totalHours: 3.49, inLateMark: 0.0, outLateMark: 0.0, otHours: 0.0 },
  { id: 8, date: '2021-07-08', day: 'Thu', shiftCode: 'S1', shiftInTime: '9:30 AM', shiftOutTime: '6:30 PM', inTime: '7:50 AM', outTime: '6:30 PM', firstHalf: 'DP', secondHalf: '---', portion: 1.0, totalHours: 10.4, inLateMark: 0.0, outLateMark: 0.0, otHours: 0.0 },
  { id: 9, date: '2021-07-09', day: 'Fri', shiftCode: 'S1', shiftInTime: '9:30 AM', shiftOutTime: '6:30 PM', inTime: '9:28 AM', outTime: '6:32 PM', firstHalf: 'DP', secondHalf: '---', portion: 1.0, totalHours: 9.07, inLateMark: 0.0, outLateMark: 0.0, otHours: 0.0 },
  { id: 10, date: '2021-07-10', day: 'Sat', shiftCode: 'WO', shiftInTime: '9:30 AM', shiftOutTime: '6:30 PM', inTime: '---', outTime: '---', firstHalf: 'WO', secondHalf: '---', portion: 0.0, totalHours: 0.0, inLateMark: 0.0, outLateMark: 0.0, otHours: 0.0 },
  { id: 11, date: '2021-07-11', day: 'Sun', shiftCode: 'WO', shiftInTime: '9:30 AM', shiftOutTime: '6:30 PM', inTime: '---', outTime: '---', firstHalf: 'WO', secondHalf: '---', portion: 0.0, totalHours: 0.0, inLateMark: 0.0, outLateMark: 0.0, otHours: 0.0 },
  { id: 12, date: '2021-07-12', day: 'Mon', shiftCode: 'S1', shiftInTime: '9:30 AM', shiftOutTime: '6:30 PM', inTime: '9:31 AM', outTime: '6:28 PM', firstHalf: 'DP', secondHalf: '---', portion: 1.0, totalHours: 8.95, inLateMark: 0.0, outLateMark: 0.0, otHours: 0.0 },
  { id: 13, date: '2021-07-13', day: 'Tue', shiftCode: 'S1', shiftInTime: '9:30 AM', shiftOutTime: '6:30 PM', inTime: '---', outTime: '---', firstHalf: 'PL', secondHalf: '---', portion: 1.0, totalHours: 0.0, inLateMark: 0.0, outLateMark: 0.0, otHours: 0.0 },
  { id: 14, date: '2021-07-14', day: 'Wed', shiftCode: 'S1', shiftInTime: '9:30 AM', shiftOutTime: '6:30 PM', inTime: '9:40 AM', outTime: '6:35 PM', firstHalf: 'DP', secondHalf: '---', portion: 1.0, totalHours: 8.92, inLateMark: 0.0, outLateMark: 0.0, otHours: 0.0 },
  { id: 15, date: '2021-07-15', day: 'Thu', shiftCode: 'S1', shiftInTime: '9:30 AM', shiftOutTime: '6:30 PM', inTime: '---', outTime: '---', firstHalf: 'SL', secondHalf: '---', portion: 1.0, totalHours: 0.0, inLateMark: 0.0, outLateMark: 0.0, otHours: 0.0 },
  { id: 16, date: '2021-07-16', day: 'Fri', shiftCode: 'S1', shiftInTime: '9:30 AM', shiftOutTime: '6:30 PM', inTime: '9:26 AM', outTime: '6:31 PM', firstHalf: 'DP', secondHalf: '---', portion: 1.0, totalHours: 9.08, inLateMark: 0.0, outLateMark: 0.0, otHours: 0.0 },
  { id: 17, date: '2021-07-17', day: 'Sat', shiftCode: 'WO', shiftInTime: '9:30 AM', shiftOutTime: '6:30 PM', inTime: '---', outTime: '---', firstHalf: 'WO', secondHalf: '---', portion: 0.0, totalHours: 0.0, inLateMark: 0.0, outLateMark: 0.0, otHours: 0.0 },
  { id: 18, date: '2021-07-18', day: 'Sun', shiftCode: 'WO', shiftInTime: '9:30 AM', shiftOutTime: '6:30 PM', inTime: '---', outTime: '---', firstHalf: 'WO', secondHalf: '---', portion: 0.0, totalHours: 0.0, inLateMark: 0.0, outLateMark: 0.0, otHours: 0.0 },
  { id: 19, date: '2021-07-19', day: 'Mon', shiftCode: 'S1', shiftInTime: '9:30 AM', shiftOutTime: '6:30 PM', inTime: '---', outTime: '---', firstHalf: 'ABS', secondHalf: '---', portion: 1.0, totalHours: 0.0, inLateMark: 0.0, outLateMark: 0.0, otHours: 0.0 },
  { id: 20, date: '2021-07-20', day: 'Tue', shiftCode: 'S1', shiftInTime: '9:30 AM', shiftOutTime: '6:30 PM', inTime: '9:33 AM', outTime: '6:40 PM', firstHalf: 'DP', secondHalf: '---', portion: 1.0, totalHours: 9.12, inLateMark: 0.0, outLateMark: 0.0, otHours: 0.0 },
];

/** Metadata used to render the coloured summary chips above the table. */
export const statusMeta = {
  ABS: { label: 'ABS', color: '#e74c3c' },
  'CO-': { label: 'CO-', color: '#8d8d8d' },
  'CO+': { label: 'CO+', color: '#4fa8e8' },
  DP: { label: 'DP', color: '#2ecc71' },
  PL: { label: 'PL', color: '#f28cc4' },
  SL: { label: 'SL', color: '#b39ddb' },
  WO: { label: 'WO', color: '#f5c344' },
  WOP: { label: 'WOP', color: '#e0a233' },
};

export const monthOptions = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export const yearOptions = ['2019', '2020', '2021', '2022', '2023', '2024', '2025', '2026'];
