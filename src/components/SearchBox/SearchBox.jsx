import { FaSearch, FaTimes } from 'react-icons/fa';
import './SearchBox.css';

/**
 * Generic search input with a leading icon and a clear ("x") button.
 * Fully controlled — the parent owns the value and change handler,
 * so this component can be reused for sidebar menu search, table
 * search, or any future search surface.
 */
function SearchBox({ value, onChange, placeholder = 'Search...' }) {
  return (
    <div className="search-box">
      <FaSearch className="search-box__icon" />
      <input
        type="text"
        className="search-box__input"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-label={placeholder}
      />
      {value && (
        <button
          className="search-box__clear"
          onClick={() => onChange('')}
          aria-label="Clear search"
        >
          <FaTimes />
        </button>
      )}
    </div>
  );
}

export default SearchBox;
