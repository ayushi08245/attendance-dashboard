import './Breadcrumb.css';
// show the breadcrumb trail, e.g. "Attendance > My Attendance"
// show the user current location.
//  Shows the user's current location.
//  Lets users easily go back to previous pages.
//  Makes navigation easier in large applications.
// Improves the user experience.

/**
 * Renders a simple breadcrumb trail, e.g. "Attendance > My Attendance".
 * @param {Array<string>} trail - ordered list of breadcrumb labels
 */
function Breadcrumb({ trail = [] }) {
  return (
    <div className="breadcrumb">
      {trail.map((item, index) => (
        <span key={item} className="breadcrumb__segment">
          <span className={index === trail.length - 1 ? 'breadcrumb__current' : 'breadcrumb__link'}>
            {item}
          </span>
          {index < trail.length - 1 && <span className="breadcrumb__separator">&gt;</span>}
        </span>
      ))}
    </div>
  );
}

export default Breadcrumb;
