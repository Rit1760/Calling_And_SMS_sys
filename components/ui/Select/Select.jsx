'use client';

import { forwardRef } from 'react';
import Icon from '../Icon/Icon';
import '../Input/Input.css';
import './Select.css';

const Select = forwardRef(function Select(
  { label, error, hint, options = [], placeholder = 'Select…', className = '', required = false, id, ...rest },
  ref
) {
  const inputId = id || rest.name;
  return (
    <div className={`field ${error ? 'field--error' : ''} ${className}`}>
      {label && (
        <label htmlFor={inputId} className="field__label">
          {label} {required && <span className="field__required">*</span>}
        </label>
      )}
      <div className="field__control field__control--md select__control">
        <select ref={ref} id={inputId} className="field__input select__native" {...rest}>
          <option value="" disabled={rest.required}>
            {placeholder}
          </option>
          {options.map((opt) => (
            <option key={opt.value ?? opt} value={opt.value ?? opt}>
              {opt.label ?? opt}
            </option>
          ))}
        </select>
        <Icon name="chevronDown" size={16} className="select__chevron" />
      </div>
      {error ? <span className="field__error">{error}</span> : hint ? <span className="field__hint">{hint}</span> : null}
    </div>
  );
});

export default Select;
