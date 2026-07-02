'use client';

import { forwardRef } from 'react';
import './Input.css';

const Input = forwardRef(function Input(
  { label, error, hint, icon = null, size = 'md', className = '', required = false, id, ...rest },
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
      <div className={`field__control field__control--${size}`}>
        {icon && <span className="field__icon">{icon}</span>}
        <input ref={ref} id={inputId} className="field__input" {...rest} />
      </div>
      {error ? <span className="field__error">{error}</span> : hint ? <span className="field__hint">{hint}</span> : null}
    </div>
  );
});

export default Input;
