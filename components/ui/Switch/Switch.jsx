'use client';

import './Switch.css';

export default function Switch({ checked, onChange, label, disabled = false, className = '' }) {
  return (
    <label className={`switch ${disabled ? 'switch--disabled' : ''} ${className}`}>
      <input
        type="checkbox"
        className="switch__input"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange && onChange(e.target.checked)}
      />
      <span className="switch__track">
        <span className="switch__thumb" />
      </span>
      {label && <span className="switch__label">{label}</span>}
    </label>
  );
}
