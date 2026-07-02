'use client';

import { forwardRef } from 'react';
import Icon from '../Icon/Icon';
import './Checkbox.css';

const Checkbox = forwardRef(function Checkbox({ label, className = '', ...rest }, ref) {
  return (
    <label className={`checkbox ${className}`}>
      <input ref={ref} type="checkbox" className="checkbox__input" {...rest} />
      <span className="checkbox__box">
        <Icon name="check" size={13} className="checkbox__icon" />
      </span>
      {label && <span className="checkbox__label">{label}</span>}
    </label>
  );
});

export default Checkbox;
