import './Card.css';

export default function Card({ children, className = '', padded = true, hover = false, glass = false, as: As = 'div', ...rest }) {
  return (
    <As
      className={`card ${padded ? 'card--padded' : ''} ${hover ? 'card--hover' : ''} ${glass ? 'card--glass' : ''} ${className}`}
      {...rest}
    >
      {children}
    </As>
  );
}
