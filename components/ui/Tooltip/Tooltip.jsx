'use client';

import { useState } from 'react';
import './Tooltip.css';

export default function Tooltip({ children, content, position = 'top' }) {
  const [visible, setVisible] = useState(false);

  return (
    <span
      className="tooltip-wrap"
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
      onFocus={() => setVisible(true)}
      onBlur={() => setVisible(false)}
    >
      {children}
      {visible && content && (
        <span role="tooltip" className={`tooltip tooltip--${position}`}>
          {content}
        </span>
      )}
    </span>
  );
}
