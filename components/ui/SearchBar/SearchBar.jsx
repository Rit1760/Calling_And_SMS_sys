'use client';

import Icon from '../Icon/Icon';
import './SearchBar.css';

export default function SearchBar({ value, onChange, placeholder = 'Search…', size = 'md', className = '' }) {
  return (
    <div className={`searchbar searchbar--${size} ${className}`}>
      <Icon name="search" size={16} className="searchbar__icon" />
      <input
        type="text"
        className="searchbar__input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {value && (
        <button type="button" className="searchbar__clear" onClick={() => onChange('')} aria-label="Clear search">
          <Icon name="close" size={14} />
        </button>
      )}
    </div>
  );
}
