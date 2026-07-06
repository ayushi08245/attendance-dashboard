import { useMemo, useState } from 'react';
import { FaChevronRight, FaChevronDown } from 'react-icons/fa';
import SearchBox from '../SearchBox/SearchBox';
import { menuItems } from '../../data/menuData';
import './Sidebar.css';

/**
 * Left navigation sidebar.
 * - Filters menu items as the user types in the search box.
 * - Expands/collapses items that have nested children (e.g. "Time").
 * - Highlights whichever item/child is currently active.
 */
function Sidebar({ isOpen, activeMenu, onSelectMenu }) {
  const [searchTerm, setSearchTerm] = useState('');
  const [expandedKey, setExpandedKey] = useState('time');
  // const [expandedKey, setExpandedKey] = useState('admin');

  const filteredItems = useMemo(() => {
    if (!searchTerm.trim()) return menuItems;
    const term = searchTerm.toLowerCase();
    return menuItems.filter((item) => {
      const matchesParent = item.label.toLowerCase().includes(term);
      const matchesChild = item.children?.some((child) =>
        child.label.toLowerCase().includes(term)
      );
      return matchesParent || matchesChild;
    });
  }, [searchTerm]);

  const handleParentClick = (item) => {
    if (item.children) {
      setExpandedKey((prev) => (prev === item.key ? null : item.key));
    } else {
      onSelectMenu(item.key);
    }
  };

  return (
    <aside className={`sidebar ${isOpen ? '' : 'sidebar--collapsed'}`}>
      <div className="sidebar__search">
        <SearchBox value={searchTerm} onChange={setSearchTerm} />
      </div>

      <nav className="sidebar__nav">
        {filteredItems.map((item) => {
          const Icon = item.icon;
          const isParentActive =
            activeMenu === item.key ||
            item.children?.some((c) => c.key === activeMenu);
          const isExpanded = expandedKey === item.key;

          return (
            <div key={item.key} className="sidebar__group">
              <button
                className={`sidebar__item ${isParentActive ? 'sidebar__item--active' : ''}`}
                onClick={() => handleParentClick(item)}
              >
                <Icon className="sidebar__item-icon" />
                <span className="sidebar__item-label">{item.label}</span>
                {item.children && (
                  <span className="sidebar__chevron">
                    {isExpanded ? <FaChevronDown /> : <FaChevronRight />}
                  </span>
                )}
                {!item.children && <FaChevronRight className="sidebar__chevron" />}
              </button>

              {item.children && isExpanded && (
                <div className="sidebar__submenu">
                  {item.children.map((child) => (
                    <button
                      key={child.key}
                      className={`sidebar__subitem ${
                        activeMenu === child.key ? 'sidebar__subitem--active' : ''
                      }`}
                      onClick={() => onSelectMenu(child.key)}
                    >
                      {child.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          );
        })}

        {filteredItems.length === 0 && (
          <p className="sidebar__empty">No menu items match "{searchTerm}"</p>
        )}
      </nav>
    </aside>
  );
}

export default Sidebar;

