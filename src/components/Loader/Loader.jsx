import './Loader.css';

/**
 * Simple spinner shown while attendance data is (re)loading.
 * `label` lets callers customize the accompanying text.
 */
// User opens the Attendance Dashboard.
// The app requests attendance data from the server.
// While waiting, the loader is displayed.
// Once the data arrives, the loader disappears and the attendance is shown.
function Loader({ label = 'Loading attendance data...' }) {
  return (
    <div className="loader">
      <div className="loader__spinner" />
      <span className="loader__label">{label}</span>
    </div>
  );
}

export default Loader;
