// SearchBar.jsx
// Live search input that calls onChange as user types.

import { MdSearch, MdClose } from 'react-icons/md';
import './SearchBar.css';

function SearchBar({ value, onChange, placeholder = 'Search transactions...' }) {
  return (
    <div className="search-bar">
      <MdSearch className="search-icon" size={18} />
      <input
        type="text"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        className="search-input"
      />
      {value && (
        <button className="search-clear" onClick={() => onChange('')} title="Clear">
          <MdClose size={16} />
        </button>
      )}
    </div>
  );
}

export default SearchBar;
