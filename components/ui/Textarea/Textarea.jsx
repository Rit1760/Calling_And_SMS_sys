'use client';

import { forwardRef } from 'react';
import '../Input/Input.css';
import './Textarea.css';

const Textarea = forwardRef(function Textarea(
  { label, error, hint, rows = 4, className = '', required = false, id, ...rest },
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
      <div className="field__control field__control--textarea">
        <textarea ref={ref} id={inputId} rows={rows} className="field__input field__textarea" {...rest} />
      </div>
      {error ? <span className="field__error">{error}</span> : hint ? <span className="field__hint">{hint}</span> : null}
    </div>
  );
});

export default Textarea;
