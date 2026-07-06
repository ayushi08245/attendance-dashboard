import Breadcrumb from '../Breadcrumb/Breadcrumb';
import './AttendanceHeader.css';

/**
 * Page header for the Attendance section.
 * Wraps the breadcrumb trail and reserves space for any future
 * page-level actions (e.g. export, print) beside it.
 */
function AttendanceHeader() {
  return (
    <div className="attendance-header">
      <Breadcrumb trail={['Attendance', 'My Attendance']} />
    </div>
  );
}

export default AttendanceHeader;
